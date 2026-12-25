import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Кнопка для головних дій на сторінці: «Дивитися роботи», «Написати мені».

**Параметри**
- \`variant\`: \`primary\` (за замовчуванням) або \`secondary\`.
- \`size\`: \`md\` (за замовчуванням) або \`lg\`.
- \`disabled\`: вимкнена кнопка, за замовчуванням \`false\`. Робиться через \`aria-disabled\`, кнопка лишається у фокусі.
- \`disabledReason\`: пояснення під вимкненою кнопкою, зв'язане з нею через \`aria-describedby\`.
- \`href\`: якщо задано, кнопка стає посиланням (\`<a>\`) з тим самим виглядом: для переходу на сторінку чи якір (\`#cases\`). Посилання не буває вимкненим, \`disabled\` тоді ігнорується.
- решта звичайних атрибутів кнопки (\`onClick\`, \`type\`, \`aria-label\`).

**Варіанти**
- \`primary\`: заливка \`accent\`, текст \`ink-on-accent\`. Одна на екран або блок, головна дія.
- \`secondary\`: без заливки, межа \`ink-muted\`, текст \`ink\`. Для другорядної дії поруч з основною.

**Розміри**
- \`md\`: текст \`text-body\`, відступи \`px-4 py-3\`, висота не менше \`touch\`.
- \`lg\`: текст \`text-lead\`, відступ \`p-4\`. Для першого екрана.

**Стани**
- default: як у варіанті.
- hover: \`primary\` змінює заливку на \`ink-muted\`, \`secondary\` отримує заливку \`hover-fill\`. Hover працює лише на пристроях з курсором.
- focus (клавіатура, \`Tab\`): контур 2px кольору \`accent\` з відступом 4px, проявляється плавно.
- active (натискання мишею, пальцем чи пробілом): заливка як у hover, кнопка трохи меншає (95%) і повертається після відпускання.
- переходи між станами: 200 мс, \`ease-out\`, лише класами Tailwind. Зі «зменшити рух» кольори й контур змінюються так само плавно, але кнопка не меншає.
- disabled: заливка \`surface\` (\`primary\`) або межа \`surface\` (\`secondary\`), текст \`ink-muted\`. Курсор «заборонено», hover не діє, клік і \`Enter\` нічого не роблять.

**Токени:** \`accent\`, \`ink-on-accent\`, \`ink\`, \`ink-muted\`, \`hover-fill\`, \`surface\`, \`rounded-control\`, \`text-body\`, \`text-lead\`, \`font-body\`, \`touch\`.

**Контраст** (порахований): \`ink-on-accent\` на \`accent\` 14,13:1; \`ink-on-accent\` на \`ink-muted\` (hover) 8,37:1; \`ink\` на \`canvas\` 16,11:1; \`ink\` на \`hover-fill\` 8,88:1; межа \`ink-muted\` на \`canvas\` 8,37:1 (потрібно не менше 3:1); контур фокусу \`accent\` на \`canvas\` 14,13:1.

**Коли використовувати.** Дія, яку користувач робить на сторінці: перейти до робіт, надіслати форму. Для переходів між розділами сайту є пункти меню, а не кнопка. Не став поруч кілька \`primary\`.

**Коли не використовувати.** Для вимкненої дії без пояснення: завжди додавай \`disabledReason\`, щоб користувач знав, чому кнопка недоступна.

**Як брати в код**

\`\`\`tsx
import { Button } from "@/components/Button";

<Button size="lg">Дивитися роботи</Button>

<Button variant="secondary">Завантажити резюме</Button>

<Button disabled disabledReason="Заповніть усі поля форми">
  Надіслати
</Button>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    href: { control: "text" },
  },
  args: {
    children: "Дивитися роботи",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "Кнопка недоступна, поки не заповнено форму",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
