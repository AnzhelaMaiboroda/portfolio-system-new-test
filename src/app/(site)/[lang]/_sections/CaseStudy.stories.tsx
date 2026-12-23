import Markdoc from "@markdoc/markdoc";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.png";
import { toRenderable } from "@/lib/case-markdoc";
import { CaseStudy } from "./CaseStudy";

const source = `## Контекст і задача

Люди бронюють місце наосліп за номером столу.

![Приклад картинки](${cover.src} "Підпис під картинкою")

## Рішення

- Інтерактивний план поверху з фільтрами.
- Маршрут від рецепції до столу.
`;

const meta = {
  title: "Sections/CaseStudy",
  component: CaseStudy,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true },
    docs: {
      description: {
        component: `
Сторінка одного кейсу (\`/work/[slug]\`): посилання назад, назва (h1), опис, обкладинка, факти (\`dl\`) і текст.

**Параметри**
- \`title\`, \`summary\`, \`cover\` (\`src\`, справжні \`width\` і \`height\`), \`coverAlt\`.
- \`facts\`: пари «підпис, значення»; \`tags\` і \`tagsLabel\`; \`links\` і \`linksLabel\` (відкриваються в новій вкладці).
- \`body\`: результат \`toRenderable\` з \`src/lib/case-markdoc.ts\`: блоки йдуть у порядку адмінки, картинки з підписом стають \`figure\`.
- \`back\`: посилання на список робіт. \`contentLang\`, \`bodyLang\`: мова назви з фактами й тексту, якщо перекладу немає.

**Варіанти.** До 900px одна колонка (факти, потім текст); від 901px факти 4 з 12 колонок, текст 8. Картинки зберігають свої пропорції: не ширші за колонку й не розтягуються понад власний розмір.

**Стани.** Інтерактивні лише посилання: default, hover (без підкреслення), focus (контур 2px \`accent\`).

**Токени:** \`canvas\`, \`surface\`, \`ink\`, \`ink-muted\`, \`line\`, \`accent\`, \`rounded-card\`, \`rounded-control\`, \`text-display-sm\`, \`text-display\`, \`text-lead\`, \`text-subtitle\`, \`text-body\`, \`text-caption\`, \`page-px\`, \`section\`, \`max-w-page\`.
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    summary: { control: "text" },
    coverAlt: { control: "text" },
    cover: { control: false },
    body: { control: false },
  },
  args: {
    title: "Сервіс бронювання робочих місць у коворкінгу",
    summary: "Дипломний проєкт курсу UX/UI.",
    cover: { src: cover.src, width: cover.width, height: cover.height },
    coverAlt: "",
    facts: [
      { label: "Роль", value: "Прототип у Figma, Wireframes, User Flow" },
      { label: "Рік", value: "2025" },
    ],
    tags: ["UX/UI", "UI Kit"],
    tagsLabel: "Напрями",
    links: [{ label: "Прототип у Figma", url: "https://example.com" }],
    linksLabel: "Посилання",
    body: toRenderable(Markdoc.parse(source), new Map([[cover.src, cover]])),
    back: { label: "Усі роботи", href: "#all" },
  },
} satisfies Meta<typeof CaseStudy>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
