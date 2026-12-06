export const locales = ["uk", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uk";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

// Тексти першого екрана: з плану сайту (docs/plan.md, розділ 3, блок 1).
// Посилання на сторінки, яких ще немає, ведуть на якорі секцій (#about, #cases, #contact).
const dictionaries = {
  uk: {
    htmlLang: "uk",
    docTitle: "Єва Мартинюк — портфоліо",
    description: "Архітектура + діджитал",
    name: "Єва Мартинюк",
    navLabel: "Головна навігація",
    menuLabel: "Меню",
    langLabel: "Мова",
    footer: {
      navTitle: "Навігація",
      navLabel: "Навігація внизу сторінки",
      contactsTitle: "Контакти",
      rights: "Усі права захищено",
    },
    links: [
      { label: "Послуги", href: "#services" },
      { label: "Проекти", href: "#cases" },
      { label: "Про мене", href: "#about" },
      { label: "Контакти", href: "#contact" },
    ],
    title: "Цифровий досвід як архітектурний маршрут: логіка, масштаб і відчуття простору.",
    tagline: "Архітектура + діджитал",
    cta: "Надіслати повідомлення",
    ctaHref: "#contact",
    skillsLabel: "Навички",
    skills: ["Figma", "Web Design", "UX Research", "User Flow", "Design Systems", "Interaction Design"],
    portraitAlt: "Портрет Єви Мартинюк",
    servicesTitle: "Послуги",
    servicesIntro:
      "Допоможу вам пройти шлях від дослідження потреб користувачів до готового інтерфейсу.",
    services: [
      {
        title: "UX/UI дизайн",
        description:
          "Проєктую вебсайти та цифрові продукти для онлайн-магазинів і сервісів. Вибудовую послідовну навігацію та зрозумілу візуальну ієрархію.",
      },
      {
        title: "Phygital & Spatial UI",
        description:
          "Створюю концепції, що поєднують цифровий інтерфейс із фізичним простором. Це бронювання місць, інтерактивна навігація та віртуальні тури.",
      },
      {
        title: "UX-дослідження та інформаційна архітектура",
        description:
          "Досліджую потреби й поведінку аудиторії. За допомогою User Flow прибираю зайві кроки та заплутану навігацію.",
      },
      {
        title: "UX/UI аудит та редизайн",
        description:
          "Аналізую наявні інтерфейси та пропоную рішення для проблемних місць. Покращую мобільну версію та доступність за принципами WCAG.",
      },
      {
        title: "Дизайн-системи та UI Kit",
        description:
          "Розробляю компоненти, стилі та правила їх використання. Така основа зберігає цілісність і спрощує масштабування продукту.",
      },
    ],
    servicesCtaText: "Маєте задачу? Надішліть повідомлення через форму.",
    aboutTitle: "Про мене",
    aboutText: [
      "Я Єва Мартинюк, студентка архітектурного університету в Чернівцях, спеціальність «Архітектура та містобудування». Завершила курс UX/UI і маю 1 рік досвіду в навчальних проєктах.",
      "Архітектура навчила мене мислити маршрутом: де людина починає, куди повертає і як знаходить вихід. Цей підхід я переношу в інтерфейси через чітку композицію, зрозумілу навігацію та увагу до деталей.",
      "Шукаю стажування або Junior UX/UI позицію в студії на межі архітектури та діджитал у країнах Європи. Відкрита й до фрилансу.",
    ],
    aboutPhotoAlts: ["Єва в кріслі з ноутбуком", "Єва за робочим столом з кресленнями"],
    // Тексти форми заявки: з таблиці текстів секції «Contact & Connect»
    contact: {
      title: "Збудуймо новий цифровий маршрут разом",
      description:
        "Відкрита до обговорення стажування чи Junior UI/UX позиції, комерційних та Phygital-проєктів.",
      formSubtitle: "Відповім протягом одного робочого дня.",
      nameLabel: "Ваше ім'я",
      namePlaceholder: "Ім'я та прізвище або назва компанії",
      emailLabel: "Ваш Email",
      emailPlaceholder: "name@example.com",
      messageLabel: "Ваше повідомлення",
      messagePlaceholder: "Коротко розкажіть про ваш проєкт, терміни чи вакансію...",
      messageHint: "Максимум 1000 символів",
      counter: "символів",
      counterLimit: "Досягнуто ліміту — 1000 символів",
      submit: "Відправити повідомлення →",
      sending: "Надсилаємо...",
      errorPrefix: "Помилка:",
      errors: {
        nameEmpty: "Введіть ваше ім'я.",
        emailEmpty: "Введіть ваш Email.",
        emailInvalid: "Введіть коректну Email-адресу.",
        messageEmpty: "Напишіть повідомлення.",
        messageTooLong: "Повідомлення перевищує ліміт у 1000 символів.",
      },
      failure:
        "Щось пішло не так. Не вдалося надіслати повідомлення. Спробуйте ще раз трохи пізніше або напишіть мені напряму на Email.",
      successTitle: "Дякую! Повідомлення успішно відправлено.",
      successText: "Відповім протягом одного робочого дня. Бажаю гарного дня!",
      another: "Написати ще одне повідомлення",
      trapLabel: "Не заповнюйте це поле",
    },
  },
  en: {
    htmlLang: "en",
    docTitle: "Yeva Martynyuk — portfolio",
    description: "Architecture + digital",
    name: "Yeva Martynyuk",
    navLabel: "Main navigation",
    menuLabel: "Menu",
    langLabel: "Language",
    footer: {
      navTitle: "Navigation",
      navLabel: "Footer navigation",
      contactsTitle: "Contacts",
      rights: "All rights reserved",
    },
    links: [
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#cases" },
      { label: "About me", href: "#about" },
      { label: "Contacts", href: "#contact" },
    ],
    title: "Digital experience as an architectural route: logic, scale and a sense of space.",
    tagline: "Architecture + digital",
    cta: "Send a message",
    ctaHref: "#contact",
    skillsLabel: "Skills",
    skills: ["Figma", "Web Design", "UX Research", "User Flow", "Design Systems", "Interaction Design"],
    portraitAlt: "Portrait of Yeva Martynyuk",
    servicesTitle: "Services",
    servicesIntro:
      "I can take you from user needs research to a finished interface.",
    services: [
      {
        title: "UX/UI design",
        description:
          "I design websites and digital products for online shops and services. I build consistent navigation and a clear visual hierarchy.",
      },
      {
        title: "Phygital & Spatial UI",
        description:
          "I create concepts that connect digital interfaces with physical space. These include seat booking, interactive navigation and virtual tours.",
      },
      {
        title: "UX research and information architecture",
        description:
          "I research audience needs and behaviour. I use User Flows to remove extra steps and confusing navigation.",
      },
      {
        title: "UX/UI audit and redesign",
        description:
          "I review existing interfaces and suggest solutions for problem areas. I improve the mobile version and accessibility following WCAG.",
      },
      {
        title: "Design systems and UI Kits",
        description:
          "I build components, styles and usage guidelines. This foundation keeps a product consistent and easier to scale.",
      },
    ],
    servicesCtaText: "Have a task? Send a message through the form.",
    aboutTitle: "About me",
    aboutText: [
      "I'm Yeva Martynyuk, a student at the architecture university in Chernivtsi, majoring in Architecture and Urban Planning. I've completed a UX/UI course and have 1 year of experience in study projects.",
      "Architecture taught me to think in routes: where a person starts, where they turn and how they find the way out. I bring this approach to interfaces through clear composition, simple navigation and attention to detail.",
      "I'm looking for an internship or a junior UX/UI position at a studio where architecture meets digital, in European countries. I'm also open to freelance work.",
    ],
    aboutPhotoAlts: ["Yeva in an armchair with a laptop", "Yeva at her desk with drawings"],
    // Form texts: from the "Contact & Connect" texts table
    contact: {
      title: "Let's Build a New Digital Journey Together",
      description:
        "I'm open to internship opportunities, Junior UI/UX positions, commercial and Phygital projects.",
      formSubtitle: "I'll reply within one business day.",
      nameLabel: "Your Name",
      namePlaceholder: "Full name or company name",
      emailLabel: "Your Email",
      emailPlaceholder: "name@example.com",
      messageLabel: "Your Message",
      messagePlaceholder: "Tell me briefly about your project, timeline or job opportunity...",
      messageHint: "Maximum 1000 characters",
      counter: "characters",
      counterLimit: "Character limit reached — 1000 characters",
      submit: "Send Message →",
      sending: "Sending...",
      errorPrefix: "Error:",
      errors: {
        nameEmpty: "Please enter your name.",
        emailEmpty: "Please enter your email.",
        emailInvalid: "Please enter a valid email address.",
        messageEmpty: "Please enter your message.",
        messageTooLong: "Your message exceeds the 1000-character limit.",
      },
      failure:
        "Something went wrong. Your message couldn't be sent. Please try again later or contact me directly via email.",
      successTitle: "Thank you! Your message has been sent successfully.",
      successText: "I'll get back to you within one business day. Have a lovely day!",
      another: "Send Another Message",
      trapLabel: "Do not fill in this field",
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

// Контакти й посилання футера (docs/plan.md, розділ 8.1).
// ТИМЧАСОВІ, ВИГАДАНІ ДАНІ: перед публікацією замінити на справжні.
export const siteContacts = {
  email: "hello@example.com",
  phone: "+380 00 000 00 00",
  phoneHref: "tel:+380000000000",
  linkedin: "https://example.com/linkedin",
  behance: "https://example.com/behance",
  resume: "https://example.com/resume.pdf",
} as const;

// Мови для перемикача: короткий підпис і адреса сторінки
export const languageOptions = [
  { code: "uk", label: "UA", href: "/uk" },
  { code: "en", label: "EN", href: "/en" },
] as const;
