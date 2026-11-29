"use client";

import { useEffect } from "react";
import Link from "next/link";

// Error boundary global — error render mana pun tidak membuat layar putih;
// pengguna dapat mencoba ulang atau kembali ke beranda.
export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="max-w-md mx-auto mt-24 p-8 text-center bg-white/95 dark:bg-slate-800/95 rounded-2xl shadow-xl">
      <h1 className="text-2xl font-bold text-pink-700 dark:text-pink-300 mb-2">Ada yang tidak beres</h1>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
        Terjadi kesalahan tak terduga. Coba muat ulang bagian ini — data Anda aman.
      </p>
      <div className="flex justify-center gap-3">
        <button type="button" onClick={reset} className="btn-3d px-5 py-2.5 text-sm font-semibold">
          Coba Lagi
        </button>
        <Link href="/" className="px-5 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-slate-600">
          Ke Beranda
        </Link>
      </div>
    </div>
  );
}
