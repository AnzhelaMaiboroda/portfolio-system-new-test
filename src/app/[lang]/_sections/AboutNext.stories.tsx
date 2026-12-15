import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutNext } from "./AboutNext";

const meta = {
  title: "Sections/AboutNext",
  component: AboutNext,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Останній блок сторінки «Про мене» (\`id="about-next"\`) на фоні \`canvas\`: запрошення розповісти про проєкт і формат роботи (видимого заголовка немає), кнопка \`primary\` (розмір \`lg\`) до форми заявки на головній і рядок про термін відповіді.

**Параметри**
- \`title\`: назва блоку для читача екрана (\`sr-only\`, на екрані заголовка немає). \`text\`: текст.
- \`ctaLabel\`, \`ctaHref\`: підпис і адреса кнопки. Адреса з мовою (\`/uk#contact\`): голий \`#contact\` на цій сторінці не спрацює, бо форми тут немає.
- \`reply\`: рядок під кнопкою.

**Варіанти.** Один вигляд; розкладка за шириною: до 900px (375, 768) одна колонка, кнопка в свою ширину ліворуч; від 901px (1024) текст 8 з 12 колонок ліворуч, кнопка праворуч; від 1121px (1440) текст 6 колонок. Кнопка \`Button\`.

**Стани.** Кнопка має default, hover (лише для курсора), focus (контур 2px \`accent\`, відступ 4px) і disabled; решта блоку не інтерактивна.

**Токени:** \`canvas\`, \`ink\`, \`ink-muted\`, \`font-body\`, \`text-display-sm\`, \`text-display\`, \`text-caption\`, \`text-lead\`, \`page-px\`, \`section\`, \`max-w-page\`.

**Контраст** (порахований): \`ink\` на \`canvas\` 16,11:1, \`ink-muted\` на \`canvas\` 8,37:1.

**Коли використовувати.** Наприкінці сторінки про людину, щоб привести до заявки.

**Коли не використовувати.** Якщо потрібно кілька дій: блок розрахований на одну кнопку.

**Як брати в код**

\`\`\`tsx
import { AboutNext } from "@/app/[lang]/_sections/AboutNext";

<AboutNext title="Що далі" text="Тепер розкажіть про свій проєкт." ctaLabel="Написати мені" ctaHref="/uk#contact" reply="Відповідаю протягом дня." />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    text: { control: "text" },
    ctaLabel: { control: "text" },
    ctaHref: { control: "text" },
    reply: { control: "text" },
  },
  args: {
    title: "Що далі",
    text: "Я коротко розповіла про себе, тепер розкажіть про себе й свій проєкт: вебсайт, Phygital-сервіс чи e-commerce. Працюю віддалено, гібридно або офлайн.",
    ctaLabel: "Написати мені",
    ctaHref: "/uk#contact",
    reply: "Відповідаю протягом одного робочого дня на пошту.",
  },
} satisfies Meta<typeof AboutNext>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
