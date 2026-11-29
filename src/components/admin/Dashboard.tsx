"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { requestNotificationToken } from "@/lib/firebase";
import AdminManager from "./AdminManager";

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const [notifStatus, setNotifStatus] = useState("");

  async function enableNotifications() {
    setNotifStatus("Meminta izin…");
    const token = await requestNotificationToken();
    setNotifStatus(
      token
        ? "Notifikasi aktif. Token FCM: " + token.slice(0, 24) + "…"
        : "Tidak bisa mengaktifkan notifikasi (izin ditolak / FCM belum dikonfigurasi)."
    );
  }

  return (
    <main className="max-w-4xl mx-auto mt-6 md:mt-10 p-6 md:p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm shadow-xl rounded-xl border border-pink-100 dark:border-slate-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-pink-700 dark:text-pink-300">Dashboard Admin</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Login sebagai {user?.email}</p>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="px-4 py-2 text-sm rounded-lg border border-pink-300 text-pink-700 dark:text-pink-300 hover:bg-pink-50 dark:hover:bg-slate-700 transition-colors self-start"
        >
          Keluar
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/galeri"
          className="block p-5 rounded-xl border border-pink-200 dark:border-slate-600 hover:border-pink-400 dark:hover:border-pink-500 hover:shadow-md transition-all bg-white dark:bg-slate-900"
        >
          <h3 className="font-semibold text-pink-700 dark:text-pink-300 mb-1">📷 Kelola Foto Galeri</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Upload &amp; hapus foto galeri — tersimpan di Supabase Storage.
          </p>
        </Link>

        <div className="p-5 rounded-xl border border-pink-200 dark:border-slate-600 bg-white dark:bg-slate-900">
          <h3 className="font-semibold text-pink-700 dark:text-pink-300 mb-1">✏️ Edit Konten Halaman</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Buka halaman mana pun — tombol <b>“Edit Konten”</b> muncul di kanan atas selama Anda login.
            Perubahan disimpan ke Firestore dan langsung terlihat publik.
          </p>
        </div>

        <div className="p-5 rounded-xl border border-pink-200 dark:border-slate-600 bg-white dark:bg-slate-900">
          <h3 className="font-semibold text-pink-700 dark:text-pink-300 mb-1">🔔 Notifikasi</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Aktifkan notifikasi push (Firebase Cloud Messaging) di perangkat ini.
          </p>
          <button type="button" onClick={enableNotifications} className="btn-3d px-4 py-2 text-sm font-medium">
            Aktifkan Notifikasi
          </button>
          {notifStatus && <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 break-all">{notifStatus}</p>}
        </div>

        <AdminManager />

        <div className="p-5 rounded-xl border border-pink-200 dark:border-slate-600 bg-white dark:bg-slate-900">
          <h3 className="font-semibold text-pink-700 dark:text-pink-300 mb-1">🌐 Mode Guest</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Pengunjung biasa hanya melihat konten — tombol edit, upload, dan dashboard
            tidak tampil tanpa login.
          </p>
        </div>
      </div>
    </main>
  );
}
