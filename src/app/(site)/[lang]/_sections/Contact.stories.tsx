import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { getDictionary } from "@/i18n/dictionaries";
import { Contact } from "./Contact";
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
  title: "Sections/Contact",
  component: Contact,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Секція «Contact» (\`id="contact"\`) на світлому фоні \`accent\` (як «Про мене»): ліворуч заголовок з коротким описом і перспективний ескіз будинку внизу (графічний елемент секції: три зміщені об'єми, дві точки сходу, людина для масштабу), праворуч форма в темній картці \`canvas\` (\`rounded-card\`, поля й кнопка лишаються у своїх кольорах) з полями імені, пошти й повідомлення (до 1000 символів) одне під одним і кнопкою внизу. Листа форма поки не надсилає: серверна функція лише перевіряє поля.

**Параметри** (усі обов'язкові)
- \`title\`, \`description\`: заголовок і опис секції.
- \`form\`: усі тексти форми (мітки, підказки, помилки, успіх), у проєкті беруться зі словника \`t.contact\`.
- \`more\`: рядок під формою в темній картці (\`ink-muted\`): \`before\`, \`link\` (посилання \`next/link\` на \`href\`, \`ink\`, підкреслене, hover знімає підкреслення, focus контур 2px \`accent\` з відступом 4px), \`after\`.
- \`action\`: серверна функція форми \`(попередній стан, FormData) => новий стан\`. У сторінці це \`submitContact\` з \`actions.ts\`, у Storybook її імітує функція з тими самими перевірками.

**Стани форми**
- початковий: порожні поля, підказка «Максимум 1000 символів» і лічильник праворуч під полем повідомлення. Поки людина друкує, помилок немає.
- помилки (після натискання кнопки): помилка лише під полем, фокус переходить на перше поле з помилкою; текст має прихований префікс «Помилка:», поле має \`aria-invalid\` і \`aria-describedby\`. Для повідомлення помилка стоїть замість підказки. Введене не стирається (поля керовані).
- надсилання: кнопка вимкнена (\`aria-disabled\`) і показує «Надсилаємо...», повторне натискання нічого не робить.
- збій надсилання: над формою повідомлення про збій (історія «SendFailure»), введене лишається, можна надіслати ще раз.
- успіх: форма зникає, у контейнері \`role="status"\` зʼявляється подяка й кнопка «Написати ще одне повідомлення», яка повертає порожню форму.
- пастка для ботів: приховане поле \`entry_code\` (поза екраном, без Tab, \`aria-hidden\`, \`autocomplete="off"\`). Якщо його заповнено, сервер відповідає як на успіх, але нічого не робить. Перевірити в Storybook не можна (імітація пастку не знає).

**Перевірки** (на сервері, пробіли на краях ігноруються): ім'я порожнє; пошта порожня; пошта не у форматі name@example.com; повідомлення порожнє; повідомлення довше за 1000 символів.

**Розкладка.** Від 901px заголовок з описом ліворуч угорі (5 колонок), креслення будинку ліворуч унизу, форма праворуч (6 колонок, по центру відносно лівої частини); до 900px усе в одну колонку (текст, форма, креслення), кнопка на всю ширину. Заголовок такого ж шрифту й розміру, як на першому екрані (\`font-body\`, \`text-display-sm\`, від 1121px \`text-display\`).

**Токени:** \`accent\`, \`ink-on-accent\`, \`canvas\`, \`ink\`, \`ink-muted\`, \`danger\`, \`rounded-card\`, \`font-body\`, \`text-display-sm\`, \`text-display\`, \`text-heading-sm\`, \`text-lead\`, \`text-body\`, \`rounded-card\`, \`page-px\`, \`section\`, \`max-w-page\`. Поля й кнопка беруться з \`FormField\` і \`Button\`.

**Контраст:** \`ink-on-accent\` на \`accent\` 14,13:1; \`danger\` на \`canvas\` 6,45:1; \`ink-muted\` на \`canvas\` 8,37:1; \`ink\` на \`canvas\` 16,11:1.

**Коли використовувати.** Завершальний блок сторінки із закликом написати.

**Коли не використовувати.** Для форм з іншим набором полів: збери їх із \`FormField\`.

**Як брати в код**

\`\`\`tsx
import { Contact } from "@/app/(site)/[lang]/_sections/Contact";
import { submitContact } from "@/app/(site)/[lang]/actions";

<Contact
  title={t.contact.title}
  description={t.contact.description}
  form={t.contact}
  action={submitContact.bind(null, lang)}
  more={{ ...t.contactMore, href: "/uk/contact" }}
/>
\`\`\`
`,
      },
    },
  },
  args: {
    title: contact.title,
    description: contact.description,
    form: contact,
    action: mockAction,
    more: {
      before: "Інші способи зв'язку — на сторінці ",
      link: "„Контакти“",
      after: "",
      href: "/uk/contact",
    },
  },
} satisfies Meta<typeof Contact>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Збій надсилання (немає ключа, виняток або помилка Resend): над формою повідомлення, введене лишається. */
export const SendFailure: Story = {
  args: {
    action: async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return { status: "failed", errors: {} };
    },
  },
};
