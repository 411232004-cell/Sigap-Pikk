"use client";

import Image from "next/image";
import type { PhotoItem } from "@/lib/photos";

// Nama file bersih untuk caption — buang prefix timestamp "1733…-" saat upload.
function displayName(name: string): string {
  return name.replace(/^\d{10,}-/, "");
}

// Satu kartu foto galeri. Admin melihat tombol hapus (muncul saat hover
// atau saat kartu fokus — tetap terjangkau di layar sentuh & keyboard)
// plus caption nama file di bawah gambar.
export default function PhotoCard({
  photo,
  isAdmin,
  onDelete,
}: {
  photo: PhotoItem;
  isAdmin: boolean;
  onDelete: (name: string) => void;
}) {
  return (
    <figure className="relative group rounded-xl overflow-hidden shadow-md bg-white/80 dark:bg-slate-800/80">
      <Image
        src={photo.url}
        alt={displayName(photo.name)}
        width={480}
        height={320}
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="w-full h-44 object-cover"
      />
      {isAdmin && (
        <button
          type="button"
          onClick={() => onDelete(photo.name)}
          title="Hapus foto ini dari galeri"
          aria-label={`Hapus foto ${displayName(photo.name)}`}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-600/90 text-white text-sm opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity hover:bg-red-700"
        >
          ✕
        </button>
      )}
      <figcaption className="px-2 py-1.5 text-[11px] text-gray-500 dark:text-gray-400 truncate bg-white/70 dark:bg-slate-800/70">
        {displayName(photo.name)}
      </figcaption>
    </figure>
  );
}
