import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactBlueprint } from "./ContactBlueprint";

const meta = {
  title: "Sections/ContactBlueprint",
  component: ContactBlueprint,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Завершальний блок сторінки «Контакти» (\`id="contact-blueprint"\`) на фоні \`canvas\`: ізометричне креслення на всю ширину сторінки. Ліворуч будівля (нижній і верхній об'єми, заскленi стрічки з імпостами, штрихування тіней, план на землі, розмірні лінії), праворуч екрани інтерфейсу в тій самій ізометрії (сторінка з героєм і картками, дашборд зі стовпчиками, форма, графік, малий екран), поєднані з будівлею пунктирними лініями зв'язку. Так поєднуються дві професії: архітектура й UI/UX. Лінії кольору \`accent\`, екрани напівпрозорі. Лише оформлення.

**Параметри:** \`label\` (необов'язково): підпис для читача екрана. Без нього креслення приховане (\`aria-hidden\`).

**Варіанти.** Від 901px (1024, 1440) креслення у своїх пропорціях на всю ширину; до 900px (375, 768) обрізається по центру до \`aspect-cover\` (\`preserveAspectRatio="slice"\`).

**Стани.** Не інтерактивний.

**Токени:** \`canvas\`, \`accent\`, \`aspect-cover\`, \`font-body\`, \`section\`. Кольори лише через \`currentColor\` і \`fill-canvas\`.

**Контраст:** \`accent\` на \`canvas\` 14,13:1 (лінії декоративні, тексту немає крім позначок розмірів).

**Коли використовувати.** Завершальний акцент сторінки.

\`\`\`tsx
import { ContactBlueprint } from "@/app/(site)/[lang]/_sections/ContactBlueprint";

<ContactBlueprint />
\`\`\`
`,
      },
    },
  },
  argTypes: { label: { control: "text" } },
} satisfies Meta<typeof ContactBlueprint>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
