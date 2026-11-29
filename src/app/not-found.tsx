import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto mt-24 p-8 text-center bg-white/95 dark:bg-slate-800/95 rounded-2xl shadow-xl">
      <p className="text-6xl font-black text-pink-600 mb-2">404</p>
      <h1 className="text-xl font-bold text-gray-800 dark:text-slate-100 mb-2">Halaman tidak ditemukan</h1>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
        Alamat yang Anda buka tidak ada atau sudah dipindahkan.
      </p>
      <Link href="/" className="btn-3d inline-block px-6 py-2.5 text-sm font-semibold">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
