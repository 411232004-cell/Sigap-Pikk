import type { Metadata } from "next";
import PageContent from "@/components/PageContent";
import { html } from "@/content/pages/kegiatan";

export const metadata: Metadata = { title: "Kegiatan" };

export default function Page() {
  return <PageContent pageId="kegiatan" html={html} />;
}
