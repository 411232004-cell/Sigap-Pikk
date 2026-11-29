import type { Metadata } from "next";
import PageContent from "@/components/PageContent";
import CommentSection from "@/components/CommentSection";
import { html } from "@/content/pages/kontak";

export const metadata: Metadata = { title: "Helpdesk" };

export default function Page() {
  return (
    <>
      <PageContent pageId="kontak" html={html} />
      <section className="bg-pink-600 text-white py-8 mt-10">
        <div className="max-w-5xl mx-auto px-4">
          <CommentSection />
        </div>
      </section>
    </>
  );
}
