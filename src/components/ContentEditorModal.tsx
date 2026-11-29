"use client";

import { useEffect, useRef, useState } from "react";
import { saveContentOverride } from "@/lib/content";

type Props = {
  pageId: string;
  initialHtml: string;
  onSaved: (html: string | null) => void; // null = kembali ke konten bawaan
  onClose: () => void;
};

// Bersihkan HTML hasil edit sebelum disimpan: buang script, event
// handler (onclick dsb), dan javascript: URL.
function sanitizeHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("script,iframe,object,embed").forEach((el) => el.remove());
  doc.body.querySelectorAll("*").forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      if (name.startsWith("on") || (["href", "src"].includes(name) && attr.value.trim().toLowerCase().startsWith("javascript:")))
        el.removeAttribute(attr.name);
    }
  });
  return doc.body.innerHTML;
}

const TOOLS: { label: string; title: string; command: string; value?: string }[] = [
  { label: "B", title: "Tebal", command: "bold" },
  { label: "I", title: "Miring", command: "italic" },
  { label: "U", title: "Garis bawah", command: "underline" },
  { label: "H2", title: "Judul besar", command: "formatBlock", value: "h2" },
  { label: "H3", title: "Sub-judul", command: "formatBlock", value: "h3" },
  { label: "¶", title: "Paragraf biasa", command: "formatBlock", value: "p" },
  { label: "• List", title: "Daftar bullet", command: "insertUnorderedList" },
  { label: "1. List", title: "Daftar nomor", command: "insertOrderedList" },
  { label: "🔗", title: "Sisipkan link", command: "link" },
  { label: "⌫fmt", title: "Hapus format", command: "removeFormat" },
];

// Modal edit konten halaman — editor VISUAL (teks langsung diedit seperti
// di Word), bukan kode HTML. Khusus admin.
export default function ContentEditorModal({ pageId, initialHtml, onSaved, onClose }: Props) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = initialHtml;
    editorRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function runTool(tool: (typeof TOOLS)[number]) {
    editorRef.current?.focus();
    if (tool.command === "link") {
      const url = prompt("Alamat link (https://…):");
      if (!url) return;
      document.execCommand("createLink", false, url);
      return;
    }
    document.execCommand(tool.command, false, tool.value);
  }

  async function save() {
    const html = sanitizeHtml(editorRef.current?.innerHTML ?? "");
    setSaving(true);
    setMessage("");
    const res = await saveContentOverride(pageId, { html });
    setSaving(false);
    if (res.error) setMessage("Gagal: " + res.error);
    else onSaved(html);
  }

  const resetToDefault = async () => {
    if (!confirm("Kembalikan halaman ini ke konten bawaan? Edit Anda akan hilang.")) return;
    setSaving(true);
    const res = await saveContentOverride(pageId, { html: "" });
    setSaving(false);
    if (res.error) setMessage("Gagal mereset: " + res.error);
    else onSaved(null);
  };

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

        {/* Toolbar — tombol bahasa manusia, bukan kode */}
        <div className="flex flex-wrap gap-1.5 px-4 pt-3">
          {TOOLS.map((t) => (
            <button
              key={t.title}
              type="button"
              title={t.title}
              onClick={() => runTool(t)}
              className="min-w-9 px-2 py-1.5 text-sm font-semibold rounded-lg border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-700 dark:text-slate-200 hover:bg-pink-50 hover:border-pink-300 dark:hover:bg-slate-600"
            >
              {t.label}
            </button>
          ))}
          <span className="ml-auto self-center text-xs text-gray-400">
            Klik teks lalu edit langsung — seperti mengetik biasa
          </span>
        </div>

        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          className="page-content flex-1 m-4 p-4 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 dark:text-slate-100 overflow-y-auto min-h-[40vh] outline-none focus:ring-2 focus:ring-pink-300"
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
