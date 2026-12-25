import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Footer } from "./Footer";

const meta = {
  title: "Sections/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // LanguageSwitcher викликає usePathname
    nextjs: { appDirectory: true },
    docs: {
      description: {
        component: `
Футер сайту: ім'я великим логотипом на всю ширину екрана, під ним ліворуч меню, праворуч контакти (пошта, телефон, LinkedIn, Behance), унизу по центру рядок з правами, праворуч перемикач мови (лінії між групами й низом немає).

**Параметри**
- \`name\`, \`homeHref\`: ім'я в логотипі (SVG-текст, який \`textLength\` розтягує на всю ширину, тому він масштабується разом з екраном) і куди веде клік по ньому.
- \`navTitle\`, \`navLabel\`, \`links\`: заголовок групи меню, підпис навігації для читача екрана, пункти (ті самі, що в шапці).
- \`contactsTitle\`, \`contacts\`: заголовок групи й посилання (\`mailto:\`, \`tel:\`, зовнішні). Із \`external: true\` відкриваються в новій вкладці, а читач екрана чує позначку «↗».
- \`language\`: параметри перемикача мови; у футері список відкривається вгору (\`dropUp\`).
- \`copyright\`: рядок з правами внизу.

**Варіанти.** Один вигляд; логотип завжди на всю ширину (бічні відступи 16 px, від 901px 32 px); до 1120px меню, контакти й перемикач мови йдуть одне під одним по центру, від 1121px меню ліворуч, контакти праворуч; від 1121px бічний відступ груп \`gutter\` (утиліта \`page-px\`).

**Стани** (посилання)
- default: \`text-body\`, \`ink\`; hover: підкреслення 2px кольору \`accent\` без заливки (лише на пристроях з курсором); focus (клавіатура): контур 2px \`accent\` з відступом 4px; висота не менша за \`touch\`.
- disabled немає: посилання або є, або його не показують.

**Токени:** \`canvas\`, \`ink\`, \`ink-muted\`, \`accent\`, \`rounded-control\`, \`font-display\`, \`font-body\`, \`text-subtitle\`, \`text-body\`, \`text-caption\`, \`touch\`, \`max-w-page\`, \`page-px\`, \`tablet:\`, \`desktop:\`.

**Контраст** (порахований): \`ink\` на \`canvas\` 16,11:1; \`ink-muted\` на \`canvas\` 8,37:1; контур фокусу \`accent\` на \`canvas\` 14,13:1.

**Контакти тимчасові.** Пошта, телефон і посилання вигадані (\`siteContacts\` у \`src/i18n/dictionaries.ts\`): перед публікацією замінити на справжні.

**Коли використовувати.** Унизу кожної сторінки, один раз, після блоку з формою.

**Коли не використовувати.** Для навігації всередині сторінки, це шапка.

**Як брати в код**

\`\`\`tsx
import { Footer } from "@/app/(site)/[lang]/_sections/Footer";

<Footer
  name="Єва Мартинюк"
  homeHref="/uk"
  navTitle="Навігація"
  navLabel="Навігація внизу сторінки"
  links={[{ label: "Контакти", href: "#contact" }]}
  contactsTitle="Контакти"
  contacts={[{ label: "hello@example.com", href: "mailto:hello@example.com" }]}
  copyright="© 2026 Єва Мартинюк. Усі права захищено"
  language={{
    label: "Мова",
    current: "uk",
    options: [
      { code: "uk", label: "UA", href: "/uk" },
      { code: "en", label: "EN", href: "/en" },
    ],
  }}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    name: { control: "text" },
    homeHref: { control: "text" },
    navTitle: { control: "text" },
    navLabel: { control: "text" },
    contactsTitle: { control: "text" },
    copyright: { control: "text" },
    links: { control: false },
    contacts: { control: false },
    language: { control: false },
  },
  args: {
    name: "Єва Мартинюк",
    homeHref: "#",
    navTitle: "Навігація",
    navLabel: "Навігація внизу сторінки",
    links: [
      { label: "Послуги", href: "#services" },
      { label: "Проєкти", href: "#cases" },
      { label: "Про мене", href: "#about" },
      { label: "Контакти", href: "#contact" },
    ],
    contactsTitle: "Контакти",
    contacts: [
      { label: "hello@example.com", href: "mailto:hello@example.com" },
      { label: "+380 00 000 00 00", href: "tel:+380000000000" },
      { label: "LinkedIn", href: "https://example.com/linkedin", external: true },
      { label: "Behance", href: "https://example.com/behance", external: true },
    ],
    copyright: "© 2026 Єва Мартинюк. Усі права захищено",
    language: {
      label: "Мова",
      current: "uk",
      options: [
        { code: "uk", label: "UA", href: "#uk" },
        { code: "en", label: "EN", href: "#en" },
      ],
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
