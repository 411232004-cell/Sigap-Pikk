// Service layer komentar Helpdesk.
// Prioritas Firestore; fallback localStorage bila Firestore belum
// dikonfigurasi ATAU write gagal karena jaringan (komentar tidak hilang).
// Semua input divalidasi + disanitasi — selaras dengan firestore.rules.
"use client";

import { collection, addDoc, getDocs, query, orderBy, limit, serverTimestamp } from "firebase/firestore";
import { getDb } from "./firebase";
import { friendlyError, withRetry, type Result } from "./api";

export type CommentItem = {
  id: string;
  name: string;
  email: string;
  comment: string;
  date: string;
};

export type CommentInput = { name: string; email: string; comment: string };

export const COMMENT_LIMITS = { name: 100, email: 200, comment: 2000 } as const;
const LS_KEY = "pkkComments";
const PAGE_SIZE = 50;

// ---- Validasi + sanitasi (wajib lolos sebelum kirim ke mana pun) ----
export function validateComment(input: CommentInput): string | null {
  const name = input.name.trim();
  const comment = input.comment.trim();
  if (!name) return "Nama wajib diisi.";
  if (name.length > COMMENT_LIMITS.name) return `Nama maksimal ${COMMENT_LIMITS.name} karakter.`;
  if (!comment) return "Komentar wajib diisi.";
  if (comment.length > COMMENT_LIMITS.comment)
    return `Komentar maksimal ${COMMENT_LIMITS.comment} karakter.`;
  if (input.email.trim().length > COMMENT_LIMITS.email)
    return `Email maksimal ${COMMENT_LIMITS.email} karakter.`;
  return null;
}

function sanitize(s: string): string {
  // Buang karakter kontrol (kecuali newline) — React sudah escape HTML saat render.
  return s.trim().replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
}

// ---- localStorage fallback ----
function loadLocal(): CommentItem[] {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveLocal(item: CommentItem) {
  try {
    const existing = loadLocal();
    existing.unshift(item);
    localStorage.setItem(LS_KEY, JSON.stringify(existing.slice(0, 100)));
  } catch {
    // storage penuh/di-disable — biarkan saja
  }
}

// ---- API publik ----
export async function listComments(): Promise<Result<CommentItem[]>> {
  const db = getDb();
  if (db) {
    try {
      const snap = await withRetry(() =>
        getDocs(query(collection(db, "comments"), orderBy("createdAt", "desc"), limit(PAGE_SIZE)))
      );
      return {
        data: snap.docs.map((d) => {
          const v = d.data();
          return {
            id: d.id,
            name: String(v.name ?? ""),
            email: String(v.email ?? ""),
            comment: String(v.comment ?? ""),
            date: String(v.date ?? ""),
          };
        }),
      };
    } catch {
      // Firestore tidak terjangkau -> tampilkan cache lokal
      return { data: loadLocal() };
    }
  }
  return { data: loadLocal() };
}

export async function addComment(input: CommentInput): Promise<Result<CommentItem>> {
  const invalid = validateComment(input);
  if (invalid) return { error: invalid };

  const item: CommentItem = {
    id: String(Date.now()),
    name: sanitize(input.name),
    email: sanitize(input.email) || "Anonim",
    comment: sanitize(input.comment),
    date: new Date().toLocaleString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  const db = getDb();
  if (!db) {
    saveLocal(item);
    return { data: item };
  }
  try {
    await withRetry(() =>
      addDoc(collection(db, "comments"), { ...item, createdAt: serverTimestamp() })
    );
    return { data: item };
  } catch (e) {
    // Jangan hilangkan komentar pengguna — simpan lokal + kabari.
    saveLocal(item);
    return {
      data: item,
      error: `${friendlyError(e, "Gagal mengirim ke server.")} Komentar disimpan di perangkat ini.`,
    };
  }
}
