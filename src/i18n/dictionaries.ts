export const locales = ["uk", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uk";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

// Тексти першого екрана: з плану сайту (docs/plan.md, розділ 3, блок 1).
// Посилання на сторінки, яких ще немає, ведуть на якорі секцій; «Проєкти», «Про мене» і «Контакти» ведуть на сторінки /work, /about і /contact.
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
      { label: "Проєкти", href: "/work" },
      { label: "Про мене", href: "/about" },
      { label: "Контакти", href: "/contact" },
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
    // Короткий текст секції на головній: решта на сторінці «Про мене» (docs/about.md)
    aboutText: [
      "Я Єва, студентка архітектури. Проєктую інтерфейси як маршрути: щоб кожен крок був зрозумілим, а шлях легким. Відкрита до стажування, Junior-позиції та фрилансу.",
    ],
    aboutMore: "Більше про мене",
    aboutPhotoAlts: ["Єва в кріслі з ноутбуком", "Єва за робочим столом з кресленнями"],
    // Рядок під формою на головній: посилання на сторінку «Контакти»
    contactMore: {
      before: "Інші способи зв'язку — на сторінці ",
      link: "„Контакти“",
      after: "",
    },
    // Сторінка «Про мене» (/uk/about): тексти з docs/about.md
    aboutPage: {
      title: "Про мене",
      photoAlt: "Єва за робочим столом: ноутбук з інтерфейсом, архітектурні ескізи й макет будинку",
      text: [
        "Я — Єва Мартинюк, студентка архітектури з Чернівців та UX/UI-дизайнерка. Я проєктую користувацький шлях так, як архітектор проєктує рух будівлею. Як і у фізичному проєктуванні, де кожен квадратний метр має власну функцію, у цифрових інтерфейсах я фокусуюся на відсутності «сліпих зон».",
        "Навчаюся в архітектурному університеті за спеціальністю «Архітектура та містобудування». У курсових проєктах розробляла концепції будівель, громадських просторів та містобудівних генпланів. Це навчило мене системно працювати з масштабом, сітками та сценаріями руху людини. З архітектури я принесла ArchiCAD, AutoCAD і 3ds Max: навички роботи з суворими геометричними сітками, осями, просторовими планами та 3D-моделюванням.",
        "У 2025–2026 роках пройшла спеціалізований курс з UX/UI-дизайну. Дипломним проєктом став Phygital-сервіс бронювання місць у коворкінгу (успішно захищений), де я поєднала план фізичного поверху з інтерактивним сценарієм вибору робочої зони. Наразі всі мої проєкти навчальні та концептуальні.",
        "У Figma створюю UI Kit і дизайн-системи, працюю з Auto Layout, анімацією Motion та інтерактивними прототипами; також користуюся FigJam і Miro. З UX-методів будую User Flow, розробляю інформаційну архітектуру, роблю модульний Wireframing («креслення» екранів) і WCAG-аудит доступності.",
        "Українська для мене рідна, англійська на рівні B2: цього достатньо для UX-досліджень, супровідних листів і впевненої комунікації з міжнародними замовниками. Я відкрита до стажування чи Junior UI/UX-позиції в студіях та до комерційних фриланс-проєктів. Демонструю прозору дослідницьку дисципліну, інженерну точність і готовність викладатися на 100%.",
      ],
      approach: {
        title: "Цифровий продукт як будівля",
        intro: "Екран — це простір, а не просто сторінка.",
        stepsLabel: "Етапи шляху",
        steps: [
          { title: "Вхід", text: "Людина одразу розуміє, де вона і куди йти." },
          { title: "Повороти й паузи", text: "Кожен крок має свій масштаб і час на рішення." },
          { title: "Вихід", text: "Шлях завершується зрозумілою дією без тупиків." },
        ],
        note: "Враховую просторовий контекст, фізичну ергономіку та Phygital-сценарії.",
      },
      tools: {
        title: "Інструменти",
        items: [
          { name: "Figma", text: "UI Kit, дизайн-системи, Auto Layout та інтерактивні прототипи." },
          { name: "FigJam", text: "Спільна дошка поруч із макетами у Figma." },
          { name: "Miro", text: "Ще одна дошка, з якою я працюю." },
          { name: "ArchiCAD", text: "Просторові плани та 3D-моделювання." },
          { name: "AutoCAD", text: "Креслення з суворими геометричними сітками й осями." },
        ],
      },
      next: {
        title: "Що далі",
        text: "Я коротко розповіла про себе, тепер розкажіть про себе й свій проєкт: вебсайт, Phygital-сервіс чи e-commerce. Працюю віддалено, гібридно або офлайн.",
        cta: "Написати мені",
        reply: "Відповідаю протягом одного робочого дня на пошту.",
      },
    },
    preview: {
      label: "Режим превʼю",
      text: "Режим превʼю: ви бачите й чернетки.",
      expired: "Вхід у Keystatic завершився: чернетки не показуються. Увійдіть в адмінку знову.",
      exit: "Вийти з превʼю",
    },
    work: {
      title: "Проєкти",
      all: "Усі проєкти",
      other: "Інші проєкти",
      empty: "Поки немає опублікованих проєктів.",
      role: "Роль",
      year: "Рік",
      type: "Тип проєкту",
      status: "Статус",
      team: "Команда",
      tools: "Інструменти",
      tags: "Напрями",
      links: "Посилання",
      projectTypes: { diploma: "Дипломний проєкт", course: "Курсовий проєкт", university: "Університетський проєкт" },
      stages: { defended: "Захищено", concept: "Концепт", reformatting: "Переформатовується" },
    },
    notFound: {
      title: "Сторінку не знайдено",
      text: "Такої сторінки немає або вона ще не опублікована.",
      home: "На головну",
      cta: "Усі проєкти",
    },
    // Тексти форми заявки: з таблиці текстів секції «Contact & Connect»
    contact: {
      title: "Збудуймо новий цифровий маршрут разом",
      description:
        "Відкрита до обговорення стажування чи Junior UI/UX позиції, комерційних та Phygital-проєктів.",
      formSubtitle: "Відповім протягом одного робочого дня.",
      nameLabel: "Ваше ім'я",
      namePlaceholder: "Ім'я або назва компанії",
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
    // Сторінка «Контакти» (/uk/contact); форма береться з `contact`
    contactPage: {
      title: "Контакти",
      subtitle: "Розкажіть про проєкт або просто напишіть. Відповідаю протягом одного робочого дня",
      channelsTitle: "Канали зв'язку",
      emailLabel: "Пошта",
      copy: "Скопіювати пошту",
      copied: "Скопійовано",
      copyFailed: "Не вдалося скопіювати. Виділіть адресу й скопіюйте вручну",
      formTitle: "Або напишіть тут",
      bannerAlt: "Єва за робочим столом у світлій студії: ноутбук, архітектурні креслення й макет будинку",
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
      { label: "Projects", href: "/work" },
      { label: "About me", href: "/about" },
      { label: "Contacts", href: "/contact" },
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
    // Short home section text: the rest is on the About page (docs/about.md)
    aboutText: [
      "I'm Yeva, an architecture student. I design interfaces as routes: so that every step is clear and the way feels easy. I'm open to internships, Junior roles and freelance work.",
    ],
    aboutMore: "More about me",
    aboutPhotoAlts: ["Yeva in an armchair with a laptop", "Yeva at her desk with drawings"],
    // Line under the form on the home page: link to the Contact page
    contactMore: {
      before: "Other ways to get in touch are on the ",
      link: "“Contact”",
      after: " page",
    },
    // About page (/en/about): texts from docs/about.md
    aboutPage: {
      title: "About me",
      photoAlt: "Yeva at her desk: a laptop with an interface, architectural sketches and a house model",
      text: [
        "I'm Yeva Martynyuk, an architecture student from Chernivtsi and a UX/UI designer. I design the user journey the way an architect designs movement through a building. As in physical design, where every square metre has its own function, in digital interfaces I focus on leaving no “blind spots”.",
        "I study at an architecture university, majoring in Architecture and Urban Planning. In my coursework I developed concepts for buildings, public spaces and urban master plans. It taught me to work systematically with scale, grids and the way people move. From architecture I bring ArchiCAD, AutoCAD and 3ds Max: experience with strict geometric grids, axes, spatial plans and 3D modelling.",
        "In 2025–2026 I completed a specialised UX/UI design course. My final project was a Phygital seat booking service for a coworking space (successfully defended), where I combined a physical floor plan with an interactive workspace selection flow. For now, all my projects are study and concept projects.",
        "In Figma I build UI kits and design systems and work with Auto Layout, Motion animation and interactive prototypes; I also use FigJam and Miro. My UX methods are User Flow, information architecture, modular wireframing (“drawings” of screens) and WCAG accessibility audits.",
        "Ukrainian is my native language and my English is B2: enough for UX research, cover letters and confident communication with international clients. I'm open to an internship or a Junior UI/UX role at a studio, and to commercial freelance projects. I bring transparent research discipline, engineering precision and a readiness to give 100%.",
      ],
      approach: {
        title: "A digital product as a building",
        intro: "A screen is a space, not just a page.",
        stepsLabel: "Stages of the route",
        steps: [
          { title: "Entrance", text: "People immediately understand where they are and where to go." },
          { title: "Turns and pauses", text: "Every step has its own scale and time to decide." },
          { title: "Exit", text: "The path ends with a clear action and no dead ends." },
        ],
        note: "I take spatial context, physical ergonomics and Phygital scenarios into account.",
      },
      tools: {
        title: "Tools",
        items: [
          { name: "Figma", text: "UI kits, design systems, Auto Layout and interactive prototypes." },
          { name: "FigJam", text: "A shared board next to my Figma files." },
          { name: "Miro", text: "Another board I work with." },
          { name: "ArchiCAD", text: "Spatial plans and 3D modelling." },
          { name: "AutoCAD", text: "Drawings with strict geometric grids and axes." },
        ],
      },
      next: {
        title: "What's next",
        text: "I've told you a little about myself, now tell me about yourself and your project: a website, a Phygital service or e-commerce. I work remotely, hybrid or on site.",
        cta: "Write to me",
        reply: "I reply by email within one business day.",
      },
    },
    preview: {
      label: "Preview mode",
      text: "Preview mode: drafts are visible.",
      expired: "Your Keystatic sign-in has expired, so drafts are hidden. Sign in to the admin again.",
      exit: "Exit preview",
    },
    work: {
      title: "Projects",
      all: "All projects",
      other: "Other projects",
      empty: "No published projects yet.",
      role: "Role",
      year: "Year",
      type: "Project type",
      status: "Status",
      team: "Team",
      tools: "Tools",
      tags: "Directions",
      links: "Links",
      projectTypes: { diploma: "Diploma project", course: "Course project", university: "University project" },
      stages: { defended: "Defended", concept: "Concept", reformatting: "Being reformatted" },
    },
    notFound: {
      title: "Page not found",
      text: "This page does not exist or is not published yet.",
      home: "Home page",
      cta: "All projects",
    },
    // Form texts: from the "Contact & Connect" texts table
    contact: {
      title: "Let's Build a New Digital Journey Together",
      description:
        "I'm open to internship opportunities, Junior UI/UX positions, commercial and Phygital projects.",
      formSubtitle: "I'll reply within one business day.",
      nameLabel: "Your Name",
      namePlaceholder: "Name or company",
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
    // "Contact" page (/en/contact); the form comes from `contact`
    contactPage: {
      title: "Contact",
      subtitle: "Tell me about your project or just say hello. I reply within one business day",
      channelsTitle: "Ways to reach me",
      emailLabel: "Email",
      copy: "Copy email",
      copied: "Copied",
      copyFailed: "Couldn't copy. Select the address and copy it manually",
      formTitle: "Or write here",
      bannerAlt: "Yeva at her desk in a bright studio: a laptop, architectural drawings and a house model",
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

// Мови для перемикача: короткий підпис і адреса головної (перемикач сам додає поточну сторінку)
export const languageOptions = [
  { code: "uk", label: "UA", href: "/uk" },
  { code: "en", label: "EN", href: "/en" },
] as const;
