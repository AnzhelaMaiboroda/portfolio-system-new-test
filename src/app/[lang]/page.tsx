import { notFound } from "next/navigation";
import portrait from "@/assets/hero-portrait.png";
import aboutPhoto1 from "@/assets/about-1.webp";
import aboutPhoto2 from "@/assets/about-2.webp";
import serviceDesign from "@/assets/service-design.webp";
import serviceSpatial from "@/assets/service-spatial.webp";
import serviceResearch from "@/assets/service-research.webp";
import serviceAudit from "@/assets/service-audit.webp";
import serviceSystem from "@/assets/service-system.webp";
import { submitContact } from "./actions";
import { About } from "./_sections/About";
import { Contact } from "./_sections/Contact";
import { Footer } from "./_sections/Footer";
import { Hero } from "./_sections/Hero";
import { Navigation } from "./_sections/Navigation";
import { Services } from "./_sections/Services";
import { SkillsBar } from "./_sections/SkillsBar";
import { getDictionary, hasLocale, languageOptions, siteContacts } from "@/i18n/dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  // Порядок картинок той самий, що й послуг у словнику
  const serviceImages = [serviceDesign, serviceSpatial, serviceResearch, serviceAudit, serviceSystem];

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
    <Services
      title={t.servicesTitle}
      intro={t.servicesIntro}
      items={t.services.map((service, index) => ({ ...service, image: serviceImages[index] }))}
      ctaText={t.servicesCtaText}
      ctaHref="#contact"
    />
    <About
      title={t.aboutTitle}
      text={[...t.aboutText]}
      photos={[aboutPhoto1, aboutPhoto2]}
      photoAlts={[t.aboutPhotoAlts[0], t.aboutPhotoAlts[1]]}
    />
    <Contact
      title={t.contact.title}
      description={t.contact.description}
      form={t.contact}
      action={submitContact.bind(null, lang)}
    />
    <Footer
      name={t.name}
      homeHref={`/${lang}`}
      navTitle={t.footer.navTitle}
      navLabel={t.footer.navLabel}
      links={[...t.links]}
      contactsTitle={t.footer.contactsTitle}
      contacts={[
        { label: siteContacts.email, href: `mailto:${siteContacts.email}` },
        { label: siteContacts.phone, href: siteContacts.phoneHref },
        { label: "LinkedIn", href: siteContacts.linkedin, external: true },
        { label: "Behance", href: siteContacts.behance, external: true },
      ]}
      language={{
        label: t.langLabel,
        current: lang,
        options: [...languageOptions],
      }}
      copyright={`© 2026 ${t.name}. ${t.footer.rights}`}
    />
    </>
  );
}
