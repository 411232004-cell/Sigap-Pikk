import type { Metadata } from "next";
import PageContent from "@/components/PageContent";
import { html, styles } from "@/content/pages/home";

export const metadata: Metadata = { title: "Beranda" };

export default function Page() {
  return <PageContent pageId="home" html={html} styles={styles} />;
}
