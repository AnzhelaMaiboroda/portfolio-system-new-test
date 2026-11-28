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
}

/**
 * Мобільне меню: кнопка-бургер і панель з пунктами. Видиме лише до 900px.
 * Панель позиціонується відносно найближчого предка з `relative` (шапки навігації).
 * Закривається по Escape, кліку поза меню, виборі пункту й на ширині від 901px.
 */
export function MobileMenu({ label, links, current }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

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
        onClick={() => setOpen((value) => !value)}
        className="flex size-touch cursor-pointer items-center justify-center rounded-control text-ink outline-offset-4 outline-accent transition-colors duration-200 motion-reduce:transition-none hover:bg-hover-fill focus-visible:outline-2"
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
      {open && (
        <nav
          id={panelId}
          aria-label={label}
          className="absolute inset-x-4 top-full z-20 mt-2 flex animate-menu-in flex-col gap-2 rounded-control bg-overlay p-4 motion-reduce:animate-none"
        >
          {links.map((link) => (
            <Link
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
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
