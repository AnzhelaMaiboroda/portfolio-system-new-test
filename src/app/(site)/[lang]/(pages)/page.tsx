import { notFound } from "next/navigation";
import portrait from "@/assets/hero-portrait.png";
import aboutPhoto1 from "@/assets/about-1.webp";
import aboutPhoto2 from "@/assets/about-2.webp";
import serviceDesign from "@/assets/service-design.jpg";
import serviceSpatial from "@/assets/service-spatial.jpg";
import serviceResearch from "@/assets/service-research.jpg";
import serviceAudit from "@/assets/service-audit.jpg";
import serviceSystem from "@/assets/service-system.jpg";
import { submitContact } from "../actions";
import { Reveal } from "../_animations/Reveal";
import { Intro } from "../_animations/Intro";
import { About } from "../_sections/About";
import { Contact } from "../_sections/Contact";
import { Hero } from "../_sections/Hero";
import { Services } from "../_sections/Services";
import { SkillsBar } from "../_sections/SkillsBar";
import { Works } from "../_sections/Works";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { getCases } from "@/lib/work";
import { toCard } from "@/lib/work-items";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const cases = await getCases(lang);
  // Порядок картинок той самий, що й послуг у словнику
  const serviceImages = [serviceDesign, serviceSpatial, serviceResearch, serviceAudit, serviceSystem];

  return (
    <Reveal>
    <main id="main-content">
    <Intro>
    <Hero
      title={t.title}
      tagline={t.tagline}
      ctaLabel={t.cta}
      ctaHref={t.ctaHref}
      image={portrait}
      imageAlt={t.portraitAlt}
      footer={<SkillsBar skills={[...t.skills]} label={t.skillsLabel} />}
    />
    </Intro>
    <Services
      title={t.servicesTitle}
      intro={t.servicesIntro}
      items={t.services.map((service, index) => ({ ...service, image: serviceImages[index] }))}
      ctaText={t.servicesCtaText}
      ctaHref="#contact"
    />
    {cases.length ? (
      <Works
        id="cases"
        title={t.work.title}
        items={cases.slice(0, 3).map((item) => toCard(lang, item))}
        more={{ label: t.work.all, href: `/${lang}/work` }}
      />
    ) : null}
    <About
      title={t.aboutTitle}
      text={[...t.aboutText]}
      photos={[aboutPhoto1, aboutPhoto2]}
      photoAlts={[t.aboutPhotoAlts[0], t.aboutPhotoAlts[1]]}
      link={{ label: t.aboutMore, href: `/${lang}/about` }}
    />
    <Contact
      title={t.contact.title}
      description={t.contact.description}
      form={t.contact}
      action={submitContact.bind(null, lang)}
      more={{ ...t.contactMore, href: `/${lang}/contact` }}
    />
    </main>
    </Reveal>
  );
}
