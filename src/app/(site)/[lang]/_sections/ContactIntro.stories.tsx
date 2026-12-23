import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import banner from "@/assets/contact-banner.jpg";
import { ContactIntro } from "./ContactIntro";

const meta = {
  title: "Sections/ContactIntro",
  component: ContactIntro,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Перший блок сторінки «Контакти» (\`id="contact-intro"\`) на фоні \`canvas\`: широке фото, на його нижній край накладається картка \`surface\` (\`rounded-card\`) із заголовком h1 і підзаголовком по центру.

**Параметри:** \`title\` (заголовок), \`subtitle\` (рядок під ним), \`image\` (фото з \`assets\`), \`imageAlt\` (опис фото).

**Варіанти.** Один вигляд; від 901px (1024, 1440) фото у своїх пропорціях, картка 2/3 ширини контенту по центру; до 900px (375, 768) фото \`aspect-cover\`, картка на всю ширину. Заголовок \`font-body\`, \`text-display-sm\`, від 1121px \`text-display\`.

**Стани.** Блок не інтерактивний.

**Токени:** \`canvas\`, \`surface\`, \`rounded-card\`, \`aspect-cover\`, \`ink\`, \`font-body\`, \`text-display-sm\`, \`text-display\`, \`text-lead\`, \`page-px\`, \`section\`, \`max-w-page\`. **Контраст:** \`ink\` на \`surface\` 13,7:1.

**Коли використовувати.** Початок сторінки «Контакти».

\`\`\`tsx
import banner from "@/assets/contact-banner.jpg";
import { ContactIntro } from "@/app/(site)/[lang]/_sections/ContactIntro";

<ContactIntro title="Контакти" subtitle="Розкажіть про проєкт." image={banner} imageAlt="Опис фото" />
\`\`\`
`,
      },
    },
  },
  argTypes: { title: { control: "text" }, subtitle: { control: "text" }, imageAlt: { control: "text" } },
  args: {
    image: banner,
    imageAlt: "Єва за робочим столом у світлій студії",
    title: "Контакти",
    subtitle: "Розкажіть про проєкт або просто напишіть. Відповідаю протягом одного робочого дня",
  },
} satisfies Meta<typeof ContactIntro>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
