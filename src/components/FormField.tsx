"use client";

import { useId, type InputHTMLAttributes } from "react";

export interface FormFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Підпис поля. Завжди стоїть над полем. */
  label: string;
  /** Текст помилки. Якщо заданий, поле в стані помилки: межа `danger`, текст і іконка під полем. */
  error?: string;
  /** Вимкнене поле. Використовує атрибут `disabled`: значення не змінюється й не надсилається. */
  disabled?: boolean;
}

const input =
  "w-full min-h-touch rounded-control border border-ink-muted bg-surface " +
  "px-4 py-3 font-body text-body text-ink placeholder:text-ink-muted " +
  "transition-colors duration-200 " +
  "outline-offset-4 outline-accent focus-visible:outline-2 " +
  "enabled:not-aria-invalid:hover:border-ink " +
  "aria-invalid:border-danger " +
  "disabled:cursor-not-allowed disabled:border-surface disabled:text-ink-muted";

/**
 * Текстове поле з підписом над ним. Стани: default, hover, focus, заповнене,
 * помилка і disabled. Межа `ink-muted`, кути `rounded-control`, кольори тільки з токенів.
 */
export function FormField({
  label,
  error,
  disabled = false,
  id,
  type = "text",
  className,
  ...rest
}: FormFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const describedBy =
    [rest["aria-describedby"], error ? errorId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={["flex w-full flex-col gap-2", className].filter(Boolean).join(" ")}>
      <label
        htmlFor={fieldId}
        className={`font-body text-body ${disabled ? "text-ink-muted" : "text-ink"}`}
      >
        {label}
      </label>
      <input
        {...rest}
        id={fieldId}
        type={type}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={input}
      />
      {error && (
        <p
          id={errorId}
          className="flex items-start gap-2 font-body text-body text-danger"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-6 shrink-0"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v6M12 16.5v.01" />
          </svg>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
