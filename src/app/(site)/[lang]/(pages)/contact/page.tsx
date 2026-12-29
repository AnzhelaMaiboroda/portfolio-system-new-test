import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { getDictionary, hasLocale, siteContacts } from "@/i18n/dictionaries";
import { submitContact } from "../../actions";
import banner from "@/assets/contact-banner.jpg";
import { Reveal } from "../../_animations/Reveal";
import { Intro } from "../../_animations/Intro";
import { ContactChannels } from "../../_sections/ContactChannels";
import { ContactFormBlock } from "../../_sections/ContactFormBlock";
import { ContactBlueprint } from "../../_sections/ContactBlueprint";
import { ContactIntro } from "../../_sections/ContactIntro";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, { title: `${t.contactPage.title} — ${t.name}` });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const page = t.contactPage;

  return (
    <Reveal>
    <main id="main-content">
      <Intro>
      <ContactIntro
        title={page.title}
        subtitle={page.subtitle}
        image={banner}
        imageAlt={page.bannerAlt}
      />
      </Intro>
      <ContactChannels
        title={page.channelsTitle}
        email={siteContacts.email}
        copyLabel={page.copy}
        copiedLabel={page.copied}
        copyFailedText={page.copyFailed}
        links={[
          { label: "LinkedIn", href: siteContacts.linkedin },
          { label: "Behance", href: siteContacts.behance },
        ]}
      />
      <ContactFormBlock
        title={page.formTitle}
        form={t.contact}
        action={submitContact.bind(null, lang)}
      />
      <ContactBlueprint />
    </main>
    </Reveal>
  );
}
