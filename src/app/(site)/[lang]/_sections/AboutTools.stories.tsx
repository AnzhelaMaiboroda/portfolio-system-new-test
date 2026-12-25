import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutTools } from "./AboutTools";

const meta = {
  title: "Sections/AboutTools",
  component: AboutTools,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Блок «Інструменти» сторінки «Про мене» (\`id="about-tools"\`) на фоні \`canvas\`: заголовок h2 і список інструментів (назва h3 та короткий рядок).

**Параметри**
- \`title\`: заголовок.
- \`items\`: масив \`{ name, text }\`.

**Варіанти.** Один вигляд; до 900px одна колонка, від 901px три, від 1121px п'ять.

**Стани.** Секція не інтерактивна, станів hover і focus немає.

**Токени:** \`canvas\`, \`ink\`, \`ink-muted\`, \`font-display\`, \`font-body\`, \`text-display-sm\`, \`text-display\`, \`text-subtitle\`, \`text-caption\`, \`page-px\`, \`section\`, \`max-w-page\`.

**Контраст:** \`ink\` на \`canvas\` 16,11:1, \`ink-muted\` на \`canvas\` 8,37:1.

**Коли використовувати.** Для короткого переліку з чотирьох-п'яти інструментів.

**Коли не використовувати.** Для довгих списків навичок: для них є \`SkillsBar\`.

**Як брати в код**

\`\`\`tsx
import { AboutTools } from "@/app/(site)/[lang]/_sections/AboutTools";

<AboutTools title="Інструменти" items={[{ name: "Figma", text: "Прототипи" }]} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    items: { control: "object" },
  },
  args: {
    title: "Інструменти",
    items: [
      { name: "Figma", text: "UI Kit, дизайн-системи, Auto Layout та інтерактивні прототипи." },
      { name: "FigJam", text: "Спільна дошка поруч із макетами у Figma." },
      { name: "Miro", text: "Ще одна дошка, з якою я працюю." },
      { name: "ArchiCAD", text: "Просторові плани та 3D-моделювання." },
      { name: "AutoCAD", text: "Креслення з суворими геометричними сітками й осями." },
    ],
  },
} satisfies Meta<typeof AboutTools>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
