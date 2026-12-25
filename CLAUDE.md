@AGENTS.md

## Проєкт і стек

Двомовний (`/uk`, `/en`) сайт-портфоліо. Next.js (App Router), TypeScript, Tailwind CSS, Storybook. Єдине джерело значень дизайн-системи: блок `@theme` у `src/app/globals.css`. Якщо цей файл розходиться з `@theme`, правда в `@theme`. Після змін `@theme` перезапускай dev-сервер.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Класи `bg-*`, `text-*`, `border-*` (наприклад `bg-accent`, `text-ink-muted`, `border-line`). Стандартна палітра Tailwind скинута.

| Токен | Hex | Для чого |
|---|---|---|
| `canvas` | `#2C1E15` | фон сторінки |
| `surface` | `#3A2A1F` | картки й поля форм |
| `line` | `#FFEDDE` | декоративні лінії й рамки карток |
| `accent` | `#FFEDDE` | акцент, фон кнопки, focus-контур |
| `ink` | `#FFFFFF` | основний текст |
| `ink-muted` | `#C9B8A8` | приглушений текст, межа поля й кнопки без заливки |
| `ink-on-accent` | `#2C1E15` | текст на `accent` |
| `danger` | `#FF7A8C` | помилка: текст і межа поля |
| `hover-fill` | `#56473D` | заливка при наведенні |
| `overlay` | `#2C1E15`, 96% | випадні панелі (список мов, мобільне меню) |

Контраст усіх пар не нижче 4,5:1 (`ink` на `canvas` 16,11; `ink-muted` на `canvas` 8,37; `danger` на `surface` 5,50).

## Типографіка

Шрифти через `next/font` у `src/app/fonts.ts` (latin, cyrillic): `font-display` (Bona Nova SC), `font-body` (Roboto Serif). Розмір, рядок, трекінг і вага задані парою в `@theme`, тому вагу (`font-bold`) в компонентах не перевизначаємо.

| Клас | px | Вага | Де |
|---|---|---|---|
| `text-display` | 48 | 700 | головний заголовок |
| `text-display-sm` | 32 | 700 | заголовок до 1120px |
| `text-heading` | 32 | 700 | логотип (`font-display`) від 1121px |
| `text-heading-sm` | 22 | 700 | логотип до 1120px |
| `text-lead` | 24 | 500 | текст кнопки `lg`, пункти мобільного меню |
| `text-skill` | 24 | 400 | навички (`font-display`) від 1121px |
| `text-lang` | 24 | 400 | перемикач мови |
| `text-subtitle` | 22 | 400 | підпис (`font-display`) |
| `text-body` | 18 | 500 | мітки меню, кнопка `md`, опис картки |
| `text-caption` | 16 | 400 | навички до 1120px, дрібний текст |

## Відступи, радіуси й пропорції

- **Відступи:** стандартна шкала Tailwind, лише кроки 8, 12, 16, 24, 32 px: `p-2`, `p-3`, `p-4`, `p-6`, `p-8` (так само `gap-*`, `m-*`).
- **Токени розкладки:** `gutter` 60 (бічні відступи на десктопі), `nav-gap` 40 (між пунктами меню від 1121px; від 901 до 1120px 24), `touch` 44 (мінімальна зона натискання: `min-h-touch`), `section` 100 (відступ зверху й знизу в блоках сторінки: `py-section`).
- **Радіуси:** `rounded-control` (кнопки, поля) і `rounded-card` (картки), обидва 9px. Решта кутів прямі.
- **Пропорції:** `aspect-portrait` (688 / 954, портрет hero), `aspect-cover` (4 / 3, фото секцій), `aspect-project` (16 / 9, обкладинка проєкту).
- **Контейнер:** `max-w-page` (1376) лише на сторінках, бічні поля 32.
- **Точки зламу:** `tablet:` від 901px, `desktop:` від 1121px; до 900px мобільна розкладка. Для JS ті самі числа в `src/breakpoints.ts`: змінюй разом з `@theme`.

## Компоненти

У `src/components/` лише чотири компоненти: `Button`, `FormField`, `WorkCard`, `MobileMenu`. Кожен має історію `Components/<Назва>` у `*.stories.tsx`.

- **`Button`**: `variant` `primary` (`bg-accent`, `text-ink-on-accent`) і `secondary` (межа `ink-muted`); `size` `md` і `lg`. Hover: `primary` на `ink-muted`, `secondary` на `hover-fill`. З `href` стає посиланням. Вимкнена через `aria-disabled` і `disabledReason` (`aria-describedby`).
- **`FormField`**: поле з підписом, `bg-surface`, межа `ink-muted`; `multiline` робить його багаторядковим (`textarea`, `rows`, за замовчуванням 4), `autoComplete` і власний `id` (для посилань на поле; без нього `useId`) передаються як звичайні атрибути. Стани: default, hover (межа `ink`), focus, заповнене, `error` (межа `danger`, `aria-invalid`, текст помилки з візуально прихованим префіксом `errorPrefix`, за замовчуванням «Помилка:»), `disabled`. `hint` (підказка під полем, замість неї показується помилка) і `aside` (вміст праворуч під полем, наприклад лічильник символів).
- **`WorkCard`**: клікабельна картка (`next/link`): обкладинка `aspect-project`, назва, роль, рік, теги, опис, `bg-surface` з рамкою `line`, hover `hover-fill`.
- **`MobileMenu`**: бургер і панель `overlay`, видимі до 900px. Патерн disclosure: кнопка «Меню» (48×48) з `aria-expanded` і `aria-controls`, список завжди в коді, закритий має `hidden`; без `role="menu"`. Закривається по Escape, виборі пункту (в обох випадках фокус повертається на бургер), зміні адреси, кліку поза меню, виході фокуса й на ширині >900. Поява панелі 0,2s (`animate-menu-in`), без анімації при `prefers-reduced-motion`.
- **Секції сторінки** (`src/app/(site)/[lang]/_sections/`, історії `Sections/<Назва>`): `Navigation`, `LanguageSwitcher`, `SkillsBar`, `Hero`, `Services`, `Works` (усередині `ProjectTimeline`), `CaseStudy`, `About`, `AboutHero`, `AboutApproach`, `AboutNext` (сторінка `/about`, див. `docs/about.md`), `Contact`, `Footer` (`id="contact"`, форма заявки з серверною функцією `src/app/(site)/[lang]/actions.ts`). Збираються в `src/app/(site)/[lang]/page.tsx` разом з компонентами.
- **Навігація** (`Navigation`): ім'я → головна, пункти в рядок від 901px, до 900px `MobileMenu`. Клієнтський компонент: поточну сторінку визначає через `usePathname`, її посилання отримує `aria-current="page"`, пункт меню ще й заливку `accent` (ім'я-логотип не виділяється). Hover пунктів меню, імені в шапці й посилань футера: підкреслення `accent`, без заливки. Переходи через `Link` (лише якір на поточній сторінці звичайним `<a>`); секції головної це якорі `/uk#services`. Про форму заявки див. розділ «Форма заявки». Декоративний шар `hero-fade` у `globals.css` і креслення за портретом в `Hero`, лише з токенів.
- **Мови:** тексти в `src/i18n/dictionaries.ts`, `src/proxy.ts` переспрямовує `/` за мовою браузера.

Спільне: focus-контур 2px `accent` з відступом 4px (`focus-visible`), hover лише через `hover:` на пристроях з курсором, стани стилізуються в самому компоненті.

## Анімації (GSAP)

- Для анімацій на сайті використовуємо GSAP (`gsap` і `@gsap/react`), інші бібліотеки анімацій не додаємо. Наявні прості CSS-переходи (hover, `animate-menu-in`) лишаються на CSS.
- Імпорт лише з `@/lib/gsap` (там зареєстровані `useGSAP` і `ScrollTrigger`); новий плагін реєструємо там само.
- Код анімацій живе в `src/app/(site)/[lang]/_animations/`; клієнтські обгортки (`"use client"`), секції лишаються серверними.
- **Вхід першого екрана:** `Intro` загортає перший екран кожної сторінки, елементи позначаються `data-intro` (`logo`, `menu`, `card`, `title`, `text`, `button`, `media`, `skills`), порядок задає `ORDER` у `Intro.tsx`, увесь вихід до 1,5 с. Заголовок по словах: `IntroWords`. Нова сторінка теж має бути в `Intro`. Шапка виходить лише при повному завантаженні.
- **Рядок навичок:** `Marquee` у `SkillsBar` (нескінченний рядок, пауза при наведенні, швидкість `SPEED`).
- Пишемо через `useGSAP` зі `scope` (ref), щоб анімації прибиралися при переході між сторінками.
- Рух лише всередині `gsap.matchMedia()` з `(prefers-reduced-motion: no-preference)`: кому рух заважає, бачить усе одразу.
- Вміст не ховаємо в CSS: початковий стан задає `gsap.from`, тож без JavaScript усе видно. Виняток: вхід першого екрана ховає `[data-intro]` у `globals.css` (щоб не блимало), лише коли є JavaScript і рух дозволений; якщо скрипт не стартував за 3 с, CSS показує все.
- Точки зламу для анімацій беремо з `src/breakpoints.ts`.
- Перед написанням анімацій дивись скіли `gsap-*` (`.claude/skills/`).

## Форма заявки

- Секція `Contact` (`id="contact"`) у `src/app/(site)/[lang]/_sections/`. Форму викликає серверна функція `submitContact` у `src/app/(site)/[lang]/actions.ts`; перевірки полів у `_sections/contact-validation.ts`, тексти в `contact` у `src/i18n/dictionaries.ts`.
- Порядок у функції: пастка для ботів (заповнена: відповідь як на успіх, нічого не робимо), перевірка полів, лист.
- Лист надсилається через Resend (`resend.emails.send`, клієнт створюється всередині функції): від «Портфоліо <onboarding@resend.dev>», кому адреса власниці, `replyTo` пошта відвідувача, тема «Заявка з сайту від [ім'я]», тіло простим текстом.
- Будь-який збій (немає ключа, виняток, `error` у відповіді Resend) обробляється однаково: `console.error` на сервері без ключа, форма лишається з введеним, над нею повідомлення про збій; успіх не показується.
- Ключ у змінній `RESEND_API_KEY`: локально в `.env.local`, на Vercel в Environment Variables. У код ключ не записуємо, без префікса `NEXT_PUBLIC_`.
- Файли `.env*` не відкриваємо й не читаємо (`.env*` у `.gitignore`).
- Перед змінами SDK дивись типи в `node_modules/resend` (поле адреси відповіді в поточній версії `replyTo`).

## CMS Keystatic і кейси

- Адмінка: `/keystatic` (англійською). На опублікованому сайті GitHub-режим: збереження стають комітами одразу в `main` репозиторію `AnzhelaMaiboroda/portfolio-system-new-test` (нових гілок в адмінці не створюй), тож перед локальною роботою роби `git pull`. У розробці за замовчуванням локальний режим (зміни записуються у файли проєкту); GitHub-режим вмикає `NEXT_PUBLIC_KEYSTATIC_GITHUB=1` при запуску dev. Змінні `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` Keystatic записує в `.env` при створенні GitHub App; на Vercel вони в Environment Variables.
- Конфіг: `keystatic.config.ts` у корені, колекція `work` («Work»).
- Кейси: `content/work/<slug>.mdoc` (поля у frontmatter, текст кейсу в Markdoc). Slug вписується вручну: лише `a-z`, `0-9` і `-`.
- Картинки кейсів: `public/images/work/<slug>/`, адреси `/images/work/<slug>/…`. Теку зі slug додає Keystatic, тому в конфігу `{slug}` не пишемо.
- Кореневих layout два, в окремих route groups: сайт `src/app/(site)/[lang]/layout.tsx`, адмінка `src/app/(keystatic)/keystatic/layout.tsx` (без шапки, футера й стилів сайту). API адмінки: `src/app/(keystatic)/api/keystatic/`.
- `src/proxy.ts` не додає мову до `/keystatic` і `/api/keystatic`.
- SEO: метадані всіх сторінок будує `pageMetadata` з `src/lib/seo.ts` (там же `siteUrl` для `metadataBase`). Картинка для шерингу кейсу з поля «OG image» (`ogImage`), без неї спільна `public/og-default.jpg` (поки тимчасова).
- Превʼю чернеток: посилання `previewUrl` в адмінці веде на `/api/preview`, той вмикає Next.js Draft Mode лише тому, хто має право писати в репозиторій (cookie `keystatic-gh-access-token`). У превʼю `getCase`/`getCases` читають кейси з `main` через GitHub reader разом із чернетками, картинки віддає `/api/preview/image`; зверху плашка `PreviewBanner` з виходом. Поза превʼю все як раніше. Репозиторій публічний, тож на GitHub чернетки видно всім.
- Модель полів: сторінка з `draft: true` не має показуватися відвідувачам; `order` задає порядок. 
- Сайт читає кейси лише через `src/lib/work.ts`: там відсіюються чернетки, сортування за `order` і справжні розміри картинок з файлу. Текст Markdoc перетворює `src/lib/case-markdoc.ts`, малює `_sections/CaseBody.tsx`.
- Сторінки: `/work` і `/work/[slug]` (`src/app/(site)/[lang]/work/`), «не знайдено» в `[lang]/not-found.tsx`. На головній блок `Works` (`id="cases"`). На сайті кейси називаються «Проєкти» / «Projects».
- Англійська версія кейсу в полі `en` (група «English version» в адмінці), картинки її тексту в `public/images/work-en/<slug>/`. Порожнє англійське поле показується українською.
- Локальний API не має входу й віддав би чернетки, тому в локальному режимі поза розробкою `/keystatic` і `/api/keystatic` віддають 404. На сайті GitHub-режим, і адмінка відкрита: увійти може лише той, хто має доступ до репозиторію.

## Правила

- Кольори, розміри тексту, радіуси й пропорції беремо лише з токенів. Нові кольори не додавати. Якщо потрібного значення немає, не вигадуй: спитай.
- Класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `bg-blue-600`), не використовувати: вони мовчки не працюють.
- Відступи в компонентах лише з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8 у класах). Токени розкладки (`gutter`, `nav-gap`, `section`, `max-w-page`) лише на сторінках, у секціях `_sections` і в утилітах розкладки в `globals.css` (`page-px`, `page-py`, `cta-gap`, `nav-gap-sm`, `nav-gap-lg`); компоненти беруть ці утиліти, а не самі токени.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#fff]`) і hex/rgb у компонентах заборонені.
- Готові компоненти використовувати замість нових. Новий компонент лише якщо готового немає.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled; поле форми ще й помилку. Hover лише для `(hover: hover) and (pointer: fine)`.
- Вимкнена кнопка: `aria-disabled` з поясненням (`disabledReason`), не атрибут `disabled`.
- Текст має контраст не нижче 4,5:1; нові пари перераховувати.
- Градієнтного світіння немає. За портретом лише рідке креслення, не під текстом, навігацією й навичками.
- Картинки інтерфейсу лежать у `src/assets` і імпортуються в код, не з `public`. Виняток: картинки кейсів у `public/images/work/`, їх записує Keystatic.
- Шапка і футер — лише в `src/app/(site)/[lang]/layout.tsx`, сторінки їх не повторюють.
- Після змін у компоненті оновлювати його історію й документацію в Storybook (один компонент це одна історія з Controls і docs). Нові компоненти й картинки Storybook підхоплює після перезапуску.

## Посилання

- План сайту: `docs/plan.md`
- Спільне для всіх сторінок (шапка, футер, меню й якорі): `docs/layout.md`
- Головна сторінка: `docs/homepage.md`
- Сторінка «Про мене» (`/uk/about`, `/en/about`): `docs/about.md`
- Сторінка «Контакти» (`/uk/contact`, `/en/contact`): `docs/contact.md`
- Storybook: `npm run storybook`, http://localhost:6006 (сторінка «Токени» і розділ «Components»)
