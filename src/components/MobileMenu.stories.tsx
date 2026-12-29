import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MobileMenu } from "./MobileMenu";

const meta = {
  title: "Components/MobileMenu",
  component: MobileMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Мобільне меню: кнопка-бургер і панель з пунктами меню. Видиме лише на екранах до 900px (від 901px сховане класом \`tablet:hidden\`), тому в Storybook дивись його через **Viewport** у тулбарі: обери Mobile.

**Параметри**
- \`label\`: підпис кнопки й навігації для читача екрана, наприклад «Меню». Обов'язковий.
- \`links\`: пункти меню (\`label\`, \`href\`).
- \`current\`: адреса поточної сторінки, цей пункт підсвічується й отримує \`aria-current="page"\`; коли вона змінюється, меню закривається.
- \`disabled\`: вимикає меню (через \`aria-disabled\`, бургер лишається у фокусі).
- \`disabledReason\`: пояснення для читача екрана, зв'язане з кнопкою через \`aria-describedby\`.

**Варіанти.** Один вигляд.

**Стани**
- default: кнопка 48×48 (іконка 24 і відступ 12 з кожного боку) з іконкою з трьох ліній кольору \`ink\`; hover: заливка \`hover-fill\`.
- відкрите: іконка стає хрестиком, під шапкою випадає панель \`overlay\` з рамкою \`line\` на всю ширину шапки з пунктами стовпчиком (\`text-lead\`, \`rounded-control\`, відступ 16, без розділювачів). Панель позиціонується від найближчого предка з \`relative\` (шапки).
- hover пункту: підкреслення 2px кольору \`accent\` (лише на пристроях з курсором); натиснутий пункт: заливка \`hover-fill\`.
- поточна сторінка: заливка \`accent\`, текст \`ink-on-accent\`.
- focus (клавіатура): контур 2px кольору \`accent\` з відступом 4px.
- disabled: іконка кольору \`ink-muted\`, курсор \`not-allowed\`, без hover; клік і Enter панель не відкривають, відкрита панель закривається.
- Патерн disclosure: кнопка з \`aria-expanded\` і \`aria-controls\` на список; список завжди в коді, закритий схований атрибутом \`hidden\`, тому Tab у нього не заходить. Без \`role="menu"\`.
- Закривається: Escape, вибір пункту (в обох випадках фокус повертається на бургер), зміна адреси, клік поза меню, вихід фокуса з меню, перехід на ширину від 901px.
- Анімація: панель з'являється за 0,2s (\`animate-menu-in\`), при \`prefers-reduced-motion\` лише проявляється, без зсуву (\`animate-menu-fade\`).

**Токени:** \`ink\`, \`ink-muted\`, \`accent\`, \`ink-on-accent\`, \`hover-fill\`, \`overlay\`, \`line\`, \`rounded-control\`, \`text-lead\`, \`font-body\`.

**Контраст** (порахований): \`ink-muted\` на \`canvas\` 8,37:1 (вимкнений бургер); \`ink\` на \`overlay\` не менше 14:1; \`ink\` на \`hover-fill\` 8,88:1; \`ink-on-accent\` на \`accent\` 14,13:1; контур фокусу \`accent\` на \`canvas\` 14,13:1.

**Коли використовувати.** У шапці на вузьких екранах замість рядка пунктів. Використовується разом із \`Navigation\`, окремо зазвичай не потрібен.

**Коли не використовувати.** На широких екранах: там пункти йдуть у рядок. 
**Як брати в код**

\`\`\`tsx
import { MobileMenu } from "@/components/MobileMenu";

<header className="relative">
  <MobileMenu
    label="Меню"
    links={[
      { label: "Про мене", href: "#about" },
      { label: "Проєкти", href: "#cases" },
    ]}
  />
</header>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    current: { control: "select", options: ["", "/about", "/contact", "#about", "#cases"] },
    links: { control: false },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    label: "Меню",
    current: "",
    disabled: false,
    disabledReason: "",
    links: [
      { label: "Про мене", href: "#about" },
      { label: "Проєкти", href: "#cases" },
      { label: "Контакти", href: "#contact" },
    ],
  },
  // Панель позиціонується від найближчого relative: показуємо її в «шапці»
  decorators: [
    (Story) => (
      <header className="relative flex justify-end border-b border-line px-4 py-2 tablet:justify-start">
        <Story />
      </header>
    ),
  ],
} satisfies Meta<typeof MobileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Disabled: Story = {
  args: { disabled: true, disabledReason: "Меню тимчасово недоступне" },
};
