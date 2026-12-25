import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { TABLET_MIN } from "@/breakpoints";
import { Button } from "@/components/Button";
import { IntroWords } from "../_animations/IntroWords";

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

/** Вузли на кінцях осей креслення. */
const NODES = [
  [40, 90],
  [470, 90],
  [20, 420],
  [100, 610],
  [330, 270],
] as const;

/**
 * Рідке архітектурне креслення за портретом: кілька осей, дві дуги й контур
 * перекриттів будинку праворуч. Лише оформлення: колір `line`, приглушений прозорістю, щоб не
 * відволікати від тексту й кнопки.
 */
function HeroBlueprint() {
  return (
    <svg
      viewBox="0 0 600 700"
      opacity="0.3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full text-line"
    >
      {/* Осі */}
      <g>
        <path d="M170 0V700M250 40V650M480 0V700" />
        <path d="M40 90H470M20 420H600M100 610H600M330 270H600" />
        <path d="M250 330L600 90" />
      </g>
      {/* Дуги побудови */}
      <g>
        <path d="M470 20A150 150 0 0 0 470 320" strokeDasharray="14 5" />
        <path d="M300 330A175 175 0 0 0 300 680" />
      </g>
      {/* Контур будинку: дві плити в перспективі та вікна під ними */}
      <g>
        <path d="M600 190L360 340V356L600 214" />
        <path d="M600 385L385 470V496L600 420" />
        <path d="M410 487V610M475 464V610M545 439V610" />
      </g>
      {/* Вузли */}
      <g>
        {NODES.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="currentColor" />
        ))}
        <circle cx="170" cy="230" r="7" />
        <circle cx="480" cy="610" r="7" />
      </g>
    </svg>
  );
}

/**
 * Перший екран: навігація зверху, заголовок з підписом і кнопкою ліворуч,
 * портрет праворуч на тлі креслення, навички знизу. На мобільному портрет іде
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
    <section className="relative flex hero-screen flex-col overflow-hidden bg-canvas px-4 text-ink tablet:px-8">
      {header}
      <div className="relative flex flex-1 flex-col">
        {/* Від 901px висота портрета дорівнює висоті екрана (модель видно повністю,
            а не обрізану по плечі), ширина йде за пропорцією aspect-portrait */}
        <div data-intro="media" className="hero-fade relative aspect-portrait w-full tablet:absolute tablet:inset-y-0 tablet:right-0 tablet:flex tablet:aspect-auto tablet:w-1/2 tablet:justify-center">
          <HeroBlueprint />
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
        {/* Відступи зверху й знизу gutter на всіх ширинах: текст не липне до меню, фото й навичок */}
        <div className="relative z-10 flex flex-1 items-center py-gutter">
          <div className="grid w-full grid-cols-4 gap-4 page-px tablet:grid-cols-12 tablet:gap-6">
            <div className="col-span-4 flex flex-col items-start cta-gap tablet:col-span-6">
              <div className="flex flex-col gap-8">
                <h1 data-intro="title" className="m-0 font-body text-display-sm text-ink desktop:text-display">
                  <IntroWords text={title} />
                </h1>
                <p data-intro="text" className="m-0 font-display text-subtitle text-ink">{tagline}</p>
              </div>
              <div data-intro="button">
                <Button href={ctaHref} size="lg">
                  {ctaLabel}
                  <ArrowRight />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {footer}
    </section>
  );
}
