import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const meta = {
  title: "Sections/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Шапка сайту: ім'я, пункти меню, перемикач мови. На екранах від 901px пункти йдуть у рядок, до 900px замість них кнопка-бургер з мобільним меню (дивись через **Viewport** у тулбарі Storybook). Знизу лінія \`line\`.

**Параметри**
- \`name\`: ім'я в логотипі, \`homeHref\`: куди веде клік по імені.
- \`links\`: пункти меню (\`label\`, \`href\`); посилання на сторінки, яких ще немає, роби якорями (\`#cases\`).
- \`navLabel\`, \`menuLabel\`: підписи навігації й бургера для читача екрана.
- \`language\`: параметри перемикача мови (дивись \`LanguageSwitcher\`).
- \`current\`: адреса поточного розділу для підсвічування в мобільному меню.

**Варіанти.** Один вигляд; розкладка змінюється за шириною екрана: до 900px бургер, від 901px рядок пунктів, від 1121px бічний відступ \`gutter\` (утиліта \`page-px\`).

**Стани**
- ім'я: \`font-display\`, \`text-heading\` (на мобільному \`text-heading-sm\`); hover: заливка \`hover-fill\`.
- пункти: \`text-body\`, \`ink\`; hover: заливка \`hover-fill\` з \`rounded-control\` (лише на пристроях з курсором).
- focus (клавіатура): контур 2px кольору \`accent\` з відступом 4px.
- стани перемикача мови й мобільного меню описані в їхніх компонентах.

**Токени:** \`ink\`, \`accent\`, \`hover-fill\`, \`line\`, \`rounded-control\`, \`font-display\`, \`font-body\`, \`text-heading\`, \`text-heading-sm\`, \`text-body\`, \`nav-gap-sm\`, \`nav-gap-lg\`, \`page-px\`, \`tablet:\` і \`desktop:\`.

**Контраст** (порахований): \`ink\` на \`canvas\` 16,11:1; контур фокусу \`accent\` на \`canvas\` 14,13:1. Фон шапки прозорий: вона лежить на \`canvas\` або поверх першого екрана того самого кольору.

**Коли використовувати.** Угорі кожної сторінки сайту, один раз.

**Коли не використовувати.** Для допоміжних меню всередині сторінки. Пунктів у шапці не більше п'яти, інакше вони не вміщаються в рядок.

**Як брати в код**

\`\`\`tsx
import { Navigation } from "@/app/[lang]/_sections/Navigation";

<Navigation
  name="Єва Мартинюк"
  homeHref="/uk"
  links={[{ label: "Проекти", href: "#cases" }]}
  navLabel="Головна навігація"
  menuLabel="Меню"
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
    navLabel: { control: "text" },
    menuLabel: { control: "text" },
    current: { control: "select", options: ["", "#about", "#cases", "#contacts"] },
    links: { control: false },
    language: { control: false },
  },
  args: {
    name: "Єва Мартинюк",
    homeHref: "#",
    navLabel: "Головна навігація",
    menuLabel: "Меню",
    current: "",
    links: [
      { label: "Про мене", href: "#about" },
      { label: "Проекти", href: "#cases" },
      { label: "Послуги", href: "#services" },
      { label: "Контакти", href: "#contacts" },
    ],
    language: {
      label: "Мова",
      current: "uk",
      options: [
        { code: "uk", label: "UA", href: "#uk" },
        { code: "en", label: "EN", href: "#en" },
      ],
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
