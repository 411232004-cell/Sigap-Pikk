"use client";

import type { CommentItem } from "@/lib/comments";

// Daftar komentar. Teks dirender biasa — React meng-escape HTML secara
// otomatis, jadi tidak perlu dangerouslySetInnerHTML.
export default function CommentList({ comments, loading }: { comments: CommentItem[]; loading: boolean }) {
  if (loading) return <p className="text-center py-4 opacity-75">Memuat komentar…</p>;
  if (comments.length === 0)
    return <p className="text-center py-4">Belum ada komentar. Jadilah yang pertama berkomentar!</p>;

  return (
    <div className="space-y-4">
      {comments.map((c) => (
        <div key={c.id} className="bg-white/10 p-4 rounded-lg shadow-inner">
          <div className="flex justify-between items-start gap-3 mb-2">
            <div className="min-w-0">
              <h4 className="font-semibold break-words">{c.name}</h4>
              {c.email !== "Anonim" && <span className="text-sm text-pink-200 break-all">{c.email}</span>}
            </div>
            <span className="text-xs opacity-75 shrink-0">{c.date}</span>
          </div>
          <p className="text-pink-50 whitespace-pre-wrap break-words">{c.comment}</p>
        </div>
      ))}
    </div>
  );
}
