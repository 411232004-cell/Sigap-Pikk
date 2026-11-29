// API route: kelola daftar admin (koleksi Firestore `admins`).
// Semua operasi diverifikasi server-side via firebase-admin —
// Firestore rules tetap melarang tulis `admins` dari klien.
// 503 jika service account belum dikonfigurasi (client tampilkan info).
import { NextRequest, NextResponse } from "next/server";
import { getFirestore } from "firebase-admin/firestore";
import { verifyAdminToken } from "@/lib/server-admin";
import { getAdminApp } from "@/lib/server-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

async function gate(req: NextRequest): Promise<{ email: string } | NextResponse> {
  const check = await verifyAdminToken(req.headers.get("authorization"));
  if (check.status === "ok") return { email: check.email };
  const status = check.status === "unconfigured" ? 503 : check.status === "unauthorized" ? 401 : 403;
  const error =
    check.status === "unconfigured"
      ? "Kelola admin butuh service account — isi FIREBASE_SERVICE_ACCOUNT_KEY."
      : check.status === "unauthorized"
        ? "Token tidak valid — silakan login ulang."
        : "Akun ini bukan admin.";
  return NextResponse.json({ error }, { status });
}

function db() {
  return getFirestore(getAdminApp()!);
}

// GET → daftar email admin
export async function GET(req: NextRequest) {
  const g = await gate(req);
  if (g instanceof NextResponse) return g;
  const snap = await db().collection("admins").get();
  const emails = snap.docs.map((d) => d.id).sort();
  return NextResponse.json({ emails });
}

// POST { email } → tambah admin baru
export async function POST(req: NextRequest) {
  const g = await gate(req);
  if (g instanceof NextResponse) return g;

  let email = "";
  try {
    email = String((await req.json()).email || "").trim().toLowerCase();
  } catch {
    return NextResponse.json({ error: "Body bukan JSON yang valid." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email))
    return NextResponse.json({ error: "Format email tidak valid." }, { status: 422 });

  const ref = db().doc(`admins/${email}`);
  if ((await ref.get()).exists)
    return NextResponse.json({ error: "Email ini sudah terdaftar sebagai admin." }, { status: 409 });

  await ref.set({ role: "admin", addedBy: g.email, createdAt: new Date() });
  return NextResponse.json({ ok: true, email }, { status: 201 });
}

// DELETE ?email= → cabut akses admin (tidak boleh hapus diri sendiri)
export async function DELETE(req: NextRequest) {
  const g = await gate(req);
  if (g instanceof NextResponse) return g;

  const email = (req.nextUrl.searchParams.get("email") || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email))
    return NextResponse.json({ error: "Format email tidak valid." }, { status: 422 });
  if (email === g.email)
    return NextResponse.json(
      { error: "Tidak bisa menghapus akun admin Anda sendiri." },
      { status: 400 }
    );

  const ref = db().doc(`admins/${email}`);
  if (!(await ref.get()).exists)
    return NextResponse.json({ error: "Email itu tidak terdaftar sebagai admin." }, { status: 404 });

  await ref.delete();
  return NextResponse.json({ ok: true });
}
