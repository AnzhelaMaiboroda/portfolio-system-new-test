import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { getCase, getCases, getPublishedCases } from "@/lib/work";
import { toCard } from "@/lib/work-items";
import { Reveal } from "../../../_animations/Reveal";
import { Intro } from "../../../_animations/Intro";
import { CaseStudy } from "../../../_sections/CaseStudy";
import { Works } from "../../../_sections/Works";

// Усі опубліковані кейси готові наперед (generateStaticParams). Інші адреси (чернетка, помилка в slug)
// чекають на відповідь сервера без заглушки й отримують справжній статус 404
export const instant = false;

export async function generateStaticParams() {
  const cases = await getPublishedCases("uk");
  // Cache Components не приймає порожній список: заглушка веде на «не знайдено»
  return cases.length ? cases.map(({ slug }) => ({ slug })) : [{ slug: "__empty__" }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const item = await getCase(slug, lang);
  if (!item) return {};
  return pageMetadata(lang, { title: item.title, description: item.summary, image: item.ogImage });
}

export default async function CasePage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const item = await getCase(slug, lang);
  if (!item) notFound();

  const t = getDictionary(lang);
  const others = (await getCases(lang)).filter((other) => other.slug !== slug);

  return (
    <Reveal>
    <main id="main-content">
      <Intro>
      <CaseStudy
        title={item.title}
        summary={item.summary}
        cover={item.cover}
        coverAlt={item.coverAlt}
        facts={[
          { label: t.work.role, value: item.role },
          { label: t.work.year, value: item.year },
          { label: t.work.type, value: t.work.projectTypes[item.projectType] },
          { label: t.work.status, value: `${t.work.stages[item.stage]}. ${item.statusNote}` },
          { label: t.work.team, value: item.team },
          ...(item.tools.length ? [{ label: t.work.tools, value: item.tools.join(", ") }] : []),
        ]}
        tags={item.tags}
        tagsLabel={t.work.tags}
        links={item.links}
        linksLabel={t.work.links}
        body={item.body}
        back={{ label: t.work.all, href: `/${lang}/work` }}
        contentLang={item.lang}
        bodyLang={item.bodyLang}
      />
      </Intro>
      {others.length ? (
        <Works title={t.work.other} layout="grid" items={others.map((other) => toCard(lang, other))} />
      ) : null}
    </main>
    </Reveal>
  );
}
