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
Секція «Про мене» на світлому фоні \`accent\`: великий заголовок, далі ліворуч два накладені фото з декором у стилі архітектурного креслення, праворуч невеликий текст (кнопки немає, лише текстове посилання на сторінку «Про мене»).

**Параметри**
- \`title\`: заголовок.
- \`text\`: абзаци тексту про себе (масив рядків). На головній один короткий абзац з двох речень.
- \`link\`: необов'язкове посилання \`{ label, href }\` на сторінку «Про мене» під текстом. Текстове, колір \`ink-on-accent\`, підкреслене; hover знімає підкреслення; focus контур 2px \`ink-on-accent\` з відступом 4px.
- \`photos\`, \`photoAlts\`: два фото з теки \`assets\` і їхні описи.

**Варіанти.** Один вигляд; розкладка за шириною: від 901px фото ліворуч (6 з 12 колонок), текст праворуч (5 колонок); до 900px усе в одну колонку. Декор \`BlueprintDecor\` (сітка, дуга, розмірна лінія) намальований \`currentColor\` кольору \`ink-on-accent\`, лише оформлення (\`aria-hidden\`).

**Стани.** Посилання має default, hover (лише для курсора) і focus; решта секції не інтерактивна. Декор містить позначки розмірів (\`+3,00\`, \`1:50\`, \`R 60\`) шрифтом \`font-body\`.

**Токени:** \`accent\`, \`ink-on-accent\`, \`rounded-card\`, \`aspect-cover\`, \`font-display\`, \`font-body\`, \`text-display-sm\`, \`text-display\`, \`text-caption\`, \`page-px\`, \`section\`, \`gutter\`, \`max-w-page\`.

**Контраст** (порахований): \`ink-on-accent\` на \`accent\` 14,1:1.

**Коли використовувати.** Після першого екрана, щоб розказати про себе й показати, що ти вмієш.

**Коли не використовувати.** Для довгої біографії чи резюме: текст короткий, дрібним шрифтом.

**Як брати в код**

\`\`\`tsx
import { About } from "@/app/(site)/[lang]/_sections/About";

<About
  title="Про мене"
  text={["Я Єва, студентка архітектури."]}
  photos={[photo1, photo2]}
  link={{ label: "Більше про мене", href: "/uk/about" }}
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
      "Я Єва, студентка архітектури. Проєктую інтерфейси як маршрути: щоб кожен крок був зрозумілим, а шлях легким. Відкрита до стажування, Junior-позиції та фрилансу.",
    ],
    link: { label: "Більше про мене", href: "/uk/about" },
    photos: [photo1, photo2],
    photoAlts: ["Єва в кріслі з ноутбуком", "Єва за робочим столом з кресленнями"],
  },
} satisfies Meta<typeof About>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
