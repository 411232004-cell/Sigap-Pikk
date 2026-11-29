"use client";

import { useState } from "react";
import { saveContentOverride } from "@/lib/content";

type Props = {
  pageId: string;
  initialHtml: string;
  onSaved: (html: string | null) => void; // null = kembali ke konten bawaan
  onClose: () => void;
};

// Modal edit HTML konten halaman (khusus admin) — simpan ke Firestore.
export default function ContentEditorModal({ pageId, initialHtml, onSaved, onClose }: Props) {
  const [draft, setDraft] = useState(initialHtml);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function run(action: () => Promise<{ error?: string }>, apply: () => void) {
    setSaving(true);
    setMessage("");
    const res = await action();
    setSaving(false);
    if (res.error) {
      setMessage("Gagal: " + res.error);
    } else {
      apply();
    }
  }

  const save = () =>
    run(
      () => saveContentOverride(pageId, { html: draft }),
      () => onSaved(draft)
    );

  const resetToDefault = () =>
    run(
      () => saveContentOverride(pageId, { html: "" }),
      () => onSaved(null)
    );

  const cancelBtn =
    "px-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-slate-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 disabled:opacity-50";

  return (
    <div
      className="fixed inset-0 z-[1100] bg-black/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Edit konten"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
          <h3 className="font-bold text-lg text-pink-700 dark:text-pink-300">Edit Konten — {pageId}</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-xl leading-none"
            aria-label="Tutup"
          >
            ×
          </button>
        </div>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="flex-1 m-4 p-3 font-mono text-sm border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 dark:text-slate-100 min-h-[40vh]"
          spellCheck={false}
        />
        {message && <p className="px-4 pb-2 text-sm text-red-600">{message}</p>}
        <div className="flex justify-between items-center gap-3 p-4 border-t border-gray-200 dark:border-slate-700">
          <button type="button" onClick={resetToDefault} disabled={saving} className={cancelBtn}>
            Reset ke Bawaan
          </button>
          <div className="flex gap-3">
            <button type="button" onClick={onClose} disabled={saving} className={cancelBtn}>
              Batal
            </button>
            <button type="button" onClick={save} disabled={saving} className="btn-3d px-5 py-2 text-sm font-medium disabled:opacity-60">
              {saving ? "Menyimpan…" : "Simpan"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
