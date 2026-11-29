"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { getContentOverride } from "@/lib/content";
import ContentEditorModal from "./ContentEditorModal";

type Props = {
  pageId: string;
  html: string;
  styles?: string;
};

// Merender konten halaman. Jika admin login dan Firestore punya override
// (doc contents/{pageId}), konten override yang dipakai.
export default function PageContent({ pageId, html, styles }: Props) {
  const { isAdmin, configured } = useAuth();
  const [overrideHtml, setOverrideHtml] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    getContentOverride(pageId).then((data) => {
      if (data?.html) setOverrideHtml(data.html);
    });
  }, [pageId]);

  const contentHtml = overrideHtml ?? html;

  return (
    <>
      {styles && <style dangerouslySetInnerHTML={{ __html: styles }} />}

      {isAdmin && configured && (
        <div className="max-w-5xl mx-auto px-4 pt-4 flex justify-end">
          <button type="button" onClick={() => setEditing(true)} className="btn-3d px-4 py-2 text-sm font-medium">
            ✏️ Edit Konten
          </button>
        </div>
      )}

      <div className="page-content" dangerouslySetInnerHTML={{ __html: contentHtml }} />

      {editing && (
        <ContentEditorModal
          pageId={pageId}
          initialHtml={contentHtml}
          onClose={() => setEditing(false)}
          onSaved={(html) => {
            setOverrideHtml(html);
            setEditing(false);
          }}
        />
      )}
    </>
  );
}
