// API route: upload & hapus foto galeri secara server-side.
// Jalur aman: verifikasi Firebase ID token -> cek dokumen admins/{email}
// -> tulis ke Supabase Storage pakai SERVICE ROLE key (tidak pernah
// terekspos ke browser). Jika SUPABASE_SERVICE_ROLE_KEY / service account
// belum diisi -> 503, dan client otomatis fallback ke upload langsung.
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { verifyAdminToken } from "@/lib/server-admin";
import { PHOTO_MAX_BYTES, PHOTO_TYPES, safePhotoName, validatePhotoFile } from "@/lib/photo-constraints";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BUCKET = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || "photos";

function getStorage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, { auth: { persistSession: false } });
}

function publicUrl(name: string): string {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${name}`;
}

// Tolak jika server belum siap (503 -> client fallback) atau bukan admin.
async function gate(req: NextRequest): Promise<NextResponse | null> {
  const check = await verifyAdminToken(req.headers.get("authorization"));
  if (check.status === "unconfigured" || !getStorage())
    return NextResponse.json({ error: "Jalur server belum dikonfigurasi." }, { status: 503 });
  if (check.status === "unauthorized")
    return NextResponse.json({ error: "Token tidak valid — silakan login ulang." }, { status: 401 });
  if (check.status === "forbidden")
    return NextResponse.json({ error: "Akun ini bukan admin." }, { status: 403 });
  return null;
}

export async function POST(req: NextRequest) {
  const deny = await gate(req);
  if (deny) return deny;

  let file: File | null = null;
  try {
    file = (await req.formData()).get("file") as File | null;
  } catch {
    return NextResponse.json({ error: "Body bukan form-data yang valid." }, { status: 400 });
  }
  if (!file) return NextResponse.json({ error: "File tidak ditemukan di request." }, { status: 400 });

  const invalid = validatePhotoFile({ name: file.name, type: file.type, size: file.size });
  if (invalid) return NextResponse.json({ error: invalid }, { status: 422 });

  const name = safePhotoName(file.name);
  const buffer = Buffer.from(await file.arrayBuffer());
  const storage = getStorage()!;

  const { error } = await storage.storage.from(BUCKET).upload(name, buffer, {
    contentType: file.type,
    cacheControl: "31536000, immutable",
    upsert: false,
  });
  if (error) {
    return NextResponse.json(
      { error: `Gagal menyimpan ke storage: ${error.message}` },
      { status: 502 }
    );
  }
  return NextResponse.json({ name, url: publicUrl(name) }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const deny = await gate(req);
  if (deny) return deny;

  const name = req.nextUrl.searchParams.get("name") || "";
  if (!name || name.includes("..") || name.includes("/"))
    return NextResponse.json({ error: "Nama file tidak valid." }, { status: 400 });

  const storage = getStorage()!;
  const { error } = await storage.storage.from(BUCKET).remove([name]);
  if (error) {
    return NextResponse.json(
      { error: `Gagal menghapus di storage: ${error.message}` },
      { status: 502 }
    );
  }
  return NextResponse.json({ ok: true });
}
