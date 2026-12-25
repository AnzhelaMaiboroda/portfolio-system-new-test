import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SkillsBar } from "./SkillsBar";

const meta = {
  title: "Sections/SkillsBar",
  component: SkillsBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Рядок навичок унизу першого екрана: кілька коротких слів, які розказують, що ти вмієш. Зверху лінія \`line\`.

**Параметри**
- \`skills\`: список навичок (рядки).
- \`label\`: підпис списку для читача екрана, наприклад «Навички».

**Варіанти.** Один вигляд: один рядок, що безперервно рухається справа наліво без шва (GSAP, \`_animations/Marquee\`), краї згасають. Проміжок між навичками 64 від 901px і 32 до 900px; фон від 901px \`overlay\`, до 900px прозорий.

**Стани.** Наведення курсора плавно зупиняє рядок, відведення запускає знову (на дотикових екранах паузи немає). Текст не виділяється. Зі «зменшити рух» руху й згасання немає, навички переносяться на кілька рядків. Фокуса немає: у блоці нема інтерактивних елементів. Текст \`font-display\`: \`text-skill\` (від 1121px) або \`text-caption\` (до 1120px).

**Токени:** \`ink\`, \`line\`, \`overlay\`, \`font-display\`, \`text-skill\`, \`text-caption\`, \`page-px\`, \`tablet:\` і \`desktop:\`.

**Контраст** (порахований): \`ink\` на \`canvas\` 16,11:1; на \`overlay\` не менше 14:1.

**Коли використовувати.** Унизу першого екрана, коли навички це кілька коротких слів чи фраз.

**Коли не використовувати.** Для довгих описів і для навичок з рівнями чи оцінками: це лише короткий перелік.

**Як брати в код**

\`\`\`tsx
import { SkillsBar } from "@/app/(site)/[lang]/_sections/SkillsBar";

<SkillsBar
  label="Навички"
  skills={["Figma", "Web Design", "UX Research", "User Flow", "Design Systems", "Interaction Design"]}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    skills: { control: "object" },
    label: { control: "text" },
  },
  args: {
    label: "Навички",
    skills: ["Figma", "Web Design", "UX Research", "User Flow", "Design Systems", "Interaction Design"],
  },
} satisfies Meta<typeof SkillsBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
