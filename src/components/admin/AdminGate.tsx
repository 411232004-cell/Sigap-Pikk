"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";

// Bungkus halaman admin: guest diarahkan ke /admin/login
export default function AdminGate({ children }: { children: ReactNode }) {
  const { isAdmin, loading, configured } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAdmin) {
      router.replace("/admin/login");
    }
  }, [isAdmin, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-gray-500 dark:text-gray-400">
        Memeriksa sesi…
      </div>
    );
  }

  if (!configured) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-6 bg-white/90 dark:bg-slate-800/90 rounded-xl shadow-lg">
        <h2 className="text-xl font-bold text-pink-700 dark:text-pink-300 mb-2">Firebase belum dikonfigurasi</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Salin <code className="bg-pink-50 dark:bg-slate-700 px-1 rounded">.env.local.example</code> menjadi{" "}
          <code className="bg-pink-50 dark:bg-slate-700 px-1 rounded">.env.local</code> lalu isi kredensial
          Firebase &amp; Supabase. Mode guest tetap berfungsi penuh tanpa konfigurasi.
        </p>
      </div>
    );
  }

  if (!isAdmin) return null;
  return <>{children}</>;
}
