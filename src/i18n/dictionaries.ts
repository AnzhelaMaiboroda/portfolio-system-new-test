export const locales = ["uk", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uk";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

// Тексти першого екрана: з плану сайту (docs/plan.md, розділ 3, блок 1).
// Посилання на сторінки, яких ще немає, ведуть на якорі секцій (#about, #cases, #contacts).
const dictionaries = {
  uk: {
    htmlLang: "uk",
    docTitle: "Єва Мартинюк — портфоліо",
    description: "Архітектура + діджитал",
    name: "Єва Мартинюк",
    navLabel: "Головна навігація",
    menuLabel: "Меню",
    langLabel: "Мова",
    links: [
      { label: "Про мене", href: "#about" },
      { label: "Проекти", href: "#cases" },
      { label: "Контакти", href: "#contacts" },
    ],
    title: "«Цифровий досвід як архітектурний маршрут: логіка, масштаб і відчуття простору.»",
    tagline: "«Архітектура + діджитал»",
    cta: "Дивитися роботи",
    ctaHref: "#cases",
    skillsLabel: "Навички",
    skills: ["Figma", "Web Design", "UX Research", "Design Systems", "Interaction Design"],
    portraitAlt: "Портрет Єви Мартинюк",
  },
  en: {
    htmlLang: "en",
    docTitle: "Yeva Martynyuk — portfolio",
    description: "Architecture + digital",
    name: "Yeva Martynyuk",
    navLabel: "Main navigation",
    menuLabel: "Menu",
    langLabel: "Language",
    links: [
      { label: "About me", href: "#about" },
      { label: "Projects", href: "#cases" },
      { label: "Contacts", href: "#contacts" },
    ],
    title: "«Digital experience as an architectural route: logic, scale and a sense of space.»",
    tagline: "«Architecture + digital»",
    cta: "View works",
    ctaHref: "#cases",
    skillsLabel: "Skills",
    skills: ["Figma", "Web Design", "UX Research", "Design Systems", "Interaction Design"],
    portraitAlt: "Portrait of Yeva Martynyuk",
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

// Мови для перемикача: короткий підпис і адреса сторінки
export const languageOptions = [
  { code: "uk", label: "UA", href: "/uk" },
  { code: "en", label: "EN", href: "/en" },
] as const;
