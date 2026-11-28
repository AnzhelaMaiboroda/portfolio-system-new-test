import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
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
  /** Додатковий клас для розташування картки (не для кольорів і відступів). */
  className?: string;
}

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
  className,
}: WorkCardProps) {
  return (
    <Link
      href={href}
      className={[
        "flex w-full flex-col overflow-hidden rounded-card border border-line bg-surface",
        "transition-colors duration-200",
        "outline-offset-4 outline-accent focus-visible:outline-2",
        "hover:bg-hover-fill",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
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
        <span className="font-body text-lead text-ink">{title}</span>
        <span className="font-body text-body text-ink-muted">{description}</span>
      </span>
    </Link>
  );
}
