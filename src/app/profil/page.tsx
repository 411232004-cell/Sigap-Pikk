import type { Metadata } from "next";
import PageContent from "@/components/PageContent";
import { html } from "@/content/pages/profil";

export const metadata: Metadata = { title: "Profil" };

export default function Page() {
  return <PageContent pageId="profil" html={html} />;
}
