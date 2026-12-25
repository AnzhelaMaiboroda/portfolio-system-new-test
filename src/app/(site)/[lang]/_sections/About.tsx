import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { TABLET_MIN } from "@/breakpoints";
import { BlueprintDecor } from "./BlueprintDecor";
import { IntroWords } from "../_animations/IntroWords";

export interface AboutProps {
  /** Великий заголовок секції. */
  title: string;
  /** Текст про себе: абзаци. */
  text: string[];
  /** Два фото ліворуч, імпортовані з теки `assets`. */
  photos: [StaticImageData, StaticImageData];
  /** Описи фото для читача екрана. */
  photoAlts?: [string, string];
  /** Посилання на сторінку «Про мене» під текстом. Без нього посилання немає. */
  link?: { label: string; href: string };
}

/**
 * Секція «Про мене» на світлому фоні `accent`: великий заголовок, далі ліворуч два накладені фото з
 * креслярським декором, праворуч невеликий текст. На мобільному все в одну колонку.
 */
export function About({
  title,
  text,
  photos,
  photoAlts = ["", ""],
  link,
}: AboutProps) {
  const photoSizes = `(min-width: ${TABLET_MIN}px) 30vw, 70vw`;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="overflow-hidden bg-accent py-section text-ink-on-accent page-px"
    >
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <h2
          id="about-title"
          data-reveal="title"
          className="m-0 font-body text-display-sm text-ink-on-accent desktop:text-display"
        >
          <IntroWords text={title} />
        </h2>

        <div className="grid grid-cols-1 items-center gap-8 pt-8 tablet:grid-cols-12 tablet:items-center tablet:gap-6 tablet:pt-gutter">
          <div className="relative flex flex-col pb-8 tablet:col-span-6 tablet:pb-0">
            <BlueprintDecor />
            <div data-reveal="photo" data-parallax className="relative aspect-cover w-3/5 overflow-hidden rounded-card">
              <Image
                src={photos[0]}
                alt={photoAlts[0]}
                fill
                sizes={photoSizes}
                className="rounded-card object-cover"
              />
            </div>
            <div data-reveal="photo" data-parallax className="relative -mt-8 ml-auto aspect-cover w-3/5 rotate-3 overflow-hidden rounded-card">
              <Image
                src={photos[1]}
                alt={photoAlts[1]}
                fill
                sizes={photoSizes}
                className="rounded-card object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col items-start gap-8 tablet:col-span-5 tablet:col-start-8">
            <div className="flex flex-col gap-4">
              {text.map((paragraph) => (
                <p key={paragraph} data-reveal="up" className="m-0 font-body text-caption text-ink-on-accent">
                  {paragraph}
                </p>
              ))}
            </div>
            {link ? (
              <Link
                data-reveal="up"
                href={link.href}
                className="inline-flex min-h-touch items-center rounded-control font-body text-body text-ink-on-accent underline underline-offset-4 outline-offset-4 outline-ink-on-accent hover:no-underline focus-visible:outline-2"
              >
                {link.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
