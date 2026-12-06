"use client";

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
  /** Адреса поточного розділу: цей пункт підсвічується. */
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
 * Закривається по Escape, кліку поза меню, виборі пункту й на ширині від 901px.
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
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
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

  return (
    <div ref={rootRef} className="tablet:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        aria-disabled={disabled || undefined}
        aria-describedby={hasReason ? reasonId : undefined}
        onClick={() => {
          if (disabled) return;
          setOpen((value) => !value);
        }}
        className="flex size-touch cursor-pointer items-center justify-center rounded-control text-ink outline-offset-4 outline-accent transition-colors duration-200 motion-reduce:transition-none not-aria-disabled:hover:bg-hover-fill focus-visible:outline-2 aria-disabled:cursor-not-allowed aria-disabled:text-ink-muted"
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
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>
      {hasReason && (
        <span id={reasonId} className="sr-only">
          {disabledReason}
        </span>
      )}
      {open && (
        <nav
          id={panelId}
          aria-label={label}
          className="absolute inset-x-4 top-full z-20 mt-2 flex animate-menu-in flex-col gap-2 rounded-control bg-overlay p-4 motion-reduce:animate-none"
        >
          {links.map((link) => {
            // Якір іде звичайним <a>: next/link не прокручує до нього повторно
            const Anchor = link.href.startsWith("#") ? "a" : Link;
            return (
            <Anchor
              key={link.href}
              href={link.href}
              aria-current={link.href === current ? "true" : undefined}
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              className={
                "rounded-control p-4 font-body text-lead outline-offset-4 outline-accent focus-visible:outline-2 " +
                (link.href === current
                  ? "bg-accent text-ink-on-accent"
                  : "text-ink hover:bg-hover-fill active:bg-hover-fill")
              }
            >
              {link.label}
            </Anchor>
            );
          })}
        </nav>
      )}
    </div>
  );
}
