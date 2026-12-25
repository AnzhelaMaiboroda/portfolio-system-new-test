"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

export interface LanguageOption {
  /** Код мови для атрибутів `lang` і `hreflang`, наприклад `uk`. */
  code: string;
  /** Короткий підпис, наприклад `UA`. */
  label: string;
  /** Адреса головної цією мовою, наприклад `/uk`. */
  href: string;
}

export interface LanguageSwitcherProps {
  /** Підпис для читача екрана, наприклад «Мова». */
  label: string;
  /** Код поточної мови. */
  current: string;
  /** Усі доступні мови. */
  options: LanguageOption[];
  /** Список відкривається вгору (для футера внизу сторінки). */
  dropUp?: boolean;
}

/**
 * Перемикач мови: кнопка з поточною мовою й випадний список посилань.
 * Закривається по Escape, кліку поза списком і після вибору.
 * Веде на ту саму сторінку іншою мовою: з адреси (`usePathname`) замінює префікс
 * поточної мови на `href` обраної. Якщо префікса немає, веде на `href`.
 */
export function LanguageSwitcher({ label, current, options, dropUp = false }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const active = options.find((option) => option.code === current) ?? options[0];
  const pathname = usePathname();
  // Частина адреси після префікса мови: `/uk/about` → `/about`, головна → ``
  const rest =
    pathname === active.href || pathname.startsWith(`${active.href}/`)
      ? pathname.slice(active.href.length)
      : "";

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${active.label}`}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-touch cursor-pointer items-center gap-2 rounded-control px-2 font-body text-lang text-ink outline-offset-4 outline-accent transition-colors duration-200 hover:bg-hover-fill focus-visible:outline-2"
      >
        <span>{active.label}</span>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={`size-6 duration-200 motion-safe:transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M7 10l5 5 5-5z" />
        </svg>
      </button>
      {open && (
        <ul
          id={listId}
          className={
            "absolute right-0 z-20 flex w-max flex-col gap-2 rounded-control border border-line bg-overlay p-2 " +
            (dropUp ? "bottom-full mb-3" : "top-full mt-3")
          }
        >
          {options.map((option) => (
            <li key={option.code}>
              <Link
                href={option.href + rest}
                lang={option.code}
                hrefLang={option.code}
                aria-current={option.code === active.code ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={
                  "block rounded-control px-3 py-2 font-body text-body outline-offset-4 outline-accent focus-visible:outline-2 " +
                  (option.code === active.code
                    ? "bg-accent text-ink-on-accent"
                    : "text-ink hover:bg-hover-fill")
                }
              >
                {option.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
