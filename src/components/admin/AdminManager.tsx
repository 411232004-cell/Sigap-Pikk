"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { addAdmin, listAdmins, removeAdmin } from "@/lib/admins";

// Panel "Kelola Admin" di dashboard: lihat daftar admin, tambah admin baru
// (email — termasuk akun Google), dan cabut akses. Semua lewat /api/admins
// yang memverifikasi token di server.
export default function AdminManager() {
  const { user } = useAuth();
  const [emails, setEmails] = useState<string[] | null>(null);
  const [newEmail, setNewEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ kind: "error" | "ok"; text: string } | null>(null);

  const token = useCallback(async () => (await user?.getIdToken()) || "", [user]);

  const refresh = useCallback(async () => {
    const res = await listAdmins(await token());
    if (res.error) {
      setEmails(null);
      setNotice({ kind: "error", text: res.error });
    } else {
      setEmails(res.data || []);
      setNotice(null);
    }
  }, [token]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function onAdd() {
    const email = newEmail.trim();
    if (!email) return;
    setBusy(true);
    const res = await addAdmin(email, await token());
    setBusy(false);
    if (res.error) setNotice({ kind: "error", text: res.error });
    else {
      setNewEmail("");
      setNotice({ kind: "ok", text: `${email} sekarang bisa login sebagai admin.` });
      refresh();
    }
  }

  async function onRemove(email: string) {
    if (!confirm(`Cabut akses admin untuk ${email}?`)) return;
    setBusy(true);
    const res = await removeAdmin(email, await token());
    setBusy(false);
    if (res.error) setNotice({ kind: "error", text: res.error });
    else {
      setNotice({ kind: "ok", text: `Akses admin ${email} dicabut.` });
      refresh();
    }
  }

  return (
    <div className="p-5 rounded-xl border border-pink-200 dark:border-slate-600 bg-white dark:bg-slate-900 sm:col-span-2">
      <h3 className="font-semibold text-pink-700 dark:text-pink-300 mb-1">👥 Kelola Admin</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Daftarkan email (termasuk akun Google) sebagai admin — mereka bisa langsung login.
      </p>

      <div className="flex gap-2 mb-4">
        <input
          type="email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          placeholder="email-admin-baru@gmail.com"
          className="flex-1 min-w-0 px-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-pink-300"
        />
        <button type="button" onClick={onAdd} disabled={busy || !newEmail.trim()} className="btn-3d px-4 py-2 text-sm font-semibold disabled:opacity-60">
          + Tambah
        </button>
      </div>

      {notice && (
        <p
          className={`mb-3 text-sm rounded-lg px-3 py-2 ${
            notice.kind === "error" ? "text-red-600 bg-red-50" : "text-green-700 bg-green-50 dark:bg-green-900/30 dark:text-green-300"
          }`}
        >
          {notice.text}
        </p>
      )}

      {emails === null ? (
        <p className="text-xs text-gray-400">Daftar admin tidak bisa dimuat.</p>
      ) : emails.length === 0 ? (
        <p className="text-xs text-gray-400">Belum ada admin terdaftar.</p>
      ) : (
        <ul className="space-y-1.5">
          {emails.map((e) => (
            <li key={e} className="flex items-center justify-between gap-2 text-sm px-3 py-2 rounded-lg bg-gray-50 dark:bg-slate-800">
              <span className="truncate text-gray-700 dark:text-slate-200">
                {e} {e === user?.email && <span className="text-xs text-pink-500">(Anda)</span>}
              </span>
              {e !== user?.email && (
                <button
                  type="button"
                  onClick={() => onRemove(e)}
                  disabled={busy}
                  className="text-xs text-red-500 hover:text-red-700 disabled:opacity-50 shrink-0"
                >
                  Cabut
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
