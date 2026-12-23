import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutApproach } from "./AboutApproach";

const meta = {
  title: "Sections/AboutApproach",
  component: AboutApproach,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Блок «Цифровий продукт як будівля» сторінки «Про мене» (\`id="about-approach"\`) на фоні \`canvas\`: заголовок h2, вступний рядок, три пронумеровані етапи (h3) і рядок під ними. Ліній і декору немає.

**Параметри**
- \`title\`, \`intro\`: заголовок і вступ.
- \`stepsLabel\`: підпис списку етапів для читача екрана.
- \`steps\`: масив \`{ title, text }\`; номери 01, 02, 03 додаються автоматично.
- \`note\`: рядок під етапами.

**Варіанти.** Один вигляд; розкладка за шириною: до 900px (375, 768) етапи одна під одною; від 901px (1024, 1440) три колонки по 4 з 12 колонок (304px і 424px). Заголовок \`text-display-sm\`, від 1121px \`text-display\`.

**Стани.** Секція не інтерактивна, станів hover і focus немає.

**Токени:** \`canvas\`, \`ink\`, \`ink-muted\`, \`font-display\`, \`font-body\`, \`text-display-sm\`, \`text-display\`, \`text-lead\`, \`text-subtitle\`, \`text-caption\`, \`page-px\`, \`section\`, \`max-w-page\`.

**Контраст** (порахований): \`ink\` на \`canvas\` 16,11:1, \`ink-muted\` на \`canvas\` 8,37:1.

**Коли використовувати.** Для короткого пояснення підходу в кілька етапів.

**Коли не використовувати.** Для довгих описів кроків: на етап лишається одне речення.

**Як брати в код**

\`\`\`tsx
import { AboutApproach } from "@/app/(site)/[lang]/_sections/AboutApproach";

<AboutApproach title="Цифровий продукт як будівля" intro="Вступ" stepsLabel="Етапи" steps={[{ title: "Вхід", text: "Опис" }]} note="Примітка" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    intro: { control: "text" },
    steps: { control: "object" },
    note: { control: "text" },
  },
  args: {
    title: "Цифровий продукт як будівля",
    intro: "Екран — це простір, а не просто сторінка.",
    stepsLabel: "Етапи шляху",
    steps: [
      { title: "Вхід", text: "Людина одразу розуміє, де вона і куди йти." },
      { title: "Повороти й паузи", text: "Кожен крок має свій масштаб і час на рішення." },
      { title: "Вихід", text: "Шлях завершується зрозумілою дією без тупиків." },
    ],
    note: "Враховую просторовий контекст, фізичну ергономіку та Phygital-сценарії.",
  },
} satisfies Meta<typeof AboutApproach>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
