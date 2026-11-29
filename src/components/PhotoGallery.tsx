"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase";
import { listPhotos, uploadPhoto, deletePhoto, type PhotoItem } from "@/lib/photos";
import PhotoCard from "./PhotoCard";

// Galeri foto dari Supabase Storage.
// Guest: hanya lihat. Admin: upload + hapus — lewat API route aman bila
// server dikonfigurasi, fallback upload langsung bila belum.
export default function PhotoGallery() {
  const { user, isAdmin } = useAuth();
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<{ kind: "error" | "ok"; text: string } | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    const res = await listPhotos();
    if (res.error) setNotice({ kind: "error", text: res.error });
    setPhotos(res.data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function getToken(): Promise<string | undefined> {
    try {
      return (await user?.getIdToken()) || undefined;
    } catch {
      return undefined;
    }
  }

  async function onUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setNotice(null);
    const token = await getToken();
    const failures: string[] = [];
    const uploaded: string[] = [];
    for (const file of Array.from(files)) {
      const res = await uploadPhoto(file, token);
      if (res.error) failures.push(res.error);
      else if (res.data) uploaded.push(res.data.name);
    }
    setUploading(false);
    if (fileInput.current) fileInput.current.value = "";
    if (failures.length) {
      setNotice({
        kind: "error",
        text: failures.join(" ") + (uploaded.length ? ` (${uploaded.length} foto tetap berhasil)` : ""),
      });
    } else if (uploaded.length) {
      setNotice({
        kind: "ok",
        text: `${uploaded.length} foto berhasil diupload ke galeri: ${uploaded
          .map((n) => n.replace(/^\d{10,}-/, ""))
          .join(", ")}`,
      });
    }
    await refresh();
  }

  async function onDelete(name: string) {
    const shown = name.replace(/^\d{10,}-/, "");
    if (!confirm(`Hapus foto "${shown}" dari galeri? Pengunjung tidak akan bisa melihatnya lagi.`))
      return;
    const res = await deletePhoto(name, await getToken());
    if (res.error) setNotice({ kind: "error", text: res.error });
    else {
      setPhotos((prev) => prev.filter((p) => p.name !== name));
      setNotice({ kind: "ok", text: `Foto "${shown}" sudah dihapus dari galeri.` });
    }
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="max-w-3xl mx-auto mt-10 p-6 bg-white/90 dark:bg-slate-800/90 rounded-xl shadow-lg text-center">
        <h2 className="text-xl font-bold text-pink-700 dark:text-pink-300 mb-2">Galeri belum dikonfigurasi</h2>
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          Isi <code className="bg-pink-50 dark:bg-slate-700 px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
          <code className="bg-pink-50 dark:bg-slate-700 px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di{" "}
          <code className="bg-pink-50 dark:bg-slate-700 px-1 rounded">.env.local</code>, lalu buat bucket publik
          bernama <code className="bg-pink-50 dark:bg-slate-700 px-1 rounded">photos</code> di Supabase Storage.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-6 px-4">
      {isAdmin && (
        <div className="mb-6 p-4 bg-white/90 dark:bg-slate-800/90 rounded-xl shadow flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-pink-700 dark:text-pink-300">Kelola Foto</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Foto yang Anda upload di sini tampil di <b>halaman ini juga</b> — grid foto di bawah
              panel ini — dan bisa dilihat <b>semua pengunjung</b> (tanpa login) lewat menu
              <b> “Galeri”</b> di navbar. Maks 500 KB per file, foto besar dikompres otomatis.
            </p>
          </div>
          <input
            ref={fileInput}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            multiple
            className="hidden"
            onChange={(e) => onUpload(e.target.files)}
          />
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={uploading}
            className="btn-3d px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {uploading ? "Mengupload…" : "＋ Tambah Foto"}
          </button>
        </div>
      )}

      {notice && (
        <p
          className={`mb-4 text-sm rounded-lg px-4 py-2 ${
            notice.kind === "error" ? "text-red-600 bg-red-50" : "text-green-700 bg-green-50 dark:bg-green-900/30 dark:text-green-300"
          }`}
          role="status"
        >
          {notice.text}
        </p>
      )}

      {loading ? (
        <p className="text-center text-gray-500 dark:text-gray-400 py-12">Memuat foto…</p>
      ) : photos.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 py-12">
          Belum ada foto di galeri{isAdmin ? " — klik “Tambah Foto” untuk mengupload." : "."}
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((p) => (
            <PhotoCard key={p.name} photo={p} isAdmin={isAdmin} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
