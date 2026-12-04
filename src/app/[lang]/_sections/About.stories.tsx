import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import photo1 from "@/assets/about-1.webp";
import photo2 from "@/assets/about-2.webp";
import { About } from "./About";

const meta = {
  title: "Sections/About",
  component: About,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Секція «Про мене» на світлому фоні \`accent\`: великий заголовок, далі ліворуч два накладені фото з декором у стилі архітектурного креслення, праворуч невеликий текст (без кнопки).

**Параметри**
- \`title\`: заголовок.
- \`text\`: абзаци тексту про себе (масив рядків).
- \`photos\`, \`photoAlts\`: два фото з теки \`assets\` і їхні описи.

**Варіанти.** Один вигляд; розкладка за шириною: від 901px фото ліворуч (6 з 12 колонок), текст праворуч (5 колонок); до 900px усе в одну колонку. Декор \`BlueprintDecor\` (сітка, дуга, розмірна лінія) намальований \`currentColor\` кольору \`ink-on-accent\`, лише оформлення (\`aria-hidden\`).

**Стани.** Секція не інтерактивна, станів hover і focus немає. Декор містить позначки розмірів (\`+3,00\`, \`1:50\`, \`R 60\`) шрифтом \`font-body\`.

**Токени:** \`accent\`, \`ink-on-accent\`, \`rounded-card\`, \`aspect-cover\`, \`font-display\`, \`font-body\`, \`text-display-sm\`, \`text-display\`, \`text-caption\`, \`page-px\`, \`section\`, \`gutter\`, \`max-w-page\`.

**Контраст** (порахований): \`ink-on-accent\` на \`accent\` 14,1:1.

**Коли використовувати.** Після першого екрана, щоб розказати про себе й показати, що ти вмієш.

**Коли не використовувати.** Для довгої біографії чи резюме: текст короткий, дрібним шрифтом.

**Як брати в код**

\`\`\`tsx
import { About } from "@/app/[lang]/_sections/About";

<About
  title="Про мене"
  text={["Я Єва Мартинюк, студентка архітектурного університету."]}
  photos={[photo1, photo2]}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    text: { control: "object" },
  },
  args: {
    title: "Про мене",
    text: [
      "Я Єва Мартинюк, студентка архітектурного університету в Чернівцях, спеціальність «Архітектура та містобудування». Завершила курс UX/UI і маю 1 рік досвіду в навчальних проєктах.",
      "Архітектура навчила мене мислити маршрутом: де людина починає, куди повертає і як знаходить вихід. Цей підхід я переношу в інтерфейси через чітку композицію, зрозумілу навігацію та увагу до деталей.",
      "Шукаю стажування або Junior UX/UI позицію в студії на межі архітектури та діджитал у країнах Європи. Відкрита й до фрилансу.",
    ],
    photos: [photo1, photo2],
    photoAlts: ["Єва в кріслі з ноутбуком", "Єва за робочим столом з кресленнями"],
  },
} satisfies Meta<typeof About>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
