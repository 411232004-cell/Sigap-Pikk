// Service layer untuk foto galeri (Supabase Storage).
// Semua operasi: validasi input -> jalur aman /api/photos (verifikasi
// admin di server) -> fallback upload langsung via anon key jika server
// belum dikonfigurasi -> retry otomatis -> pesan error ramah.
"use client";

import { apiFetch, friendlyError, withRetry, type Result } from "./api";
import { resizeImageToFit } from "./image-resize";
import { PHOTO_MAX_BYTES, safePhotoName, validatePhotoFile, validatePhotoType } from "./photo-constraints";
import { getSupabase, SUPABASE_BUCKET } from "./supabase";

export type PhotoItem = { name: string; url: string };

export { validatePhotoFile, PHOTO_MAX_BYTES, PHOTO_TYPES } from "./photo-constraints";

// ---- Baca daftar foto (publik) ----
export async function listPhotos(): Promise<Result<PhotoItem[]>> {
  const supabase = getSupabase();
  if (!supabase) return { error: "Supabase belum dikonfigurasi" };
  try {
    const data = await withRetry(async () => {
      const { data, error } = await supabase.storage.from(SUPABASE_BUCKET).list("", {
        limit: 200,
        sortBy: { column: "created_at", order: "desc" },
      });
      if (error) throw error;
      return data;
    });
    const photos = (data || [])
      .filter((f) => f.name && !f.name.startsWith("."))
      .map((f) => ({
        name: f.name,
        url: supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(f.name).data.publicUrl,
      }));
    return { data: photos };
  } catch (e) {
    return { error: friendlyError(e, "Gagal memuat foto.") };
  }
}

// ---- Upload foto ----
// Prioritas: POST /api/photos (server memverifikasi token admin Firebase +
// memakai service key). Jika route belum dikonfigurasi (503) -> fallback
// upload langsung ke Supabase dengan publishable key.
export async function uploadPhoto(file: File, idToken?: string): Promise<Result<PhotoItem>> {
  const typeError = validatePhotoType(file);
  if (typeError) return { error: typeError };

  // Kompresi otomatis jika melebihi batas (foto HP umumnya 2-5 MB)
  const prepared = await resizeImageToFit(file, PHOTO_MAX_BYTES);
  const invalid = validatePhotoFile(prepared);
  if (invalid) return { error: `${invalid} Kompresi otomatis sudah dicoba.` };

  if (idToken) {
    const viaApi = await uploadViaApi(prepared, idToken);
    if (viaApi) return viaApi;
  }
  return uploadDirect(prepared);
}

async function uploadViaApi(file: File, idToken: string): Promise<Result<PhotoItem> | null> {
  try {
    const form = new FormData();
    form.append("file", file);
    const res = await apiFetch("/api/photos", {
      method: "POST",
      headers: { Authorization: `Bearer ${idToken}` },
      body: form,
      retries: 0, // upload tidak aman di-retry otomatis (risiko duplikat)
    });
    const body = await res.json().catch(() => ({}));
    if (res.status === 503) return null; // server belum dikonfigurasi -> fallback
    if (!res.ok) return { error: body.error || `Gagal upload (HTTP ${res.status}).` };
    return { data: body as PhotoItem };
  } catch {
    return null; // API tidak terjangkau -> coba jalur langsung
  }
}

async function uploadDirect(file: File): Promise<Result<PhotoItem>> {
  const supabase = getSupabase();
  if (!supabase) return { error: "Supabase belum dikonfigurasi" };

  const safeName = safePhotoName(file.name);
  try {
    await withRetry(async () => {
      const { error } = await supabase.storage.from(SUPABASE_BUCKET).upload(safeName, file, {
        cacheControl: "31536000, immutable", // nama unik -> cache maksimal
        upsert: false,
      });
      if (error) throw error;
    });
    return {
      data: {
        name: safeName,
        url: supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(safeName).data.publicUrl,
      },
    };
  } catch (e) {
    return { error: friendlyError(e, `Gagal upload "${file.name}".`) };
  }
}

// ---- Hapus foto ----
export async function deletePhoto(name: string, idToken?: string): Promise<Result<null>> {
  if (!name || name.includes("..")) return { error: "Nama file tidak valid." };

  if (idToken) {
    try {
      const res = await apiFetch(`/api/photos?name=${encodeURIComponent(name)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${idToken}` },
      });
      if (res.status !== 503) {
        const body = await res.json().catch(() => ({}));
        return res.ok ? { data: null } : { error: body.error || `Gagal menghapus (HTTP ${res.status}).` };
      }
    } catch {
      // API tidak terjangkau -> jalur langsung
    }
  }

  const supabase = getSupabase();
  if (!supabase) return { error: "Supabase belum dikonfigurasi" };
  try {
    await withRetry(async () => {
      const { error } = await supabase.storage.from(SUPABASE_BUCKET).remove([name]);
      if (error) throw error;
    });
    return { data: null };
  } catch (e) {
    return { error: friendlyError(e, "Gagal menghapus foto.") };
  }
}
