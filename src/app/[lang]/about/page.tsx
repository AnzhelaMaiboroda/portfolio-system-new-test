import { notFound } from "next/navigation";
import aboutPhoto from "@/assets/about-page.webp";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { AboutApproach } from "../_sections/AboutApproach";
import { AboutHero } from "../_sections/AboutHero";
import { AboutNext } from "../_sections/AboutNext";

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const about = t.aboutPage;

  return (
    <main id="main-content">
      <AboutHero
        title={about.title}
        subtitle={t.tagline}
        image={aboutPhoto}
        imageAlt={about.photoAlt}
        text={[...about.text]}
      />
      <AboutApproach
        title={about.approach.title}
        intro={about.approach.intro}
        stepsLabel={about.approach.stepsLabel}
        steps={[...about.approach.steps]}
        note={about.approach.note}
      />
      <AboutNext
        title={about.next.title}
        text={about.next.text}
        ctaLabel={about.next.cta}
        ctaHref={`/${lang}#contact`}
        reply={about.next.reply}
      />
    </main>
  );
}
