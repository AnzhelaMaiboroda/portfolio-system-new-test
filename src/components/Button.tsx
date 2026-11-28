"use client";

import { useId, type ButtonHTMLAttributes, type MouseEvent } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> {
  /** Вигляд кнопки: `primary` на кольорі accent, `secondary` без заливки з межею. */
  variant?: ButtonVariant;
  /** Розмір: `md` звичайний, `lg` великий (як на першому екрані). */
  size?: ButtonSize;
  /**
   * Вимкнена кнопка. Робиться через `aria-disabled`, а не атрибут `disabled`:
   * кнопка лишається у фокусі, а читач екрана може прочитати пояснення.
   * Клік і Enter при цьому нічого не роблять.
   */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою, зв'язане з нею через `aria-describedby`. */
  disabledReason?: string;
}

const base =
  "inline-flex items-center justify-center rounded-control border font-body " +
  "cursor-pointer transition-colors duration-200 " +
  "outline-offset-4 outline-accent focus-visible:outline-2 " +
  "aria-disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-accent bg-accent text-ink-on-accent " +
    "not-aria-disabled:hover:border-ink-muted not-aria-disabled:hover:bg-ink-muted " +
    "aria-disabled:border-surface aria-disabled:bg-surface aria-disabled:text-ink-muted",
  secondary:
    "border-ink-muted text-ink " +
    "not-aria-disabled:hover:bg-hover-fill " +
    "aria-disabled:border-surface aria-disabled:text-ink-muted",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-touch px-4 py-3 text-body",
  lg: "p-4 text-lead",
};

/**
 * Кнопка дизайн-системи. Два варіанти, два розміри, стани default, hover,
 * focus і disabled. Клас кутів `rounded-control`, кольори й текст тільки з токенів.
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  type = "button",
  className,
  onClick,
  children,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <span className="inline-flex flex-col items-start gap-2">
      <button
        {...rest}
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={hasReason ? reasonId : rest["aria-describedby"]}
        onClick={handleClick}
        className={[base, variants[variant], sizes[size], className]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </button>
      {hasReason && (
        <span id={reasonId} className="font-body text-body text-ink-muted">
          {disabledReason}
        </span>
      )}
    </span>
  );
}
