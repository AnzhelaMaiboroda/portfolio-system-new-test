import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LanguageSwitcher } from "./LanguageSwitcher";

const meta = {
  title: "Sections/LanguageSwitcher",
  component: LanguageSwitcher,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    // usePathname працює в історіях лише з App Router
    nextjs: { appDirectory: true, navigation: { pathname: "/uk/about" } },
    docs: {
      description: {
        component: `
Перемикач мови сайту: кнопка з поточною мовою («UA ▾») і випадний список посилань на ту саму сторінку іншими мовами.

**Параметри**
- \`label\`: підпис для читача екрана, наприклад «Мова». Обов'язковий.
- \`current\`: код поточної мови (\`uk\` або \`en\`).
- \`options\`: усі мови: \`code\`, короткий підпис \`label\` (\`UA\`) і адреса головної \`href\` (\`/uk\`).
- \`dropUp\`: список відкривається вгору (для футера внизу сторінки). За замовчуванням вниз.

**Та сама сторінка.** Компонент читає адресу через \`usePathname\` і замінює префікс поточної мови: з \`/uk/about\` пункт EN веде на \`/en/about\`. Якщо адреса не починається з \`href\` поточної мови, веде на головну. Якір (\`#services\`) не переноситься. В історіях адресу задає \`parameters.nextjs.navigation.pathname\`.

**Варіанти.** Список відкривається вниз (шапка) або вгору (\`dropUp\`, футер).

**Стани**
- default: кнопка з поточною мовою й стрілкою, текст \`text-lang\`.
- відкритий список: стрілка перевертається, під кнопкою панель \`overlay\` з рамкою \`line\`, \`rounded-control\`.
- hover пункту (не поточного): заливка \`hover-fill\`. Працює лише на пристроях з курсором.
- поточна мова: заливка \`accent\`, текст \`ink-on-accent\`, \`aria-current\`.
- focus (клавіатура): контур 2px кольору \`accent\` з відступом 4px.
- Закривається: Escape (фокус повертається на кнопку), клік поза списком, вибір мови.

**Токени:** \`ink\`, \`accent\`, \`ink-on-accent\`, \`hover-fill\`, \`overlay\`, \`line\`, \`rounded-control\`, \`text-lang\`, \`text-body\`, \`font-body\`, \`touch\`.

**Контраст** (порахований): \`ink\` на \`canvas\` 16,11:1; \`ink\` на \`hover-fill\` 8,88:1; \`ink-on-accent\` на \`accent\` 14,13:1; контур фокусу \`accent\` на \`canvas\` 14,13:1.

**Коли використовувати.** У шапці сайту, коли є кілька мов. Кожна мова це окрема адреса (\`/uk\`, \`/en\`), тому пункти є посиланнями, а не кнопками.

**Коли не використовувати.** Якщо мова одна: перемикач без вибору нічого не дає, його не показують.

**Як брати в код**

\`\`\`tsx
import { LanguageSwitcher } from "@/app/(site)/[lang]/_sections/LanguageSwitcher";

<LanguageSwitcher
  label="Мова"
  current="uk"
  options={[
    { code: "uk", label: "UA", href: "/uk" },
    { code: "en", label: "EN", href: "/en" },
  ]}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    current: { control: "select", options: ["uk", "en"] },
    dropUp: { control: "boolean" },
    options: { control: false },
  },
  args: {
    label: "Мова",
    current: "uk",
    dropUp: false,
    options: [
      { code: "uk", label: "UA", href: "/uk" },
      { code: "en", label: "EN", href: "/en" },
    ],
  },
} satisfies Meta<typeof LanguageSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
