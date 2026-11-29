// Batasan foto yang dibagi antara client (src/lib/photos.ts)
// dan server (src/app/api/photos/route.ts) — validasi dua lapis identik.

export const PHOTO_MAX_BYTES = 5 * 1024 * 1024; // 5 MB
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

export type FileLike = { name: string; type: string; size: number };

export function validatePhotoFile(file: FileLike): string | null {
  if (!PHOTO_TYPES.includes(file.type))
    return `Format "${file.name}" tidak didukung — gunakan JPG, PNG, WEBP, GIF, atau AVIF.`;
  if (file.size > PHOTO_MAX_BYTES)
    return `"${file.name}" terlalu besar (${formatSize(file.size)}) — maksimal 5 MB.`;
  if (file.size === 0) return `"${file.name}" kosong/rusak.`;
  return null;
}

export function safePhotoName(original: string): string {
  return `${Date.now()}-${original.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-80)}`;
}

export function formatSize(bytes: number): string {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(bytes / 1024)} KB`;
}
