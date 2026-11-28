import Link from "next/link";
import {
  LanguageSwitcher,
  type LanguageSwitcherProps,
} from "./LanguageSwitcher";
import { MobileMenu, type MobileMenuLink } from "./MobileMenu";

export interface NavigationProps {
  /** Ім'я в логотипі. */
  name: string;
  /** Куди веде клік по імені. */
  homeHref: string;
  /** Пункти меню. */
  links: MobileMenuLink[];
  /** Підпис навігації для читача екрана. */
  navLabel: string;
  /** Підпис кнопки мобільного меню. */
  menuLabel: string;
  /** Параметри перемикача мови. */
  language: LanguageSwitcherProps;
  /** Адреса поточного розділу: цей пункт підсвічується в мобільному меню. */
  current?: string;
}

/**
 * Шапка сайту: ім'я, пункти меню в рядок (від 901px), перемикач мови і
 * кнопка-бургер з мобільним меню (до 900px). Внизу лінія `line`.
 */
export function Navigation({
  name,
  homeHref,
  links,
  navLabel,
  menuLabel,
  language,
  current,
}: NavigationProps) {
  return (
    <header className="relative z-30 border-b border-line">
      <div className="flex items-center justify-between px-4 py-2 tablet:px-8 tablet:py-4 desktop:px-gutter">
        <Link
          href={homeHref}
          className="-mx-2 rounded-control px-2 font-display text-heading-sm text-ink outline-offset-4 outline-accent transition-colors duration-200 hover:bg-hover-fill focus-visible:outline-2 tablet:text-heading"
        >
          {name}
        </Link>
        <div className="flex items-center gap-2 tablet:gap-nav-gap">
          <nav aria-label={navLabel} className="hidden items-center gap-nav-gap tablet:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="-mx-3 rounded-control px-3 py-2 font-body text-body text-ink outline-offset-4 outline-accent transition-colors duration-200 hover:bg-hover-fill focus-visible:outline-2"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher {...language} />
          <MobileMenu label={menuLabel} links={links} current={current} />
        </div>
      </div>
    </header>
  );
}
