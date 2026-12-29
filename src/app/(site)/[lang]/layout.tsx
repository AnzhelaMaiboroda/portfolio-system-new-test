import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { getDictionary, hasLocale, locales } from "@/i18n/dictionaries";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { fontVariables } from "../../fonts";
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

  return (
    <html lang={t.htmlLang} className={fontVariables}>
      <body>
        {/* Лише запускає перехід між сторінками; перетікає весь екран, див. globals.css.
            Шапка й футер у `(pages)/layout.tsx`: сторінка «не знайдено» показується без них */}
        <ViewTransition>
          <div className="page-fade">{children}</div>
        </ViewTransition>
      </body>
    </html>
  );
}
