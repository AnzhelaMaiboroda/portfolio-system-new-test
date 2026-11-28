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
    docs: {
      description: {
        component: `
Перший екран сайту: навігація зверху, заголовок з підписом і єдиною дією ліворуч, портрет праворуч зі світінням, блок навичок знизу. Дивись через **Viewport** у тулбарі: на мобільному портрет іде окремим блоком під шапкою й розчиняється в фон.

**Параметри**
- \`title\`: головний заголовок, \`tagline\`: рядок під ним.
- \`ctaLabel\`, \`ctaHref\`: єдина дія (кнопка-посилання, якір на секцію, наприклад \`#cases\`).
- \`image\`, \`imageAlt\`: портрет, імпортований із \`src/assets\`.
- \`header\`, \`footer\`: верх і низ екрана (зазвичай \`Navigation\` і \`SkillsBar\`).

**Варіанти.** Один вигляд; розкладка за шириною: до 900px портрет блоком над текстом, від 901px текст у 5 колонках, портрет займає праву половину, від 1121px текст у 6 колонках, заголовок \`text-display\`.

**Стани.** Блок сам не інтерактивний: стани кнопки описані в \`Button\`. Світіння за портретом це декоративний шар (\`hero-glow\`) з кольорів \`canvas\` і \`ink\`, воно не заходить під текст і навички.

**Токени:** \`canvas\`, \`ink\`, \`aspect-portrait\`, \`font-body\`, \`font-display\`, \`text-display\`, \`text-display-sm\` (заголовок до 1120px), \`text-subtitle\`, \`page-px\`, \`page-py\`, \`cta-gap\` (на основі \`gutter\`), \`tablet:\` і \`desktop:\`, а також \`Button\`.

**Контраст** (порахований і виміряний на макеті): білий текст на \`canvas\` 16,11:1; найгірше місце під заголовком, найближче до світіння, не нижче 7,5:1. Пар нижче 4,5:1 немає.

**Коли використовувати.** Один раз, перший екран головної сторінки.

**Коли не використовувати.** На внутрішніх сторінках: там потрібен звичайний заголовок. Не клади в \`header\` і \`footer\` інші блоки, ніж навігацію й навички.

**Як брати в код**

\`\`\`tsx
import portrait from "@/assets/hero-portrait.png";
import { Hero } from "@/app/[lang]/_sections/Hero";

<Hero
  title="«Цифровий досвід як архітектурний маршрут»"
  tagline="«Архітектура + діджитал»"
  ctaLabel="Дивитися роботи"
  ctaHref="#cases"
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
    ctaLabel: "Дивитися роботи",
    ctaHref: "#cases",
    image: portrait,
    imageAlt: "Портрет Єви Мартинюк",
    header: (
      <Navigation
        name="Єва Мартинюк"
        homeHref="#"
        links={[
          { label: "Про мене", href: "#about" },
          { label: "Проекти", href: "#cases" },
          { label: "Контакти", href: "#contacts" },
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
