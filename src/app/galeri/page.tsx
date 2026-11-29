import type { Metadata } from "next";
import PhotoGallery from "@/components/PhotoGallery";

export const metadata: Metadata = { title: "Galeri Foto" };

export default function Page() {
  return (
    <main className="max-w-6xl mx-auto mt-4 md:mt-10 p-4 sm:p-6 md:p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm shadow-xl rounded-xl border border-pink-100 dark:border-slate-700">
      <h1 className="text-3xl font-bold text-pink-700 dark:text-pink-300 mb-2">Galeri Foto</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-4">Dokumentasi kegiatan PIK PKK Kelurahan Duri Selatan.</p>
      <PhotoGallery />
    </main>
  );
}
