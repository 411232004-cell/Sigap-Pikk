"use client";

import { useCallback, useEffect, useState } from "react";
import { listComments, type CommentItem } from "@/lib/comments";
import CommentForm from "./comments/CommentForm";
import CommentList from "./comments/CommentList";

// Komentar & saran di halaman Helpdesk.
// Memuat via Firestore (fallback cache lokal); submit lewat service layer
// yang memvalidasi input dan menjaga komentar tidak hilang saat offline.
export default function CommentSection() {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    const res = await listComments();
    setComments(res.data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function onSubmitted(item: CommentItem, error?: string) {
    setComments((prev) => [item, ...prev]);
    setNotice(error || "Komentar terkirim — terima kasih!");
    setTimeout(() => setNotice(""), 6000);
  }

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-4 text-sm">
      <h3 className="text-xl font-semibold mb-4">Komentar &amp; Saran</h3>
      <CommentForm onSubmitted={onSubmitted} />
      {notice && <p className="mb-4 text-sm bg-white/15 rounded-md px-3 py-2">{notice}</p>}
      <CommentList comments={comments} loading={loading} />
    </div>
  );
}
