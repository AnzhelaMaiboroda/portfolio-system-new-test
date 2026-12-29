import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent, within } from "storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Sections/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // usePathname працює в історіях лише з App Router
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
    docs: {
      description: {
        component: `
Шапка сайту: ім'я, пункти меню, перемикач мови. На екранах від 901px пункти йдуть у рядок, до 900px замість них кнопка-бургер з мобільним меню (дивись через **Viewport** у тулбарі Storybook). Знизу лінія \`line\`.

**Параметри**
- \`name\`: ім'я в логотипі, \`homeHref\`: куди веде клік по імені.
- \`links\`: пункти меню (\`label\`, \`href\`). Сторінки (\`/about\`) ідуть через \`next/link\`; для секцій головної роби якорі з \`/\` (\`/#services\`).
- \`navLabel\`, \`menuLabel\`: підписи навігації й бургера для читача екрана.
- \`language\`: параметри перемикача мови (дивись \`LanguageSwitcher\`).

**Активний пункт.** Компонент сам читає адресу через \`usePathname\`: посилання поточної сторінки отримує \`aria-current="page"\`, пункт меню ще й заливку \`accent\` і текст \`ink-on-accent\`. Ім'я на головній має лише \`aria-current\`: логотип не виділяється. Якорі активними не бувають. В історіях адресу задає \`parameters.nextjs.navigation.pathname\`.

**Варіанти.** Один вигляд; розкладка змінюється за шириною екрана: до 900px бургер, від 901px рядок пунктів, від 1121px бічний відступ \`gutter\` (утиліта \`page-px\`). До 900px власного бічного відступу ряд не має: ім'я стоїть на одному краї з вмістом сторінки.

**Стани**
- активний пункт: заливка \`accent\`, текст \`ink-on-accent\`, без hover.
- мобільне меню: закрите й відкрите (історії \`MenuClosed\`, \`MenuOpen\`); закривається також при зміні адреси.
- ім'я: \`font-display\`, \`text-heading-sm\`, від 1121px \`text-heading\`; hover: підкреслення 2px кольору \`accent\`.
- пункти: \`text-body\`, \`ink\`; hover: підкреслення 2px кольору \`accent\` без заливки (лише на пристроях з курсором).
- focus (клавіатура): контур 2px кольору \`accent\` з відступом 4px.
- стани перемикача мови й мобільного меню описані в їхніх компонентах.

**Токени:** \`ink\`, \`ink-on-accent\`, \`accent\`, \`line\`, \`rounded-control\`, \`font-display\`, \`font-body\`, \`text-heading\`, \`text-heading-sm\`, \`text-body\`, \`nav-gap-sm\`, \`nav-gap-lg\`, \`page-px\`, \`tablet:\` і \`desktop:\`.

**Контраст** (порахований): \`ink\` на \`canvas\` 16,11:1; контур фокусу \`accent\` на \`canvas\` 14,13:1; \`ink-on-accent\` на \`accent\` 14,13:1. Фон шапки прозорий: вона лежить на \`canvas\` або поверх першого екрана того самого кольору.

**Коли використовувати.** Угорі кожної сторінки сайту, один раз.

**Коли не використовувати.** Для допоміжних меню всередині сторінки. Пунктів у шапці не більше п'яти, інакше вони не вміщаються в рядок.

**Як брати в код**

\`\`\`tsx
import { Navigation } from "@/app/(site)/[lang]/_sections/Navigation";

<Navigation
  name="Єва Мартинюк"
  homeHref="/uk"
  links={[{ label: "Про мене", href: "/uk/about" }]}
  navLabel="Головна навігація"
  menuLabel="Меню"
  language={{
    label: "Мова",
    current: "uk",
    options: [
      { code: "uk", label: "UA", href: "/uk" },
      { code: "en", label: "EN", href: "/en" },
    ],
  }}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    name: { control: "text" },
    homeHref: { control: "text" },
    navLabel: { control: "text" },
    menuLabel: { control: "text" },
    links: { control: false },
    language: { control: false },
  },
  args: {
    name: "Єва Мартинюк",
    homeHref: "/",
    navLabel: "Головна навігація",
    menuLabel: "Меню",
    links: [
      { label: "Послуги", href: "/#services" },
      { label: "Проєкти", href: "/work" },
      { label: "Про мене", href: "/about" },
      { label: "Контакти", href: "/contact" },
    ],
    language: {
      label: "Мова",
      current: "uk",
      options: [
        { code: "uk", label: "UA", href: "#uk" },
        { code: "en", label: "EN", href: "#en" },
      ],
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const at = (pathname: string) => ({ nextjs: { navigation: { pathname } } });
/** Ширина телефона: тут видно кнопку меню. */
const mobile = { viewport: { value: "mobile1" } };

export const ActiveHome: Story = { parameters: at("/") };

export const ActiveAbout: Story = { parameters: at("/about") };

export const ActiveContact: Story = { parameters: at("/contact") };

export const MenuClosed: Story = { parameters: at("/about"), globals: mobile };

export const MenuOpen: Story = {
  parameters: at("/about"),
  globals: mobile,
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: args.menuLabel }));
  },
};
