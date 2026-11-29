"use client";

import { useState, type FormEvent } from "react";
import { addComment, COMMENT_LIMITS, validateComment, type CommentItem } from "@/lib/comments";

// Form kirim komentar — validasi lokal dulu (pesan jelas), baru kirim.
export default function CommentForm({ onSubmitted }: { onSubmitted: (c: CommentItem, notice?: string) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const invalid = validateComment({ name, email, comment });
    if (invalid) {
      setError(invalid);
      return;
    }
    setSending(true);
    setError("");
    const res = await addComment({ name, email, comment });
    setSending(false);
    if (!res.data) {
      setError(res.error || "Gagal mengirim komentar.");
      return;
    }
    setName("");
    setEmail("");
    setComment("");
    onSubmitted(res.data, res.error);
  }

  const inputCls =
    "w-full px-4 py-2 rounded-md text-gray-800 focus:ring-2 focus:ring-pink-300 focus:border-transparent";

  return (
    <form onSubmit={onSubmit} className="mb-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">Nama</label>
          <input
            type="text"
            id="name"
            required
            maxLength={COMMENT_LIMITS.name}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputCls}
            placeholder="Nama Anda"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">Email (opsional)</label>
          <input
            type="email"
            id="email"
            maxLength={COMMENT_LIMITS.email}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
            placeholder="email@contoh.com"
          />
        </div>
      </div>
      <div className="mb-4">
        <label htmlFor="comment" className="block text-sm font-medium mb-1">Komentar</label>
        <textarea
          id="comment"
          rows={3}
          required
          maxLength={COMMENT_LIMITS.comment}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className={`${inputCls} px-3 text-sm`}
          placeholder="Tulis komentar atau saran Anda di sini..."
        />
        <p className="text-right text-xs opacity-60 mt-1">
          {comment.length}/{COMMENT_LIMITS.comment}
        </p>
      </div>
      {error && <p className="mb-3 text-sm bg-red-500/20 text-white rounded-md px-3 py-2">{error}</p>}
      <button
        type="submit"
        disabled={sending}
        className="bg-white text-pink-600 hover:bg-pink-100 px-6 py-2 rounded-md font-medium transition-colors disabled:opacity-60"
      >
        {sending ? "Mengirim…" : "Kirim Komentar"}
      </button>
    </form>
  );
}
