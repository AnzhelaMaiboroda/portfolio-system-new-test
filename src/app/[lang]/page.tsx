import { notFound } from "next/navigation";
import portrait from "@/assets/hero-portrait.png";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { SkillsBar } from "@/components/SkillsBar";
import { getDictionary, hasLocale, languageOptions } from "@/i18n/dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <Hero
      title={t.title}
      tagline={t.tagline}
      ctaLabel={t.cta}
      ctaHref={t.ctaHref}
      image={portrait}
      imageAlt={t.portraitAlt}
      header={
        <Navigation
          name={t.name}
          homeHref={`/${lang}`}
          links={[...t.links]}
          navLabel={t.navLabel}
          menuLabel={t.menuLabel}
          language={{
            label: t.langLabel,
            current: lang,
            options: [...languageOptions],
          }}
        />
      }
      footer={<SkillsBar skills={[...t.skills]} label={t.skillsLabel} />}
    />
  );
}
