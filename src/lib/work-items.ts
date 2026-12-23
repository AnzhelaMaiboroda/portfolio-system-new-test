import type { WorksItem } from "@/app/(site)/[lang]/_sections/Works";
import type { Locale } from "@/i18n/dictionaries";
import type { CaseSummary } from "./work";

/** Дані кейсу у вигляді картки `WorkCard`. */
export const toCard = (lang: Locale, item: CaseSummary): WorksItem => ({
  href: `/${lang}/work/${item.slug}`,
  title: item.title,
  description: item.summary,
  image: item.cover,
  imageAlt: item.coverAlt,
  authorRole: item.role,
  year: item.year,
  tags: item.tags,
  lang: item.lang,
});
