import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "../assets/work-cover-example.png";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Клікабельна картка роботи в списку проєктів: обкладинка, назва, короткий опис. Уся картка є одним посиланням.

**Параметри**
- \`title\`: назва роботи, обов'язкова.
- \`description\`: короткий опис під назвою, обов'язковий.
- \`image\`: обкладинка, імпортована з теки \`src/assets\` (не з \`public\`).
- \`imageAlt\`: опис обкладинки для читача екрана, за замовчуванням порожній (назва вже пояснює).
- \`href\`: куди веде картка.
- \`className\`: лише для розташування картки в сітці.

**Варіанти.** Один вигляд. Обкладинка завжди за пропорцією \`aspect-cover\`, зображення обрізається під неї (\`object-cover\`, зверху).

**Стани**
- default: заливка \`surface\`, рамка \`line\`, кути \`rounded-card\`.
- hover: заливка стає \`hover-fill\`. Працює лише на пристроях з курсором.
- focus (клавіатура, \`Tab\`): контур 2px кольору \`accent\` з відступом 4px навколо всієї картки.

**Токени:** \`surface\`, \`line\`, \`hover-fill\`, \`accent\`, \`ink\`, \`ink-muted\`, \`rounded-card\`, \`aspect-cover\`, \`text-lead\`, \`text-body\`, \`font-body\`.

**Контраст** (порахований): назва \`ink\` на \`surface\` 13,72:1, у hover на \`hover-fill\` 8,88:1; опис \`ink-muted\` на \`surface\` 7,12:1, у hover на \`hover-fill\` 4,61:1 (не нижче 4,5:1); контур фокусу \`accent\` на \`canvas\` 14,13:1 (потрібно не менше 3:1). Рамка \`line\` декоративна, текст на ній не лежить.

**Коли використовувати.** У списку або сітці робіт, коли кожна картка веде на сторінку роботи. Картки одного списку мають однакову пропорцію обкладинки.

**Коли не використовувати.** Для дії, що не є переходом (надіслати форму, відкрити меню): для цього є кнопка. Не клади в картку інші посилання чи кнопки: вона вже сама посилання.

**Як брати в код**

\`\`\`tsx
import cover from "@/assets/coworking.jpg";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  title="Коворкінг"
  description="Дипломний проєкт курсу UX/UI: від брифу до прототипу"
  image={cover}
  href="/works/coworking"
/>
\`\`\`

У цій історії як приклад використана картинка з макета Figma (\`src/assets/work-cover-example.png\`).
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    imageAlt: { control: "text" },
    href: { control: "text" },
    image: { control: false },
  },
  args: {
    title: "Коворкінг",
    description: "Дипломний проєкт курсу UX/UI: від брифу до прототипу",
    image: cover,
    imageAlt: "",
    href: "#",
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
