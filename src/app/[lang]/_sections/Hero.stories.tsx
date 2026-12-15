import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import portrait from "@/assets/hero-portrait.png";
import { Hero } from "./Hero";
import { Navigation } from "./Navigation";
import { SkillsBar } from "./SkillsBar";

const meta = {
  title: "Sections/Hero",
  component: Hero,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // Navigation в header викликає usePathname
    nextjs: { appDirectory: true },
    docs: {
      description: {
        component: `
Перший екран сайту: навігація зверху, заголовок з підписом і єдиною дією ліворуч, портрет праворуч на тлі рідкого архітектурного креслення, блок навичок знизу. Дивись через **Viewport** у тулбарі: на мобільному портрет іде окремим блоком під шапкою й розчиняється в фон.

**Параметри**
- \`title\`: головний заголовок, \`tagline\`: рядок під ним.
- \`ctaLabel\`, \`ctaHref\`: єдина дія (кнопка-посилання, якір на секцію, наприклад \`#contact\`).
- \`image\`, \`imageAlt\`: портрет, імпортований із \`src/assets\`.
- \`header\`, \`footer\`: верх і низ екрана (зазвичай \`Navigation\` і \`SkillsBar\`). На сайті шапка стоїть у \`layout\` над Hero, а висоту першого екрана без шапки дає утиліта \`hero-screen\`.

**Варіанти.** Один вигляд; розкладка за шириною: до 900px портрет блоком над текстом, від 901px текст у 5 колонках, портрет займає праву половину, від 1121px текст у 6 колонках, заголовок \`text-display\`.

**Стани.** Блок сам не інтерактивний: стани кнопки описані в \`Button\`. Креслення за портретом (осі, дуги, контур будинку) це декоративний напівпрозорий SVG кольору \`line\`, воно не заходить під текст і навички.

**Токени:** \`canvas\`, \`ink\`, \`line\`, \`aspect-portrait\`, \`font-body\`, \`font-display\`, \`text-display\`, \`text-display-sm\` (заголовок до 1120px), \`text-subtitle\`, \`page-px\`, \`gutter\` (відступ тексту зверху й знизу), \`cta-gap\`, \`tablet:\` і \`desktop:\`, а також \`Button\`.

**Контраст** (порахований): \`ink\` на \`canvas\` 16,11:1. Під текстом декору немає.

**Коли використовувати.** Один раз, перший екран головної сторінки.

**Коли не використовувати.** На внутрішніх сторінках: там потрібен звичайний заголовок. Не клади в \`header\` і \`footer\` інші блоки, ніж навігацію й навички.

**Як брати в код**

\`\`\`tsx
import portrait from "@/assets/hero-portrait.png";
import { Hero } from "@/app/[lang]/_sections/Hero";

<Hero
  title="«Цифровий досвід як архітектурний маршрут»"
  tagline="«Архітектура + діджитал»"
  ctaLabel="Надіслати повідомлення"
  ctaHref="#contact"
  image={portrait}
  header={<Navigation {...navigationProps} />}
  footer={<SkillsBar skills={skills} />}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    tagline: { control: "text" },
    ctaLabel: { control: "text" },
    ctaHref: { control: "text" },
    imageAlt: { control: "text" },
    image: { control: false },
    header: { control: false },
    footer: { control: false },
  },
  args: {
    title: "«Цифровий досвід як архітектурний маршрут: логіка, масштаб і відчуття простору.»",
    tagline: "«Архітектура + діджитал»",
    ctaLabel: "Надіслати повідомлення",
    ctaHref: "#contact",
    image: portrait,
    imageAlt: "Портрет Єви Мартинюк",
    header: (
      <Navigation
        name="Єва Мартинюк"
        homeHref="#"
        links={[
          { label: "Про мене", href: "#about" },
          { label: "Проекти", href: "#cases" },
          { label: "Послуги", href: "#services" },
          { label: "Контакти", href: "#contact" },
        ]}
        navLabel="Головна навігація"
        menuLabel="Меню"
        language={{
          label: "Мова",
          current: "uk",
          options: [
            { code: "uk", label: "UA", href: "#uk" },
            { code: "en", label: "EN", href: "#en" },
          ],
        }}
      />
    ),
    footer: (
      <SkillsBar
        label="Навички"
        skills={["Figma", "Web Design", "UX Research", "Design Systems", "Interaction Design"]}
      />
    ),
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
