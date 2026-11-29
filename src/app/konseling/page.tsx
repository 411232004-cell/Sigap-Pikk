import type { Metadata } from "next";
import PageContent from "@/components/PageContent";
import { html, styles } from "@/content/pages/konseling";

export const metadata: Metadata = { title: "PIK Care" };

export default function Page() {
  return <PageContent pageId="konseling" html={html} styles={styles} />;
}
