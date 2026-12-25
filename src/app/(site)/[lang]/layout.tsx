import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { getDictionary, hasLocale, languageOptions, locales, siteContacts } from "@/i18n/dictionaries";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { fontVariables } from "../../fonts";
import { Reveal } from "./_animations/Reveal";
import { Footer } from "./_sections/Footer";
import { Navigation } from "./_sections/Navigation";
import { PreviewBanner } from "./_sections/PreviewBanner";
import { SiteHeader } from "./_sections/SiteHeader";
import "../../globals.css";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dictionary = getDictionary(lang);
  // Значення для головної й сторінок без власних метаданих (наприклад «не знайдено»)
  return {
    metadataBase: new URL(siteUrl),
    ...pageMetadata(lang, { title: dictionary.docTitle }),
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const t = getDictionary(lang);
  // Якорі з / і мовою: працюють з будь-якої сторінки й не скидають мову
  const links = t.links.map((link) => ({ ...link, href: `/${lang}${link.href}` }));
  const language = { label: t.langLabel, current: lang, options: [...languageOptions] };

  return (
    <html lang={t.htmlLang} className={fontVariables}>
      <body>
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
        {/* Лише запускає перехід між сторінками; перетікає весь екран, див. globals.css */}
        <ViewTransition>
          <div className="page-fade">{children}</div>
        </ViewTransition>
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
      </body>
    </html>
  );
}
