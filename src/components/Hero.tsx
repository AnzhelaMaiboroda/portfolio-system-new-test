import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { TABLET_MIN } from "@/breakpoints";
import { Button } from "./Button";

export interface HeroProps {
  /** Головний заголовок. */
  title: string;
  /** Рядок під заголовком. */
  tagline: string;
  /** Текст єдиної дії. */
  ctaLabel: string;
  /** Куди веде дія (сторінка або якір, наприклад `#cases`). */
  ctaHref: string;
  /** Портрет, імпортований з теки `assets`. */
  image: StaticImageData;
  /** Опис портрета для читача екрана. */
  imageAlt?: string;
  /** Верх екрана: навігація. */
  header?: ReactNode;
  /** Низ екрана: блок навичок. */
  footer?: ReactNode;
}

function ArrowRight() {
  return (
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
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

/**
 * Перший екран: навігація зверху, заголовок з підписом і кнопкою ліворуч,
 * портрет праворуч зі світінням, навички знизу. На мобільному портрет іде
 * окремим блоком під навігацією й розчиняється в фон.
 */
export function Hero({
  title,
  tagline,
  ctaLabel,
  ctaHref,
  image,
  imageAlt = "",
  header,
  footer,
}: HeroProps) {
  return (
    <section className="hero-glow relative flex min-h-screen flex-col overflow-hidden px-4 text-ink tablet:px-8">
      {header}
      <div className="relative flex flex-1 flex-col">
        {/* Від 901px висота портрета дорівнює висоті екрана (модель видно повністю,
            а не обрізану по плечі), ширина йде за пропорцією aspect-portrait */}
        <div className="hero-fade relative aspect-portrait w-full tablet:absolute tablet:inset-y-0 tablet:right-0 tablet:flex tablet:aspect-auto tablet:w-1/2 tablet:justify-center">
          <div className="relative size-full tablet:aspect-portrait tablet:h-full tablet:w-auto tablet:max-w-full">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes={`(min-width: ${TABLET_MIN}px) 50vw, 100vw`}
              className="object-cover object-top"
            />
          </div>
        </div>
        {/* Відступи зверху й знизу не менше gutter: текст не липне до ліній і блоку навичок */}
        <div className="relative z-10 -mt-8 flex flex-1 items-center py-8 tablet:mt-0 tablet:py-gutter">
          <div className="grid w-full grid-cols-4 gap-4 px-4 tablet:grid-cols-12 tablet:gap-6 tablet:px-8 desktop:px-gutter">
            <div className="col-span-4 flex flex-col items-start gap-8 tablet:col-span-5 desktop:col-span-6 desktop:gap-gutter">
              <div className="flex flex-col gap-8">
                <h1 className="m-0 font-body text-display-sm text-ink desktop:text-display">
                  {title}
                </h1>
                <p className="m-0 font-display text-subtitle text-ink">{tagline}</p>
              </div>
              <Button href={ctaHref} size="lg">
                {ctaLabel}
                <ArrowRight />
              </Button>
            </div>
          </div>
        </div>
      </div>
      {footer}
    </section>
  );
}
