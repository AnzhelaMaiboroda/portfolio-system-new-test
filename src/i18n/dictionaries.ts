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
    aboutTitle: "Про мене",
    aboutServicesLabel: "Що я можу зробити як дизайнерка",
    aboutServices: [
      "Веб-дизайн",
      "UX-дослідження",
      "Дизайн-системи",
      "Прототипування",
      "Інтерфейси в Figma",
      "Візуальна подача проєктів",
    ],
    aboutText: [
      "Я Єва Мартинюк, архітекторка за освітою та UX/UI-дизайнерка за новим напрямом. Звикла бачити простір через композицію, ритм і деталі — тепер шукаю ці ж принципи в цифрових інтерфейсах.",
      "Мені цікаво, як архітектурне мислення може формувати досвід взаємодії з продуктом: від першого враження до найменшого елемента. Зараз досліджую цю межу між фізичним і цифровим та хочу розвиватися в студії, де вони перетинаються.",
    ],
    aboutPhotoAlts: ["Єва в кріслі з ноутбуком", "Єва за робочим столом з кресленнями"],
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
    aboutTitle: "About me",
    aboutServicesLabel: "What I can do as a designer",
    aboutServices: [
      "Web design",
      "UX research",
      "Design systems",
      "Prototyping",
      "Interfaces in Figma",
      "Visual project presentation",
    ],
    aboutText: [
      "I'm Yeva Martynyuk, an architect by education and a UX/UI designer by my new direction. I'm used to seeing space through composition, rhythm and detail — now I look for the same principles in digital interfaces.",
      "I'm curious how architectural thinking can shape the experience of interacting with a product: from the first impression to the smallest element. I'm now exploring the line between physical and digital and want to grow in a studio where they meet.",
    ],
    aboutPhotoAlts: ["Yeva in an armchair with a laptop", "Yeva at her desk with drawings"],
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

// Мови для перемикача: короткий підпис і адреса сторінки
export const languageOptions = [
  { code: "uk", label: "UA", href: "/uk" },
  { code: "en", label: "EN", href: "/en" },
] as const;
