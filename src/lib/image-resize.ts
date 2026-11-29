// Kompresi gambar di sisi client sebelum upload: resize ke maks 1920px
// + re-encode WebP dengan kualitas menurun sampai masuk batas ukuran.
// Gagal/format tak bisa diencode → kembalikan file asli (validasi yang menolak).
"use client";

const MAX_DIMENSION = 1920;
const QUALITY_STEPS = [0.85, 0.75, 0.65, 0.5, 0.4];

export async function resizeImageToFit(file: File, maxBytes: number): Promise<File> {
  if (file.size <= maxBytes) return file;
  // GIF (animasi) & SVG tidak bisa di-encode ulang lewat canvas
  if (file.type === "image/gif" || file.type === "image/svg+xml") return file;

  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_DIMENSION / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * scale));
    const h = Math.max(1, Math.round(bmp.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bmp, 0, 0, w, h);
    bmp.close();

    for (const quality of QUALITY_STEPS) {
      const blob = await new Promise<Blob | null>((r) =>
        canvas.toBlob(r, "image/webp", quality)
      );
      if (!blob) return file;
      if (blob.size <= maxBytes) {
        const name = file.name.replace(/\.[^.]+$/, "") + ".webp";
        return new File([blob], name, { type: "image/webp" });
      }
    }
    return file;
  } catch {
    return file;
  }
}
