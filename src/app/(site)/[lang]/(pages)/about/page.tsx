import type { Metadata } from "next";
import { notFound } from "next/navigation";
import aboutPhoto from "@/assets/about-page.webp";
import { pageMetadata } from "@/lib/seo";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { Reveal } from "../../_animations/Reveal";
import { Intro } from "../../_animations/Intro";
import { AboutApproach } from "../../_sections/AboutApproach";
import { AboutHero } from "../../_sections/AboutHero";
import { AboutNext } from "../../_sections/AboutNext";
import { AboutTools } from "../../_sections/AboutTools";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, { title: `${t.aboutPage.title} — ${t.name}` });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const about = t.aboutPage;

  return (
    <Reveal>
    <main id="main-content">
      <Intro>
      <AboutHero
        title={about.title}
        subtitle={t.tagline}
        image={aboutPhoto}
        imageAlt={about.photoAlt}
        text={[...about.text]}
      />
      </Intro>
      <AboutApproach
        title={about.approach.title}
        intro={about.approach.intro}
        stepsLabel={about.approach.stepsLabel}
        steps={[...about.approach.steps]}
        note={about.approach.note}
      />
      <AboutTools title={about.tools.title} items={[...about.tools.items]} />
      <AboutNext
        title={about.next.title}
        text={about.next.text}
        ctaLabel={about.next.cta}
        ctaHref={`/${lang}/contact`}
        reply={about.next.reply}
      />
    </main>
    </Reveal>
  );
}
