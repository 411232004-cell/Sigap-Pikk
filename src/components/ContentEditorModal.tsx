"use client";

import { useEffect, useRef, useState } from "react";
import { saveContentOverride } from "@/lib/content";
import { uploadPhoto } from "@/lib/photos";
import { useAuth } from "@/lib/auth";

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
    // Gambar tidak boleh overflow keluar halaman
    if (el.tagName === "IMG") {
      const img = el as HTMLElement;
      img.style.maxWidth = "100%";
      img.style.height = "auto";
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

const IMG_TAG = (url: string) =>
  `<img src="${url}" alt="gambar" style="max-width:100%;height:auto;border-radius:8px" />`;

// Modal edit konten halaman — editor VISUAL (teks & gambar langsung diedit
// seperti di Word), bukan kode HTML. Khusus admin.
export default function ContentEditorModal({ pageId, initialHtml, onSaved, onClose }: Props) {
  const { user } = useAuth();
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const savedRange = useRef<Range | null>(null);
  const imgAction = useRef<"insert" | "replace">("insert");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedImg, setSelectedImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = initialHtml;
    editorRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ingat posisi kursor terakhir di dalam editor supaya gambar disisipkan
  // tepat di tempat admin mengetik (klik toolbar memindahkan fokus).
  function saveSelection() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    if (editorRef.current?.contains(range.commonAncestorContainer)) {
      savedRange.current = range.cloneRange();
    }
  }

  function restoreSelection() {
    const sel = window.getSelection();
    if (sel && savedRange.current) {
      sel.removeAllRanges();
      sel.addRange(savedRange.current);
    }
    editorRef.current?.focus();
  }

  function runTool(tool: (typeof TOOLS)[number]) {
    restoreSelection();
    if (tool.command === "link") {
      const url = prompt("Alamat link (https://…):");
      if (!url) return;
      document.execCommand("createLink", false, url);
      return;
    }
    document.execCommand(tool.command, false, tool.value);
  }

  function applyColor(command: "foreColor" | "hiliteColor", color: string) {
    restoreSelection();
    document.execCommand(command, false, color);
  }

  // ---- Gambar ----
  function pickImage(action: "insert" | "replace") {
    imgAction.current = action;
    fileInput.current?.click();
  }

  async function onImagePicked(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setMessage("Mengunggah gambar…");
    let token: string | undefined;
    try {
      token = (await user?.getIdToken()) || undefined;
    } catch {
      token = undefined;
    }
    const res = await uploadPhoto(file, token);
    setUploading(false);
    setMessage("");
    if (res.error || !res.data) {
      setMessage(res.error || "Gagal mengunggah gambar.");
      return;
    }
    const url = res.data.url;
    if (imgAction.current === "replace" && selectedImg) {
      selectedImg.src = url;
      selectedImg.style.maxWidth = "100%";
      selectedImg.style.height = "auto";
    } else {
      restoreSelection();
      document.execCommand("insertHTML", false, IMG_TAG(url));
    }
  }

  function onEditorClick(e: React.MouseEvent) {
    const t = e.target as HTMLElement;
    setSelectedImg(t.tagName === "IMG" ? (t as HTMLImageElement) : null);
  }

  function setImgWidth(pct: string) {
    if (!selectedImg) return;
    selectedImg.style.width = pct;
    selectedImg.style.height = "auto";
  }

  function deleteImg() {
    selectedImg?.remove();
    setSelectedImg(null);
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

  const toolBtn =
    "min-w-9 px-2 py-1.5 text-sm font-semibold rounded-lg border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-700 dark:text-slate-200 hover:bg-pink-50 hover:border-pink-300 dark:hover:bg-slate-600 disabled:opacity-50";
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
        <div className="flex flex-wrap items-center gap-1.5 px-4 pt-3">
          {TOOLS.map((t) => (
            <button key={t.title} type="button" title={t.title} onClick={() => runTool(t)} className={toolBtn}>
              {t.label}
            </button>
          ))}

          {/* Warna teks & latar */}
          <label className={`${toolBtn} flex items-center gap-1 cursor-pointer`} title="Warna teks">
            A<input type="color" className="w-5 h-5 cursor-pointer" onChange={(e) => applyColor("foreColor", e.target.value)} />
          </label>
          <label className={`${toolBtn} flex items-center gap-1 cursor-pointer`} title="Warna latar / sorotan">
            ▨<input type="color" className="w-5 h-5 cursor-pointer" onChange={(e) => applyColor("hiliteColor", e.target.value)} />
          </label>

          <button type="button" title="Sisipkan gambar" onClick={() => pickImage("insert")} disabled={uploading} className={toolBtn}>
            {uploading ? "⏳" : "🖼️ Gambar"}
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              onImagePicked(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>

        {/* Bar aksi saat gambar diklik */}
        {selectedImg && (
          <div className="flex flex-wrap items-center gap-1.5 px-4 pt-2 text-sm">
            <span className="text-xs font-semibold text-pink-700 dark:text-pink-300">Gambar terpilih:</span>
            <button type="button" onClick={() => pickImage("replace")} disabled={uploading} className={toolBtn}>
              🔁 Ganti
            </button>
            <button type="button" onClick={() => setImgWidth("100%")} className={toolBtn}>
              Lebar 100%
            </button>
            <button type="button" onClick={() => setImgWidth("50%")} className={toolBtn}>
              50%
            </button>
            <button type="button" onClick={() => setImgWidth("25%")} className={toolBtn}>
              25%
            </button>
            <button type="button" onClick={deleteImg} className={toolBtn}>
              🗑 Hapus
            </button>
          </div>
        )}

        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onMouseUp={saveSelection}
          onKeyUp={saveSelection}
          onClick={onEditorClick}
          className="page-content flex-1 m-4 p-4 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 dark:text-slate-100 overflow-y-auto overflow-x-hidden min-h-[40vh] outline-none focus:ring-2 focus:ring-pink-300 break-words"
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
            <button type="button" onClick={save} disabled={saving || uploading} className="btn-3d px-5 py-2 text-sm font-medium disabled:opacity-60">
              {saving ? "Menyimpan…" : "Simpan"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
