import Link from "next/link";
import { IntroWords } from "../_animations/IntroWords";
import { LanguageSwitcher, type LanguageSwitcherProps } from "./LanguageSwitcher";

export interface FooterLink {
  /** Текст посилання. */
  label: string;
  /** Адреса: `mailto:`, `tel:`, зовнішня або якір. */
  href: string;
  /** Зовнішнє посилання: відкривається в новій вкладці. */
  external?: boolean;
}

export interface FooterProps {
  /** Ім'я: великий логотип на всю ширину. */
  name: string;
  /** Куди веде клік по імені. */
  homeHref: string;
  /** Заголовок групи меню. */
  navTitle: string;
  /** Підпис навігації для читача екрана. */
  navLabel: string;
  /** Пункти меню, ті самі що в шапці. */
  links: FooterLink[];
  /** Заголовок групи контактів. */
  contactsTitle: string;
  /** Пошта, телефон, LinkedIn, Behance. */
  contacts: FooterLink[];
  /** Параметри перемикача мови. */
  language: LanguageSwitcherProps;
  /** Рядок з правами внизу по центру: «© рік, ім'я, усі права захищено». */
  copyright: string;
}

const linkClass =
  "-mx-2 inline-flex min-h-touch items-center rounded-control px-2 font-body text-body text-ink decoration-accent decoration-2 underline-offset-8 outline-offset-4 outline-accent transition-colors duration-200 hover:underline focus-visible:outline-2";

function FooterAnchor({ label, href, external }: FooterLink) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {label}
        <span className="sr-only"> (↗)</span>
      </a>
    );
  }
  // Сторінки сайту йдуть через Link. Якорі, mailto: і tel: лишаються звичайним <a>
  // (next/link не прокручує до того самого якоря повторно)
  const Anchor = href.startsWith("/") && !href.includes("#") ? Link : "a";
  return (
    <Anchor href={href} className={linkClass}>
      {label}
    </Anchor>
  );
}

function Group({ title, items }: { title: string; items: FooterLink[] }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center desktop:items-start desktop:text-left">
      <h2 data-reveal="title" className="m-0 font-display text-subtitle text-ink-muted">
        <IntroWords text={title} />
      </h2>
      <ul className="m-0 flex list-none flex-col items-center p-0 desktop:items-start">
        {items.map((item) => (
          <li key={item.href} data-reveal="up">
            <FooterAnchor {...item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Ім'я на всю ширину екрана: SVG-текст, який `textLength` розтягує рівно на ширину контейнера,
 * тож логотип масштабується разом з екраном і не переноситься.
 */
function Logo({ name, href }: { name: string; href: string }) {
  return (
    <a
      href={`${href.split("#")[0]}#top`}
      aria-label={name}
      className="block rounded-control text-ink outline-offset-4 outline-accent transition-colors duration-200 hover:text-ink-muted focus-visible:outline-2"
    >
      <svg viewBox="0 0 1000 150" aria-hidden="true" className="block h-auto w-full">
        {/* Вага 700 як у логотипі шапки: у SVG клас text-heading не підходить, він задав би розмір */}
        <text
          x="500"
          y="118"
          textAnchor="middle"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          fontSize="148"
          fill="currentColor"
          className="font-display font-bold"
        >
          {name}
        </text>
      </svg>
    </a>
  );
}

/**
 * Футер сайту: ім'я великим логотипом на всю ширину, під ним ліворуч меню, праворуч контакти,
 * унизу по центру рядок з правами, праворуч перемикач мови. До 1120px групи йдуть одна під одною по центру, перемикач мови під рядком з правами.
 */
export function Footer({
  name,
  homeHref,
  navTitle,
  navLabel,
  links,
  contactsTitle,
  contacts,
  language,
  copyright,
}: FooterProps) {
  return (
    <footer className="flex flex-col gap-8 bg-canvas py-8 text-ink">
      <div data-reveal="up" className="px-4 tablet:px-8">
        <Logo name={name} href={homeHref} />
      </div>
      <div className="flex flex-col gap-8 page-px">
        <div className="flex flex-col gap-8 desktop:flex-row desktop:justify-between">
          <nav aria-label={navLabel}>
            <Group title={navTitle} items={links} />
          </nav>
          <Group title={contactsTitle} items={contacts} />
        </div>
        <div className="relative flex flex-col items-center gap-4">
          <p className="m-0 text-center font-body text-caption text-ink-muted">{copyright}</p>
          <div className="desktop:absolute desktop:right-0 desktop:top-1/2 desktop:-translate-y-1/2">
            <LanguageSwitcher {...language} dropUp />
          </div>
        </div>
      </div>
    </footer>
  );
}
