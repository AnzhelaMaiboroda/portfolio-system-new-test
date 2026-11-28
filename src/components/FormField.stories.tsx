import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField, type FormFieldProps } from "./FormField";

// Аргументи історії: значення поля, помилка (перемикач) і її текст, disabled.
type PlaygroundArgs = Omit<FormFieldProps, "error"> & {
  hasError: boolean;
  errorText: string;
};

const meta: Meta<PlaygroundArgs> = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Текстове поле з підписом для форм: контакти, надсилання повідомлення.

**Параметри**
- \`label\`: підпис, обов'язковий. Стоїть над полем.
- \`error\`: текст помилки. Якщо заданий, поле в стані помилки.
- \`disabled\`: вимкнене поле, за замовчуванням \`false\`.
- \`defaultValue\`, \`placeholder\`, \`name\`, \`type\` (за замовчуванням \`text\`), \`id\`, \`aria-describedby\` та інші звичайні атрибути поля. \`id\` потрібен не завжди: без нього він створюється сам.

**Варіанти.** Один вигляд: текстове поле на всю ширину контейнера.

**Стани**
- default: поле із заливкою \`surface\`, межа \`ink-muted\`, підказка (placeholder) кольору \`ink-muted\`.
- hover: межа стає \`ink\`. Працює лише на пристроях з курсором.
- focus (клавіатура й клік): контур 2px кольору \`accent\` з відступом 4px.
- заповнене: введений текст кольору \`ink\` (підказка зникає). У Storybook перемикається через Controls, поле \`defaultValue\`.
- помилка: межа \`danger\`, під полем іконка й текст помилки кольору \`danger\`; поле має \`aria-invalid\`, помилка зв'язана з ним через \`aria-describedby\`. Hover межу помилки не змінює.
- disabled: межа \`surface\`, підпис і текст \`ink-muted\`, курсор «заборонено», поле не фокусується і не змінюється.

**Токени:** \`surface\`, \`ink\`, \`ink-muted\`, \`danger\`, \`accent\`, \`rounded-control\`, \`text-body\`, \`font-body\`, \`touch\`.

**Контраст** (порахований): межа \`ink-muted\` на \`canvas\` 8,37:1 і на \`surface\` 7,12:1 (потрібно не менше 3:1); текст \`ink\` на \`surface\` 13,72:1; підказка \`ink-muted\` на \`surface\` 7,12:1; підпис \`ink\` на \`canvas\` 16,11:1; межа \`danger\` на \`surface\` 5,50:1 і текст \`danger\` на \`canvas\` 6,45:1; контур фокусу \`accent\` на \`canvas\` 14,13:1; межа в hover \`ink\` на \`surface\` 13,72:1.

**Коли використовувати.** Коли користувач вводить короткий текст в один рядок: ім'я, пошта, тема повідомлення. Підпис пиши завжди: підказка (placeholder) його не замінює.

**Коли не використовувати.** Для довгого тексту (потрібне багаторядкове поле, його в системі ще немає) і для вибору з готових варіантів. Не показуй помилку, поки користувач не спробував надіслати форму або не залишив поле.

**Як брати в код**

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Ваше ім'я" name="name" placeholder="Єва" />

<FormField
  label="Пошта"
  name="email"
  type="email"
  defaultValue="eva@"
  error="Вкажіть повну адресу пошти"
/>

<FormField label="Тема" name="subject" disabled />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    defaultValue: { control: "text" },
    hasError: { control: "boolean" },
    errorText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Ваше ім'я",
    placeholder: "Єва Мартинюк",
    defaultValue: "",
    hasError: false,
    errorText: "Вкажіть ім'я, щоб ми могли відповісти",
    disabled: false,
  },
  // key перемальовує поле, коли змінюється defaultValue у Controls
  render: ({ hasError, errorText, ...args }) => (
    <FormField
      key={String(args.defaultValue)}
      {...args}
      error={hasError ? errorText : undefined}
    />
  ),
};

export default meta;
type Story = StoryObj<PlaygroundArgs>;

export const Playground: Story = {};
