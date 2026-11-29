import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageContent from "@/components/PageContent";
import * as pokja1 from "@/content/pages/pokja1";
import * as pokja2 from "@/content/pages/pokja2";
import * as pokja3 from "@/content/pages/pokja3";
import * as pokja4 from "@/content/pages/pokja4";

const PAGES: Record<string, { title: string; html: string }> = {
  "1": pokja1,
  "2": pokja2,
  "3": pokja3,
  "4": pokja4,
};

export function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }];
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: PAGES[id]?.title || "Pokja" };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const content = PAGES[id];
  if (!content) notFound();
  return <PageContent pageId={`pokja${id}`} html={content.html} />;
}
