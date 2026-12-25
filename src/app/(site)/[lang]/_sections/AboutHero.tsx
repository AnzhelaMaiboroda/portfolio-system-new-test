import Image, { type StaticImageData } from "next/image";
import { TABLET_MIN } from "@/breakpoints";
import { BlueprintDecor } from "./BlueprintDecor";
import { IntroWords } from "../_animations/IntroWords";

export interface AboutHeroProps {
  /** Великий заголовок сторінки (h1). */
  title: string;
  /** Рядок під заголовком. */
  subtitle: string;
  /** Фото по центру, імпортоване з теки `assets`. */
  image: StaticImageData;
  /** Опис фото для читача екрана. */
  imageAlt: string;
  /** Абзаци тексту під фото. */
  text: string[];
}

/**
 * Деталі креслення праворуч від фото: три рівні («+3,00», середній, «±0,00») і розмірна лінія з засічками.
 * Координати в відсотках, тому підписи не розтягуються разом із висотою фото. Лише оформлення.
 */
function SideDetails() {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className="size-full overflow-visible text-ink-on-accent"
    >
      <g strokeOpacity="0.6">
        <line x1="0" y1="8%" x2="100%" y2="8%" />
        <line x1="0" y1="50%" x2="100%" y2="50%" strokeDasharray="2 4" />
        <line x1="0" y1="92%" x2="100%" y2="92%" />
      </g>
      <g>
        <line x1="78%" y1="8%" x2="78%" y2="92%" />
        <line x1="72%" y1="8%" x2="84%" y2="8%" />
        <line x1="72%" y1="92%" x2="84%" y2="92%" />
      </g>
      <g stroke="none" fill="currentColor" className="font-body" fontSize="9">
        <text x="50%" y="8%" dy="-6">+3,00</text>
        <text x="50%" y="50%" dy="-6">+1,50</text>
        <text x="50%" y="92%" dy="-6">±0,00</text>
        <text x="84%" y="50%" dx="6">4 200</text>
      </g>
    </svg>
  );
}

/**
 * Перший блок сторінки «Про мене» на світлому фоні `accent`: великий заголовок і підпис по центру, під
 * ними фото по центру з кресленням, що виходить за його бічні межі, нижче текст ліворуч у вужчій колонці. Кнопок немає. Від 901px заголовок і фото
 * займають 8 з 12 колонок, текст 6; до 900px все в одну колонку на всю ширину.
 */
export function AboutHero({ title, subtitle, image, imageAlt, text }: AboutHeroProps) {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-title"
      className="overflow-hidden bg-accent py-section text-ink-on-accent page-px"
    >
      <div className="mx-auto grid w-full max-w-page grid-cols-1 gap-8 tablet:grid-cols-12 tablet:gap-x-6">
        <div className="flex flex-col items-center gap-4 text-center tablet:col-span-8 tablet:col-start-3">
          <h1
            id="about-hero-title"
            data-intro="title"
            className="m-0 font-body text-display-sm text-ink-on-accent desktop:text-display"
          >
            <IntroWords text={title} />
          </h1>
          <p data-intro="text" className="m-0 font-display text-subtitle text-ink-on-accent">{subtitle}</p>
        </div>

        <div data-intro="media" className="relative tablet:col-span-8 tablet:col-start-3">
          {/* Креслення виходить за межі фото вбік: ліворуч BlueprintDecor, праворуч деталі. Над і під фото його немає, щоб не заходити під текст. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-full top-1/2 mr-4 aspect-square w-1/4 -translate-y-1/2"
          >
            <BlueprintDecor />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-y-4 left-full ml-4 w-1/4"
          >
            <SideDetails />
          </div>
          <div data-parallax className="relative aspect-cover w-full overflow-hidden rounded-card">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes={`(min-width: ${TABLET_MIN}px) 66vw, 100vw`}
              className="rounded-card object-cover"
            />
          </div>
        </div>

        <div data-intro="text" className="flex flex-col gap-4 tablet:col-span-6 tablet:col-start-4">
          {text.map((paragraph) => (
            <p key={paragraph} className="m-0 font-body text-caption text-ink-on-accent">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
