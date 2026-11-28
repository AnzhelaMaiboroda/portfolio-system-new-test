import { notFound } from "next/navigation";
import portrait from "@/assets/hero-portrait.png";
import aboutPhoto1 from "@/assets/about-1.webp";
import aboutPhoto2 from "@/assets/about-2.webp";
import { About } from "./_sections/About";
import { Hero } from "./_sections/Hero";
import { Navigation } from "./_sections/Navigation";
import { SkillsBar } from "./_sections/SkillsBar";
import { getDictionary, hasLocale, languageOptions } from "@/i18n/dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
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
    <About
      title={t.aboutTitle}
      services={[...t.aboutServices]}
      servicesLabel={t.aboutServicesLabel}
      text={[...t.aboutText]}      photos={[aboutPhoto1, aboutPhoto2]}
      photoAlts={[t.aboutPhotoAlts[0], t.aboutPhotoAlts[1]]}
    />
    </>
  );
}
