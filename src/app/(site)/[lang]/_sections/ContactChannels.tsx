"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";

export interface ContactChannelLink {
  /** Текст посилання. */
  label: string;
  /** Зовнішня адреса: відкривається в новій вкладці. */
  href: string;
}

export interface ContactChannelsProps {
  /** Назва блоку для читача екрана. */
  title: string;
  /** Адреса пошти: клік відкриває поштову програму. */
  email: string;
  /** Підпис кнопки копіювання. */
  copyLabel: string;
  /** Підпис кнопки одразу після копіювання. */
  copiedLabel: string;
  /** Повідомлення, якщо скопіювати не вдалося. */
  copyFailedText: string;
  /** Решта каналів: LinkedIn, Behance. */
  links: ContactChannelLink[];
}

const linkClass =
  "-mx-2 inline-flex min-h-touch items-center rounded-control px-2 font-body text-lead text-ink " +
  "outline-offset-4 outline-accent transition-colors duration-200 hover:bg-hover-fill focus-visible:outline-2";

/** Копіює текст: спершу Clipboard API, якщо він недоступний (немає дозволу, не HTTPS), через тимчасове поле. */
async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.className = "sr-only";
    document.body.appendChild(field);
    field.select();
    const done = document.execCommand("copy");
    field.remove();
    return done;
  }
}

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-6 shrink-0"
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h8" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-6 shrink-0"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * Канали зв'язку (`id="contact-channels"`) на фоні `canvas` під карткою вступу: пошта-посилання (`mailto:`), кнопка
 * копіювання лише з іконкою (підпис `copyLabel` у `aria-label` і `title`), LinkedIn і Behance. Від 901px канали в рядок по центру; до 900px
 * одне під одним по центру. Після копіювання іконка стає галочкою на 2 секунди, `copiedLabel` оголошується через `role="status"`.
 */
export function ContactChannels({
  title,
  email,
  copyLabel,
  copiedLabel,
  copyFailedText,
  links,
}: ContactChannelsProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    clearTimeout(timer.current);
    setStatus((await writeClipboard(email)) ? "copied" : "failed");
    timer.current = setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-title"
      className="bg-canvas pt-8 pb-section text-ink page-px"
    >
      <div className="mx-auto flex w-full max-w-page flex-col gap-6">
        <h2 id="contact-channels-title" className="sr-only">
          {title}
        </h2>
        <ul className="m-0 flex list-none flex-col items-center gap-6 p-0 tablet:flex-row tablet:flex-wrap tablet:items-center tablet:justify-center tablet:gap-x-8">
          <li data-reveal="up">
            <a href={`mailto:${email}`} className={`${linkClass} underline underline-offset-4`}>
              {email}
            </a>
          </li>
          <li data-reveal="up">
            <Button
              variant="secondary"
              onClick={copy}
              aria-label={status === "copied" ? copiedLabel : copyLabel}
              title={copyLabel}
            >
              {status === "copied" ? <CheckIcon /> : <CopyIcon />}
            </Button>
          </li>
          {links.map((link) => (
            <li key={link.href} data-reveal="up">
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {link.label}
                <span className="sr-only"> (↗)</span>
              </a>
            </li>
          ))}
        </ul>
        {/* Контейнер є завжди, текст підставляється після копіювання */}
        <p role="status" className="m-0 font-body text-body text-danger empty:hidden">
          {status === "failed" ? copyFailedText : ""}
        </p>
        <p role="status" className="sr-only">
          {status === "copied" ? copiedLabel : ""}
        </p>
      </div>
    </section>
  );
}
