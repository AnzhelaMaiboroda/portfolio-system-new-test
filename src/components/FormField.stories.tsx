import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField, type FormFieldInputProps } from "./FormField";

// Аргументи історії: значення поля, помилка (перемикач) і її текст, disabled.
type PlaygroundArgs = Omit<FormFieldInputProps, "error" | "multiline"> & {
  multiline: boolean;
  hasError: boolean;
  errorText: string;
};

const meta: Meta<PlaygroundArgs> = {
  title: "Components/FormField",
  // FormField приймає об'єднання пропсів, а Controls працює з плоскими аргументами
  component: FormField as unknown as ComponentType<PlaygroundArgs>,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Поле з підписом для форм: контакти, надсилання повідомлення. Однорядкове або багаторядкове (\`multiline\`).

**Параметри**
- \`label\`: підпис, обов'язковий. Стоїть над полем.
- \`error\`: текст помилки. Якщо заданий, поле в стані помилки.
- \`disabled\`: вимкнене поле, за замовчуванням \`false\`.
- \`multiline\`: багаторядкове поле (\`textarea\`), за замовчуванням \`false\`. Висота задається \`rows\` (за замовчуванням 4), розмір можна змінювати по вертикалі. \`type\` у цьому режимі не діє.
- \`errorPrefix\`: візуально прихований префікс перед текстом помилки, його озвучує скрінрідер. За замовчуванням «Помилка:», для англійської передай «Error:».
- \`hint\`: підказка під полем (наприклад ліміт символів). Поки є помилка, замість неї показується текст помилки.
- \`aside\`: вміст у правому кутку під полем на одному рядку з підказкою або помилкою, наприклад лічильник символів.
- \`autoComplete\` (наприклад \`name\`, \`email\`): підказка браузеру для автозаповнення.
- \`id\`: власний id, щоб посилатися на поле зі зведення помилок (\`href="#id"\`). Без нього створюється сам. Помилка отримує id \`<id>-error\`.
- \`defaultValue\`, \`placeholder\`, \`name\`, \`type\` (за замовчуванням \`text\`), \`aria-describedby\` та інші звичайні атрибути поля.

**Варіанти.** Один вигляд: текстове поле на всю ширину контейнера.

**Стани**
- default: поле із заливкою \`surface\`, межа \`ink-muted\`, підказка (placeholder) кольору \`ink-muted\`.
- hover: межа стає \`ink\`. Працює лише на пристроях з курсором.
- focus (клавіатура й клік): контур 2px кольору \`accent\` з відступом 4px і межа \`accent\` (при помилці межа лишається \`danger\`).
- натискання: коротка заливка \`hover-fill\` (\`ink\` на ній 8,88:1, підказка \`ink-muted\` 4,61:1). Переходи 200 мс (зі «зменшити рух» теж: це лише кольори).
- заповнене: введений текст кольору \`ink\` (підказка зникає). У Storybook перемикається через Controls, поле \`defaultValue\`.
- помилка: межа \`danger\`, під полем іконка й текст помилки кольору \`danger\` (перед текстом прихований префікс «Помилка:»); поле має \`aria-invalid\`, помилка зв'язана з ним через \`aria-describedby\`. Hover межу помилки не змінює.
- disabled: межа \`surface\`, підпис і текст \`ink-muted\`, курсор «заборонено», поле не фокусується і не змінюється.

**Токени:** \`surface\`, \`ink\`, \`ink-muted\`, \`danger\`, \`accent\`, \`rounded-control\`, \`text-body\`, \`font-body\`, \`touch\`.

**Контраст** (порахований): межа \`ink-muted\` на \`canvas\` 8,37:1 і на \`surface\` 7,12:1 (потрібно не менше 3:1); текст \`ink\` на \`surface\` 13,72:1; підказка \`ink-muted\` на \`surface\` 7,12:1; підпис \`ink\` на \`canvas\` 16,11:1; межа \`danger\` на \`surface\` 5,50:1 і текст \`danger\` на \`canvas\` 6,45:1; контур фокусу \`accent\` на \`canvas\` 14,13:1; межа в hover \`ink\` на \`surface\` 13,72:1.

**Коли використовувати.** Короткий текст в один рядок: ім'я, пошта, тема. Для довгого тексту (повідомлення) став \`multiline\`. Підпис пиши завжди: підказка (placeholder) його не замінює.

**Коли не використовувати.** Для вибору з готових варіантів. Не показуй помилку, поки користувач не спробував надіслати форму або не залишив поле.

**Як брати в код**

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Ваше ім'я" name="name" autoComplete="name" placeholder="Єва" />

<FormField
  label="Пошта"
  name="email"
  type="email"
  defaultValue="eva@"
  error="Вкажіть повну адресу пошти"
/>

<FormField label="Тема" name="subject" disabled />

<FormField
  id="message"
  label="Повідомлення"
  name="message"
  multiline
  rows={5}
  autoComplete="off"
  error="Напишіть хоча б одне речення"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    defaultValue: { control: "text" },
    multiline: { control: "boolean" },
    hasError: { control: "boolean" },
    errorText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Ваше ім'я",
    placeholder: "Єва Мартинюк",
    defaultValue: "",
    multiline: false,
    hasError: false,
    errorText: "Вкажіть ім'я, щоб ми могли відповісти",
    disabled: false,
  },
  // key перемальовує поле, коли змінюється defaultValue у Controls
  render: ({ hasError, errorText, multiline, ...args }: PlaygroundArgs) => {
    const error = hasError ? errorText : undefined;
    const key = `${multiline}-${String(args.defaultValue)}`;
    return multiline ? (
      <FormField
        key={key}
        label={args.label}
        name={args.name}
        placeholder={args.placeholder}
        defaultValue={args.defaultValue as string}
        disabled={args.disabled}
        error={error}
        multiline
      />
    ) : (
      <FormField key={key} {...args} error={error} />
    );
  },
};

export default meta;
type Story = StoryObj<PlaygroundArgs>;

export const Playground: Story = {};
