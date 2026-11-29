// Override konten halaman via Firestore.
// Collection "contents", dokumen per halaman: { html, styles, footer, title, updatedAt }
// Jika dokumen ada → dipakai menggantikan konten bawaan (src/content/pages/*.ts).
"use client";

import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { getDb } from "./firebase";
import { friendlyError, withRetry, type Result } from "./api";

export type PageContentOverride = {
  html?: string;
  styles?: string;
  footer?: string;
  title?: string;
};

export async function getContentOverride(pageId: string): Promise<PageContentOverride | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const snap = await withRetry(() => getDoc(doc(db, "contents", pageId)), { retries: 1 });
    return snap.exists() ? (snap.data() as PageContentOverride) : null;
  } catch {
    return null; // konten bawaan tetap tampil
  }
}

export async function saveContentOverride(
  pageId: string,
  data: PageContentOverride
): Promise<Result<null>> {
  const db = getDb();
  if (!db) return { error: "Firestore belum dikonfigurasi" };
  if (data.html !== undefined && data.html.length > 200_000)
    return { error: "Konten terlalu besar (maks 200 KB)." };
  try {
    await withRetry(
      () => setDoc(doc(db, "contents", pageId), { ...data, updatedAt: serverTimestamp() }, { merge: true }),
      { retries: 1 }
    );
    return { data: null };
  } catch (e) {
    return { error: friendlyError(e, "Gagal menyimpan konten.") };
  }
}
