import type { Metadata } from "next";
import PageContent from "@/components/PageContent";
import { html, styles } from "@/content/pages/data";

export const metadata: Metadata = { title: "Prestasi PKK" };

export default function Page() {
  return <PageContent pageId="data" html={html} styles={styles} />;
}
