// Batasan foto yang dibagi antara client (src/lib/photos.ts)
// dan server (src/app/api/photos/route.ts) — validasi dua lapis identik.

export const PHOTO_MAX_BYTES = 500 * 1024; // 500 KB — selaras limit bucket Supabase
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

export type FileLike = { name: string; type: string; size: number };

export function validatePhotoType(file: FileLike): string | null {
  return PHOTO_TYPES.includes(file.type)
    ? null
    : `Format "${file.name}" tidak didukung — gunakan JPG, PNG, WEBP, GIF, atau AVIF.`;
}

export function validatePhotoFile(file: FileLike): string | null {
  const typeError = validatePhotoType(file);
  if (typeError) return typeError;
  if (file.size > PHOTO_MAX_BYTES)
    return `"${file.name}" terlalu besar (${formatSize(file.size)}) — maksimal ${formatSize(PHOTO_MAX_BYTES)}.`;
  if (file.size === 0) return `"${file.name}" kosong/rusak.`;
  return null;
}

export function safePhotoName(original: string): string {
  return `${Date.now()}-${original.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-80)}`;
}

export function formatSize(bytes: number): string {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(bytes / 1024)} KB`;
}
