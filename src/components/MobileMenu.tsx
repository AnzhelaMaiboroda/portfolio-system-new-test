import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { TABLET_MIN } from "@/breakpoints";

export interface MobileMenuLink {
  label: string;
  href: string;
}

export interface MobileMenuProps {
  /** Підпис кнопки для читача екрана, наприклад «Меню». */
  label: string;
  /** Пункти меню. */
  links: MobileMenuLink[];
  /** Адреса поточної сторінки: цей пункт підсвічується. Коли вона змінюється, меню закривається. */
  current?: string;
  /**
   * Вимкнене меню. Робиться через `aria-disabled`, а не атрибут `disabled`:
   * бургер лишається у фокусі, а читач екрана може прочитати пояснення.
   * Клік і Enter нічого не відкривають.
   */
  disabled?: boolean;
  /** Пояснення для читача екрана, зв'язане з кнопкою через `aria-describedby`. */
  disabledReason?: string;
}

/**
 * Мобільне меню: кнопка-бургер і панель з пунктами. Видиме лише до 900px.
 * Панель позиціонується відносно найближчого предка з `relative` (шапки навігації).
 * Патерн disclosure: список пунктів завжди є в коді, закритий схований атрибутом `hidden`.
 * Закривається по Escape, кліку поза меню, виборі пункту, зміні адреси й на ширині від 901px.
 * Клієнтський лише через `Navigation`, який його імпортує.
 */
export function MobileMenu({
  label,
  links,
  current,
  disabled = false,
  disabledReason,
}: MobileMenuProps) {
  const [openState, setOpen] = useState(false);
  const open = openState && !disabled;
  // Адреса змінилася (зокрема кнопками «назад» і «вперед»): закриваємо меню
  const [lastCurrent, setLastCurrent] = useState(current);
  if (current !== lastCurrent) {
    setLastCurrent(current);
    setOpen(false);
  }
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const wide = window.matchMedia(`(min-width: ${TABLET_MIN}px)`);
    const onResize = () => {
      if (wide.matches) setOpen(false);
    };
    // Клавіатура: фокус пішов за межі меню, панель закривається
    const onFocusIn = (event: FocusEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocusIn);
    wide.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocusIn);
      wide.removeEventListener("change", onResize);
    };
  }, [open]);

  // -mr-3: іконка стає на край контенту, а поле 48×48 виступає в бічний відступ
  return (
    <div ref={rootRef} className="-mr-3 tablet:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={listId}
        aria-disabled={disabled || undefined}
        aria-describedby={hasReason ? reasonId : undefined}
        onClick={() => {
          if (disabled) return;
          setOpen((value) => !value);
        }}
        className="group flex cursor-pointer p-3 items-center justify-center rounded-control text-ink outline-offset-4 outline-accent transition-colors duration-200 motion-reduce:transition-none not-aria-disabled:hover:bg-hover-fill focus-visible:outline-2 aria-disabled:cursor-not-allowed aria-disabled:text-ink-muted"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          className="size-6"
        >
          <path d="M4 7h16M4 12h16M4 17h16" className="group-aria-expanded:hidden" />
          <path d="M6 6l12 12M18 6L6 18" className="hidden group-aria-expanded:block" />
        </svg>
      </button>
      {hasReason && (
        <span id={reasonId} className="sr-only">
          {disabledReason}
        </span>
      )}
      <nav
        aria-label={label}
        hidden={!open}
        className="absolute inset-x-4 top-full z-20 mt-2 animate-menu-in rounded-control bg-overlay p-4 motion-reduce:animate-none"
      >
        <ul id={listId} className="m-0 flex list-none flex-col gap-2 p-0">
          {links.map((link) => {
            // Якір на цій самій сторінці іде звичайним <a>: next/link не прокручує до нього повторно
            const Anchor = link.href.startsWith("#") || link.href.startsWith(`${current}#`) ? "a" : Link;
            const active = link.href === current;
            return (
              <li key={link.href}>
                <Anchor
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    setOpen(false);
                    buttonRef.current?.focus();
                  }}
                  className={
                    "block rounded-control p-4 font-body text-lead outline-offset-4 outline-accent focus-visible:outline-2 " +
                    (active
                      ? "bg-accent text-ink-on-accent"
                      : "text-ink decoration-accent decoration-2 underline-offset-8 hover:underline active:bg-hover-fill")
                  }
                >
                  {link.label}
                </Anchor>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
