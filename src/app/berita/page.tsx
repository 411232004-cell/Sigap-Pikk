import type { Metadata } from "next";
import PageContent from "@/components/PageContent";
import { html, styles } from "@/content/pages/berita";

export const metadata: Metadata = { title: "SIGAP PIK" };

export default function Page() {
  return <PageContent pageId="berita" html={html} styles={styles} />;
}
