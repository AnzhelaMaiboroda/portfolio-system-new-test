import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { getCases } from "@/lib/work";
import { toCard } from "@/lib/work-items";
import { Reveal } from "../../_animations/Reveal";
import { Intro } from "../../_animations/Intro";
import { Works } from "../../_sections/Works";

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
  const cases = await getCases(lang);

  return (
    <Reveal>
    <main id="main-content">
      <Intro>
      <Works
        title={t.work.title}
        headingLevel={1}
        items={cases.map((item) => toCard(lang, item))}
        emptyText={t.work.empty}
      />
      </Intro>
    </main>
    </Reveal>
  );
}
