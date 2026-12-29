import { notFound } from "next/navigation";
import { getDictionary, hasLocale, languageOptions, siteContacts } from "@/i18n/dictionaries";
import { Reveal } from "../_animations/Reveal";
import { Footer } from "../_sections/Footer";
import { Navigation } from "../_sections/Navigation";
import { PreviewBanner } from "../_sections/PreviewBanner";
import { SiteHeader } from "../_sections/SiteHeader";

/**
 * Шапка й футер звичайних сторінок. «Не знайдено» (`../not-found.tsx`) стоїть вище цього layout,
 * тому замінює його разом зі сторінкою.
 */
export default async function PagesLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const t = getDictionary(lang);
  // Якорі з / і мовою: працюють з будь-якої сторінки й не скидають мову
  const links = t.links.map((link) => ({ ...link, href: `/${lang}${link.href}` }));
  const language = { label: t.langLabel, current: lang, options: [...languageOptions] };

  return (
    <>
      <SiteHeader>
        <PreviewBanner lang={lang} />
        <Navigation
          name={t.name}
          homeHref={`/${lang}`}
          links={links}
          navLabel={t.navLabel}
          menuLabel={t.menuLabel}
          language={language}
        />
      </SiteHeader>
      {children}
      <Reveal>
        <Footer
          name={t.name}
          homeHref={`/${lang}`}
          navTitle={t.footer.navTitle}
          navLabel={t.footer.navLabel}
          links={links}
          contactsTitle={t.footer.contactsTitle}
          contacts={[
            { label: siteContacts.email, href: `mailto:${siteContacts.email}` },
            { label: siteContacts.phone, href: siteContacts.phoneHref },
            { label: "LinkedIn", href: siteContacts.linkedin, external: true },
            { label: "Behance", href: siteContacts.behance, external: true },
          ]}
          language={language}
          copyright={`© 2026 ${t.name}. ${t.footer.rights}`}
        />
      </Reveal>
    </>
  );
}
