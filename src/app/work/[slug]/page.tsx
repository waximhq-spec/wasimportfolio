import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { PageMotion } from "@/components/PageMotion";
import { casePages, getCase } from "@/content/cases";
import { site } from "@/content/site";

// Static export: only the slugs listed here exist
export const dynamicParams = false;

export function generateStaticParams() {
  return casePages.map((c) => ({ slug: c.showcase.id }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return {};
  const title = `${item.name} case study — ${site.name}`;
  return {
    title,
    description: item.showcase.headline,
    openGraph: { title, description: item.showcase.headline, type: "article" },
  };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();
  return (
    <>
      <CaseStudyPage item={item} />
      <PageMotion />
    </>
  );
}
