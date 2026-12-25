import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.png";
import { Works } from "./Works";

const item = {
  title: "Сервіс бронювання робочих місць у коворкінгу",
  description: "Дипломний проєкт курсу UX/UI.",
  image: cover,
  imageAlt: "",
  authorRole: "Прототип у Figma, Wireframes, User Flow, UI Kit",
  year: "2025",
  tags: ["UX/UI", "UI Kit"],
};

const meta = {
  title: "Sections/Works",
  component: Works,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true },
    docs: {
      description: {
        component: `
Блок проєктів на фоні \`canvas\`. Три місця: сторінка \`/work\` (\`headingLevel={1}\`) і блок «Проєкти» на головній (\`id="cases"\`, перші три й кнопка «Усі проєкти») у вигляді \`timeline\`; «Інші проєкти» під кейсом сіткою \`grid\`.

**Параметри**
- \`title\`: заголовок; \`headingLevel\`: 1 або 2 (за замовчуванням 2).
- \`layout\`: \`timeline\` (за замовчуванням) або \`grid\` (картки \`WorkCard\`).
- \`items\`: проєкти в потрібному порядку (параметри \`WorkCard\` і \`lang\`, якщо тексти іншою мовою). Сортування й відсів чернеток роблять дані (\`src/lib/work.ts\`), не секція.
- \`emptyText\`: коли карток немає. \`more\`: кнопка \`secondary\` під сіткою. \`id\`: якір.

**Варіанти.** \`timeline\`: від 901px назва, рік, роль і теги по один бік осі, обкладинка (у власних пропорціях, без обрізання) з описом по другий, сторони чергуються; до 900px вісь ліворуч, одна колонка. Графіка креслення (вузли на осі, кутики кадру, розмірна лінія, номер) декоративна. \`grid\`: одна колонка, дві від 901px, три від 1121px.

**Стани.** Проєкт у \`timeline\` є одним посиланням: hover (назва підкреслена, вузол на осі заповнений), focus (контур \`accent\` навколо всього проєкту). Картки й кнопка мають власні стани; порожній список показує \`emptyText\`.

**Токени:** \`canvas\`, \`ink\`, \`ink-muted\`, \`text-display-sm\`, \`text-display\`, \`text-lead\`, \`text-subtitle\`, \`text-caption\`, \`line\`, \`accent\`, \`rounded-card\`, \`gutter\` і \`section\` (відступ між проєктами: до 900px \`gutter\`, від 901px \`section\`), \`page-px\`, \`section\`, \`max-w-page\`.

**Як брати в код**

\`\`\`tsx
<Works title="Проєкти" items={cases.map((item) => toCard("uk", item))} more={{ label: "Усі проєкти", href: "/uk/work" }} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    headingLevel: { control: "inline-radio", options: [1, 2] },
    layout: { control: "inline-radio", options: ["timeline", "grid"] },
    emptyText: { control: "text" },
    items: { control: false },
  },
  args: {
    title: "Проєкти",
    layout: "timeline",
    headingLevel: 2,
    emptyText: "Поки немає опублікованих проєктів.",
    more: { label: "Усі проєкти", href: "#all" },
    items: [
      { ...item, href: "#one" },
      { ...item, href: "#two", title: "Портфоліо архітектурних розробок", year: "2026", tags: ["веб", "User Flow"] },
    ],
  },
} satisfies Meta<typeof Works>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Grid: Story = { args: { layout: "grid", title: "Інші проєкти", more: undefined } };

export const Empty: Story = { args: { items: [], more: undefined } };
