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
Секція «Про мене» на світлому фоні \`accent\`: великий заголовок, під ним роботи, які дизайнерка може виконати (три колонки з лініями), далі ліворуч два накладені фото з декором у стилі архітектурного креслення, праворуч невеликий текст (без кнопки).

**Параметри**
- \`title\`: заголовок.
- \`services\`, \`servicesLabel\`: роботи дизайнерки й підпис списку для читача екрана.
- \`text\`: абзаци тексту про себе (масив рядків).
- \`photos\`, \`photoAlts\`: два фото з теки \`assets\` і їхні описи.

**Варіанти.** Один вигляд; розкладка за шириною: від 901px роботи в три колонки, фото ліворуч (6 з 12 колонок), текст праворуч (5 колонок); до 900px усе в одну колонку. Декор \`BlueprintDecor\` (сітка, дуга, розмірна лінія) намальований \`currentColor\` кольору \`ink-on-accent\`, лише оформлення (\`aria-hidden\`).

**Стани.** Секція не інтерактивна, станів hover і focus немає. Декор містить позначки розмірів (\`+3,00\`, \`1:50\`, \`R 60\`) шрифтом \`font-body\`.

**Токени:** \`accent\`, \`ink-on-accent\`, \`rounded-card\`, \`aspect-cover\`, \`font-display\`, \`font-body\`, \`text-display-sm\`, \`text-display\`, \`text-subtitle\`, \`text-caption\`, \`page-px\`, \`page-py\`, \`gutter\`, \`max-w-page\`.

**Контраст** (порахований): \`ink-on-accent\` на \`accent\` 14,1:1.

**Коли використовувати.** Після першого екрана, щоб розказати про себе й показати, що ти вмієш.

**Коли не використовувати.** Для довгої біографії чи резюме: текст короткий, дрібним шрифтом.

**Як брати в код**

\`\`\`tsx
import { About } from "@/app/[lang]/_sections/About";

<About
  title="Про мене"
  services={["Веб-дизайн", "UX-дослідження", "Дизайн-системи"]}
  servicesLabel="Що я можу зробити як дизайнерка"
  text={["Я Єва Мартинюк, архітекторка за освітою."]}  photos={[photo1, photo2]}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    services: { control: "object" },
    servicesLabel: { control: "text" },
    text: { control: "object" },
  },
  args: {
    title: "Про мене",
    servicesLabel: "Що я можу зробити як дизайнерка",
    services: [
      "Веб-дизайн",
      "UX-дослідження",
      "Дизайн-системи",
      "Прототипування",
      "Інтерфейси в Figma",
      "Візуальна подача проєктів",
    ],
    text: [
      "Я Єва Мартинюк, архітекторка за освітою та UX/UI-дизайнерка за новим напрямом. Звикла бачити простір через композицію, ритм і деталі — тепер шукаю ці ж принципи в цифрових інтерфейсах.",
      "Мені цікаво, як архітектурне мислення може формувати досвід взаємодії з продуктом: від першого враження до найменшого елемента. Зараз досліджую цю межу між фізичним і цифровим та хочу розвиватися в студії, де вони перетинаються.",
    ],
    photos: [photo1, photo2],
    photoAlts: ["Єва в кріслі з ноутбуком", "Єва за робочим столом з кресленнями"],
  },
} satisfies Meta<typeof About>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
