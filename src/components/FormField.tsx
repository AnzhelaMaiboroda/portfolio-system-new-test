"use client";

import {
  useId,
  type ReactNode,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

interface FormFieldBase {
  /** Підпис поля. Завжди стоїть над полем. */
  label: string;
  /** Текст помилки. Якщо заданий, поле в стані помилки: межа `danger`, текст і іконка під полем. */
  error?: string;
  /**
   * Візуально прихований префікс перед текстом помилки, його читають скрінрідери.
   * За замовчуванням «Помилка:»; для англійської версії передай «Error:».
   */
  errorPrefix?: string;
  /** Підказка під полем. Поки є помилка, замість неї показується текст помилки. */
  hint?: string;
  /** Вміст у правому кутку під полем, на одному рядку з підказкою або помилкою (наприклад лічильник символів). */
  aside?: ReactNode;
  /** Вимкнене поле. Використовує атрибут `disabled`: значення не змінюється й не надсилається. */
  disabled?: boolean;
}

export interface FormFieldInputProps
  extends FormFieldBase,
    Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  multiline?: false;
}

export interface FormFieldTextareaProps
  extends FormFieldBase,
    TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Багаторядкове поле (`textarea`) для довгого тексту, наприклад повідомлення. */
  multiline: true;
}

export type FormFieldProps = FormFieldInputProps | FormFieldTextareaProps;

const control =
  "w-full min-h-touch rounded-control border border-ink-muted bg-surface " +
  "px-4 py-3 font-body text-body text-ink placeholder:text-ink-muted " +
  "transition duration-200 ease-out motion-reduce:transition-none " +
  "outline-2 outline-offset-4 outline-transparent focus-visible:outline-accent " +
  "enabled:not-aria-invalid:hover:border-ink " +
  "enabled:not-aria-invalid:focus-visible:border-accent " +
  "enabled:active:bg-hover-fill " +
  "aria-invalid:border-danger " +
  "disabled:cursor-not-allowed disabled:border-surface disabled:text-ink-muted";

/**
 * Поле з підписом над ним: однорядкове (`input`) або багаторядкове (`textarea`,
 * `multiline`). Стани: default, hover, focus, натискання, заповнене, помилка і disabled.
 * Межа `ink-muted`, кути `rounded-control`, кольори тільки з токенів.
 */
export function FormField(props: FormFieldProps) {
  const { label, error, errorPrefix = "Помилка:", hint, aside, disabled = false, id, className } = props;
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const showHint = Boolean(hint) && !error;
  const describedBy =
    [props["aria-describedby"], error ? errorId : undefined, showHint ? hintId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  const shared = {
    id: fieldId,
    disabled,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  } as const;

  // Власні пропси компонента не мають потрапити на елемент поля
  const { label: _label, error: _error, errorPrefix: _prefix, hint: _hint, aside: _aside, className: _class, multiline: _multiline, ...native } =
    props;
  void [_label, _error, _prefix, _hint, _aside, _class, _multiline];

  const field = props.multiline ? (
    <textarea
      {...(native as TextareaHTMLAttributes<HTMLTextAreaElement>)}
      {...shared}
      rows={props.rows ?? 4}
      className={`${control} resize-y`}
    />
  ) : (
    <input
      {...(native as InputHTMLAttributes<HTMLInputElement>)}
      {...shared}
      type={props.type ?? "text"}
      className={control}
    />
  );

  return (
    <div className={["flex w-full flex-col gap-2", className].filter(Boolean).join(" ")}>
      <label
        htmlFor={fieldId}
        className={`font-body text-body ${disabled ? "text-ink-muted" : "text-ink"}`}
      >
        {label}
      </label>
      {field}
      {(error || showHint || aside) && (
        <div className="flex items-start justify-between gap-4">
          {error ? (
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
              <span>
                <span className="sr-only">{errorPrefix} </span>
                {error}
              </span>
            </p>
          ) : showHint ? (
            <p id={hintId} className="m-0 font-body text-caption text-ink-muted">
              {hint}
            </p>
          ) : null}
          {aside && <div className="ml-auto shrink-0">{aside}</div>}
        </div>
      )}
    </div>
  );
}
