"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LanguageSwitcher,
  type LanguageSwitcherProps,
} from "./LanguageSwitcher";
import { MobileMenu, type MobileMenuLink } from "@/components/MobileMenu";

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
}

/**
 * Шапка сайту: ім'я, пункти меню в рядок (від 901px), перемикач мови і
 * кнопка-бургер з мобільним меню (до 900px). Внизу лінія `line`.
 * Поточну сторінку визначає сама (`usePathname`): її посилання отримує
 * `aria-current="page"`, пункт меню ще й заливку `accent` (ім'я-логотип не виділяється). Якорі (`/#services`) активними не бувають.
 */
export function Navigation({
  name,
  homeHref,
  links,
  navLabel,
  menuLabel,
  language,
}: NavigationProps) {
  const pathname = usePathname();
  const atHome = pathname === homeHref;

  return (
    <header className="relative z-30 border-b border-line">
      <div className="flex items-center justify-between py-2 tablet:page-px tablet:py-4">
        <Link
          data-intro="logo"
          href={homeHref}
          aria-current={atHome ? "page" : undefined}
          // Посилання на ту саму сторінку не прокручує її: повертаємо нагору самі
          onClick={() => {
            if (atHome) window.scrollTo(0, 0);
          }}
          className="-mx-2 rounded-control px-2 py-2 font-display text-heading-sm text-ink decoration-accent decoration-2 underline-offset-8 outline-offset-4 outline-accent transition-colors duration-200 hover:underline focus-visible:outline-2 tablet:py-0 desktop:text-heading"
        >
          {name}
        </Link>
        <div data-intro="menu" className="flex items-center nav-gap-sm">
          <nav aria-label={navLabel} className="hidden items-center nav-gap-lg tablet:flex">
            {links.map((link) => {
              // Якір на цій самій сторінці іде звичайним <a>: next/link не прокручує до нього повторно
              const Anchor = link.href.startsWith(`${pathname}#`) ? "a" : Link;
              const active = link.href === pathname;
              return (
                <Anchor
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    "-mx-3 inline-flex min-h-touch items-center rounded-control px-3 py-2 font-body text-body whitespace-nowrap outline-offset-4 outline-accent transition-colors duration-200 focus-visible:outline-2 " +
                    (active ? "bg-accent text-ink-on-accent" : "text-ink decoration-accent decoration-2 underline-offset-8 hover:underline")
                  }
                >
                  {link.label}
                </Anchor>
              );
            })}
          </nav>
          <LanguageSwitcher {...language} />
          <MobileMenu label={menuLabel} links={links} current={pathname} />
        </div>
      </div>
    </header>
  );
}
