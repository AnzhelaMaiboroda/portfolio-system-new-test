import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import design from "@/assets/service-design.webp";
import spatial from "@/assets/service-spatial.webp";
import { Services } from "./Services";

const meta = {
  title: "Sections/Services",
  component: Services,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Секція «Послуги» (варіант «маршрут») на фоні \`canvas\`: зверху ліворуч будинок у вигляді архітектурного креслення (графічний елемент, SVG кольору \`ink-muted\`), праворуч заголовок і вступне речення; далі пронумеровані рядки (номер, вертикальна лінія, назва з поясненням, картинка), унизу по центру заклик зі стрілкою вниз, намальованою пензлем (стебло звужується догори й злегка вигинається, вістря з двох мазків, колір \`line\`); усе разом є посиланням на форму.

**Параметри** (усі обов'язкові, значень за замовчуванням немає)
- \`title\`, \`intro\`: заголовок і вступне речення.
- \`items\`: послуги (\`title\`, \`description\`, \`image\`); номери ставляться самі.
- \`ctaText\`, \`ctaHref\`: заклик і куди він веде.

**Варіанти й стани.** Один вигляд. Від 901px креслення й заголовок у дві колонки, рядок на 12 колонок (2 номер, 6 текст, 4 картинка); до 900px усе в одну колонку (спершу текст, під ним креслення) без вертикальної лінії. Інтерактивний лише заклик зі стрілкою: hover змінює колір на \`ink-muted\`, focus показує контур \`accent\`; вимкненого стану немає. Креслення й картинки декоративні (\`aria-hidden\`, порожній \`alt\`).

**Токени:** \`canvas\`, \`ink\`, \`ink-muted\`, \`line\`, \`font-display\`, \`font-body\`, \`text-display-sm\`, \`text-display\`, \`text-lead\`, \`text-subtitle\`, \`text-caption\`, \`page-px\`, \`section\`, \`max-w-page\`.

**Контраст:** \`ink\` на \`canvas\` 16,11:1; \`ink-muted\` на \`canvas\` 8,37:1.

**Коли використовувати.** Одразу після першого екрана, щоб показати, чим ти можеш бути корисною.

**Коли не використовувати.** Для списку робіт із переходом на кейс: для цього є \`WorkCard\`.

**Як брати в код**

\`\`\`tsx
import { Services } from "@/app/(site)/[lang]/_sections/Services";

<Services
  title="Послуги"
  intro="Допоможу пройти шлях від дослідження до інтерфейсу."
  items={[{ title: "UX/UI дизайн", description: "Проєктую вебсайти.", image: design }]}
  ctaText="Маєте задачу? Надішліть повідомлення через форму."
  ctaHref="#contact"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    intro: { control: "text" },
    items: { control: "object" },
    ctaText: { control: "text" },
    ctaHref: { control: "text" },
  },
  args: {
    title: "Послуги",
    intro:
      "Допоможу вам пройти шлях від дослідження потреб користувачів до готового інтерфейсу.",
    items: [
      {
        title: "UX/UI дизайн",
        description:
          "Проєктую вебсайти та цифрові продукти для онлайн-магазинів і сервісів. Вибудовую послідовну навігацію та зрозумілу візуальну ієрархію.",
        image: design,
      },
      {
        title: "Phygital & Spatial UI",
        description:
          "Створюю концепції, що поєднують цифровий інтерфейс із фізичним простором. Це бронювання місць, інтерактивна навігація та віртуальні тури.",
        image: spatial,
      },
    ],
    ctaText: "Маєте задачу? Надішліть повідомлення через форму.",
    ctaHref: "#contact",
  },
} satisfies Meta<typeof Services>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
