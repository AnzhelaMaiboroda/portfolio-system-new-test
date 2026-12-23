import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { getDictionary } from "@/i18n/dictionaries";
import { ContactFormBlock } from "./ContactFormBlock";
import { validateContact, type ContactFormState } from "./contact-validation";

const { contact } = getDictionary("uk");

/** Імітація серверної функції: ті самі перевірки, що й у `actions.ts`, листа немає. */
async function mockAction(_previous: ContactFormState, formData: FormData): Promise<ContactFormState> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  const value = (key: string) => String(formData.get(key) ?? "");
  const errors = validateContact(
    { name: value("name"), email: value("email"), message: value("message") },
    contact.errors,
  );
  return Object.keys(errors).length > 0
    ? { status: "error", errors }
    : { status: "success", errors: {} };
}

const meta = {
  title: "Sections/ContactFormBlock",
  component: ContactFormBlock,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Форма заявки на сторінці «Контакти» (\`id="contact-form"\`) на фоні \`canvas\`: та сама \`ContactForm\`, що в секції \`Contact\` на головній, без змін (стани, перевірки, пастка для ботів, надсилання описані в історії \`Sections/Contact\`).

**Параметри:** \`title\` («Або напишіть тут»), \`form\` (тексти \`t.contact\`), \`action\` (серверна функція \`submitContact\`).

**Варіанти.** Від 901px (1024, 1440) заголовок ліворуч (5 з 12 колонок), форма праворуч (6 колонок); до 900px (375, 768) одна колонка.

**Токени:** \`canvas\`, \`ink\`, \`font-body\`, \`text-display-sm\`, \`text-display\`, \`page-px\`, \`section\`, \`max-w-page\`. **Контраст:** \`ink\` на \`canvas\` 16,11:1.

\`\`\`tsx
<ContactFormBlock title={t.contactPage.formTitle} form={t.contact} action={submitContact.bind(null, lang)} />
\`\`\`
`,
      },
    },
  },
  argTypes: { title: { control: "text" } },
  args: { title: "Або напишіть тут", form: contact, action: mockAction },
} satisfies Meta<typeof ContactFormBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
