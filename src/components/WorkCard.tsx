import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";
import { DESKTOP_MIN, TABLET_MIN } from "@/breakpoints";
import { isPreviewImage } from "@/lib/preview-image";

export interface WorkCardProps {
  /** Назва роботи. */
  title: string;
  /** Короткий опис під назвою. */
  description: string;
  /**
   * Обкладинка з її справжніми розмірами: імпортована з теки `assets`
   * або `{ src, width, height }` для обкладинки кейсу з `public/images/work`.
   * Картинка з адресою превʼю чернеток показується без оптимізації Next.js.
   */
  image: StaticImageData;
  /** Роль у проєкті. */
  authorRole?: string;
  /** Рік роботи. */
  year?: string;
  /** Теги (напрями роботи). */
  tags?: string[];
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
  "transition duration-200 ease-out motion-reduce:transition-none " +
  "outline-2 outline-offset-4 outline-transparent focus-visible:outline-accent";

/**
 * Клікабельна картка роботи: обкладинка, назва, роль, рік, теги, короткий опис.
 * Кути `rounded-card`, пропорція обкладинки `aspect-project`, кольори тільки з токенів.
 */
export function WorkCard({
  title,
  description,
  image,
  imageAlt = "",
  authorRole,
  year,
  tags,
  href,
  disabled = false,
  disabledReason,
  className,
}: WorkCardProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const content = (
    <>
      <span className="relative block aspect-project w-full overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          width={image.width}
          height={image.height}
          sizes={`(min-width: ${DESKTOP_MIN}px) 33vw, (min-width: ${TABLET_MIN}px) 50vw, 100vw`}
          unoptimized={isPreviewImage(image.src)}
          className={
            "absolute inset-0 size-full object-cover object-top transition duration-300 ease-out motion-reduce:transition-none " +
            (disabled ? "" : "motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105")
          }
        />
      </span>
      <span className="flex flex-col gap-2 break-words p-4">
        <span
          className={
            "font-body text-lead " + (disabled ? "text-ink-muted" : "text-ink")
          }
        >
          {title}
        </span>
        {authorRole && <span className="font-body text-caption text-ink">{authorRole}</span>}
        {year && <span className="font-body text-caption text-ink">{year}</span>}
        {tags && tags.length > 0 && (
          <span className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="rounded-control border border-line px-2 font-body text-caption text-ink">
                {tag}
              </span>
            ))}
          </span>
        )}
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
      className={[
        base,
        "group hover:bg-hover-fill focus-visible:bg-hover-fill active:bg-hover-fill motion-safe:active:scale-99",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {content}
    </Link>
  );
}
