import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";
import { DESKTOP_MIN, TABLET_MIN } from "@/breakpoints";

export interface WorkCardProps {
  /** Назва роботи. */
  title: string;
  /** Короткий опис під назвою. */
  description: string;
  /** Обкладинка: картинка, імпортована з теки `assets`. */
  image: StaticImageData;
  /** Опис обкладинки для читача екрана. Порожній, якщо назва вже все пояснює. */
  imageAlt?: string;
  /** Куди веде картка. Уся картка є одним посиланням. */
  href: string;
  /**
   * Недоступна картка (робота ще не опублікована). Робиться через `aria-disabled`:
   * картка лишається у фокусі, але нікуди не веде.
   */
  disabled?: boolean;
  /** Пояснення під описом недоступної картки, зв'язане з нею через `aria-describedby`. */
  disabledReason?: string;
  /** Додатковий клас для розташування картки (не для кольорів і відступів). */
  className?: string;
}

const base =
  "flex w-full flex-col overflow-hidden rounded-card border border-line bg-surface " +
  "transition-colors duration-200 outline-offset-4 outline-accent focus-visible:outline-2";

/**
 * Клікабельна картка роботи: обкладинка, назва, короткий опис.
 * Кути `rounded-card`, пропорція обкладинки `aspect-cover`, кольори тільки з токенів.
 */
export function WorkCard({
  title,
  description,
  image,
  imageAlt = "",
  href,
  disabled = false,
  disabledReason,
  className,
}: WorkCardProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const content = (
    <>
      <span className="relative block aspect-cover w-full">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes={`(min-width: ${DESKTOP_MIN}px) 33vw, (min-width: ${TABLET_MIN}px) 50vw, 100vw`}
          className="object-cover object-top"
        />
      </span>
      <span className="flex flex-col gap-2 p-4">
        <span
          className={
            "font-body text-lead " + (disabled ? "text-ink-muted" : "text-ink")
          }
        >
          {title}
        </span>
        <span className="font-body text-body text-ink-muted">{description}</span>
        {hasReason && (
          <span id={reasonId} className="font-body text-caption text-ink-muted">
            {disabledReason}
          </span>
        )}
      </span>
    </>
  );

  if (disabled) {
    // Без href: посилання без адреси нікуди не веде, але лишається у фокусі
    return (
      <a
        role="link"
        tabIndex={0}
        aria-disabled="true"
        aria-describedby={hasReason ? reasonId : undefined}
        className={[base, "cursor-not-allowed", className].filter(Boolean).join(" ")}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={[base, "hover:bg-hover-fill", className].filter(Boolean).join(" ")}
    >
      {content}
    </Link>
  );
}
