"use client";

import { usePathname, useRouter } from "next/navigation";

// Tombol "Kembali" melayang di kiri atas — tampil di semua halaman
// selain beranda & login, supaya pengguna tidak tersesat di halaman dalam.
const HIDDEN_ON = ["/", "/admin/login"];

export default function BackNav() {
  const pathname = usePathname();
  const router = useRouter();
  if (HIDDEN_ON.includes(pathname)) return null;

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="btn-3d fixed top-[4.5rem] left-3 z-[900] px-3.5 py-2 text-xs sm:text-sm font-semibold"
      aria-label="Kembali ke halaman sebelumnya"
    >
      ← Kembali
    </button>
  );
}
