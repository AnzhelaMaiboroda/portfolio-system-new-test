// SEO-метадані сторінок сайту: title, description і картка для шерингу.
import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/i18n/dictionaries";

/** Адреса живого сайту для `metadataBase`. */
export const siteUrl = "https://portfolio-system-new-test.vercel.app/uk";

export interface ShareImage {
  /** Адреса від кореня сайту, наприклад `/og-default.jpg`. */
  src: string;
  width: number;
  height: number;
}

/** Спільна картинка: `public/og-default.jpg`. */
const defaultShareImage: ShareImage = { src: "/og-default.jpg", width: 1200, height: 630 };

/**
 * `openGraph` сторінки повністю замінює `openGraph` з layout, тому тут завжди всі поля разом.
 * Адреса картинки повна й від кореня домену: відносну Next.js дописав би після `/uk` з `siteUrl`,
 * а файли з `public` лежать без мовного префікса.
 */
export function pageMetadata(
  lang: Locale,
  { title, description, image }: { title: string; description?: string; image?: ShareImage },
): Metadata {
  const t = getDictionary(lang);
  const share = image ?? defaultShareImage;
  const text = description ?? t.description;

  return {
    title,
    description: text,
    openGraph: {
      title,
      description: text,
      type: "website",
      siteName: t.name,
      locale: lang === "uk" ? "uk_UA" : "en_US",
      images: [{ url: new URL(share.src, siteUrl).href, width: share.width, height: share.height, alt: title }],
    },
  };
}
