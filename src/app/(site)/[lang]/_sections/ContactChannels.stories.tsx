import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactChannels } from "./ContactChannels";

const meta = {
  title: "Sections/ContactChannels",
  component: ContactChannels,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Канали зв'язку сторінки «Контакти» (\`id="contact-channels"\`) на фоні \`canvas\`: пошта-посилання (\`mailto:\`, адреса текстом), кнопка копіювання лише з іконкою (підпис у \`aria-label\` і \`title\`), LinkedIn і Behance (нова вкладка).

**Параметри:** \`title\` (назва блоку для читача екрана), \`email\`, \`copyLabel\`, \`copiedLabel\`, \`copyFailedText\`, \`links\` (\`{ label, href }[]\`).

**Варіанти.** Від 901px (1024, 1440) канали в рядок; до 900px (375, 768) одне під одним по центру.

**Стани.** Кнопка \`Button\` \`secondary\`: default, hover (лише курсор), focus (контур 2px \`accent\`, відступ 4px). Після копіювання іконка стає галочкою на 2 секунди, «Скопійовано» читач екрана чує через \`role="status"\`. Якщо буфер недоступний, показується текст \`copyFailedText\` (\`danger\`). Посилання: default, hover \`hover-fill\`, focus.

**Токени:** \`canvas\`, \`ink\`, \`danger\`, \`hover-fill\`, \`font-body\`, \`text-lead\`, \`text-body\`, \`rounded-control\`, \`touch\`, \`page-px\`, \`section\`, \`max-w-page\`. **Контраст:** \`ink\` на \`canvas\` 16,11:1; \`danger\` на \`canvas\` 6,45:1.

\`\`\`tsx
import { ContactChannels } from "@/app/(site)/[lang]/_sections/ContactChannels";

<ContactChannels title="Канали зв'язку" email="hello@example.com" copyLabel="Скопіювати пошту" copiedLabel="Скопійовано" copyFailedText="Не вдалося скопіювати" links={[{ label: "LinkedIn", href: "https://example.com" }]} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    email: { control: "text" },
    copyLabel: { control: "text" },
    copiedLabel: { control: "text" },
    copyFailedText: { control: "text" },
  },
  args: {
    title: "Канали зв'язку",
    email: "hello@example.com",
    copyLabel: "Скопіювати пошту",
    copiedLabel: "Скопійовано",
    copyFailedText: "Не вдалося скопіювати. Виділіть адресу й скопіюйте вручну",
    links: [
      { label: "LinkedIn", href: "https://example.com/linkedin" },
      { label: "Behance", href: "https://example.com/behance" },
    ],
  },
} satisfies Meta<typeof ContactChannels>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
