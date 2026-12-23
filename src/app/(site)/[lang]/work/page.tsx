import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { getPublishedCases } from "@/lib/work";
import { toCard } from "@/lib/work-items";
import { Works } from "../_sections/Works";

export async function generateMetadata({ params }: PageProps<"/[lang]/work">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, { title: `${t.work.title} — ${t.name}` });
}

export default async function WorkPage({ params }: PageProps<"/[lang]/work">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const cases = await getPublishedCases(lang);

  return (
    <main id="main-content">
      <Works
        title={t.work.title}
        headingLevel={1}
        items={cases.map((item) => toCard(lang, item))}
        emptyText={t.work.empty}
      />
    </main>
  );
}
