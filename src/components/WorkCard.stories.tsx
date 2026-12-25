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
Клікабельна картка роботи в списку проєктів: обкладинка, назва, роль, рік, теги, короткий опис. Уся картка є одним посиланням.

**Параметри**
- \`title\`: назва роботи, обов'язкова.
- \`description\`: короткий опис під назвою, обов'язковий.
- \`image\`: обкладинка з її справжніми \`width\` і \`height\`: імпортована з теки \`src/assets\` або \`{ src, width, height }\` обкладинки кейсу з \`public/images/work\`.
- \`authorRole\`, \`year\`, \`tags\`: роль, рік і теги, необов'язкові.
- \`imageAlt\`: опис обкладинки для читача екрана, за замовчуванням порожній (назва вже пояснює).
- \`href\`: куди веде картка.
- \`disabled\`: недоступна картка (через \`aria-disabled\`, вона лишається у фокусі, але нікуди не веде).
- \`disabledReason\`: пояснення під описом, зв'язане з карткою через \`aria-describedby\`.
- \`className\`: лише для розташування картки в сітці.

**Варіанти.** Один вигляд. Обкладинка завжди за пропорцією \`aspect-project\` (16/9), зображення обрізається під неї (\`object-cover\`, зверху).

**Стани**
- default: заливка \`surface\`, рамка \`line\`, кути \`rounded-card\`.
- hover: заливка стає \`hover-fill\`, обкладинка плавно збільшується (105%). Працює лише на пристроях з курсором.
- active (натискання): заливка \`hover-fill\`, картка трохи меншає (99%).
- переходи 200 мс (обкладинка 300 мс); зі «зменшити рух» лишається зміна кольору, без масштабу.
- focus (клавіатура, \`Tab\`): контур 2px кольору \`accent\` з відступом 4px навколо всієї картки, заливка й обкладинка як у hover.
- disabled: назва й опис кольору \`ink-muted\`, пояснення (\`text-caption\`) під описом, курсор \`not-allowed\`, без hover; клік нікуди не веде.

**Токени:** \`surface\`, \`line\`, \`hover-fill\`, \`accent\`, \`ink\`, \`ink-muted\`, \`rounded-card\`, \`aspect-project\`, \`text-lead\`, \`text-body\`, \`text-caption\`, \`font-body\`.

**Контраст** (порахований): у disabled назва й пояснення \`ink-muted\` на \`surface\` 7,12:1; назва \`ink\` на \`surface\` 13,72:1, у hover на \`hover-fill\` 8,88:1; опис \`ink-muted\` на \`surface\` 7,12:1, у hover на \`hover-fill\` 4,61:1 (не нижче 4,5:1); роль, рік і теги \`ink\` на \`surface\` 13,72:1, у hover 8,88:1; контур фокусу \`accent\` на \`canvas\` 14,13:1 (потрібно не менше 3:1). Рамка \`line\` декоративна, текст на ній не лежить.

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
  href="/uk/work/coworking"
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
    authorRole: { control: "text" },
    year: { control: "text" },
    tags: { control: "object" },
    href: { control: "text" },
    image: { control: false },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    title: "Коворкінг",
    description: "Дипломний проєкт курсу UX/UI: від брифу до прототипу",
    image: cover,
    imageAlt: "",
    authorRole: "Прототип у Figma, Wireframes, UI Kit",
    year: "2025",
    tags: ["UX/UI", "UI Kit"],
    href: "#",
    disabled: false,
    disabledReason: "",
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Disabled: Story = {
  args: { disabled: true, disabledReason: "Робота ще не опублікована" },
};
