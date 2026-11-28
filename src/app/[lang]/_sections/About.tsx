import Image, { type StaticImageData } from "next/image";
import { TABLET_MIN } from "@/breakpoints";

export interface AboutProps {
  /** Великий заголовок секції. */
  title: string;
  /** Роботи, які дизайнерка може виконати. */
  services: string[];
  /** Підпис списку робіт для читача екрана. */
  servicesLabel: string;
  /** Текст про себе: абзаци. */
  text: string[];
  /** Два фото ліворуч, імпортовані з теки `assets`. */
  photos: [StaticImageData, StaticImageData];
  /** Описи фото для читача екрана. */
  photoAlts?: [string, string];
}

/** Декор у стилі архітектурного креслення: сітка, осі й розмірна лінія. Лише оформлення. */
function BlueprintDecor() {
  return (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full text-ink-on-accent"
    >
      {/* Фасад: рама, вікна з імпостами, горизонтальні осі поверхів */}
      <g strokeOpacity="0.5">
        <path d="M150 70H290V290H150Z" />
        <path d="M170 90H230V150H170ZM240 90H270V150H240ZM170 170H230V230H170ZM240 170H270V230H240Z" />
        <path d="M200 90V150M170 120H230M200 170V230M170 200H230M255 90V150M255 170V230" strokeOpacity="0.6" />
        <path d="M150 250H290M150 160H290" strokeDasharray="2 4" />
      </g>
      {/* Допоміжна сітка осей */}
      <path
        d="M0 60H300M0 120H300M0 180H300M0 240H300M60 0V300M120 0V300M180 0V300M240 0V300"
        strokeOpacity="0.15"
      />
      {/* Коло з радіальними лініями, вузлами й виносками */}
      <g>
        <circle cx="110" cy="110" r="90" strokeDasharray="8 4" />
        <circle cx="110" cy="110" r="60" />
        <path d="M110 110L173 47M110 110L50 160M110 110L195 135" />
        <circle cx="173" cy="47" r="4" />
        <circle cx="50" cy="160" r="4" />
        <circle cx="195" cy="135" r="4" />
        <circle cx="110" cy="110" r="2" fill="currentColor" />
        <path d="M24 70L8 40H60M180 190L230 210V260M26 150H8" strokeOpacity="0.7" />
        <circle cx="22" cy="28" r="12" strokeOpacity="0.7" />
      </g>
      {/* Розмірні лінії з засічками й стрілками */}
      <g>
        <path d="M130 70V290M124 70H136M124 290H136" />
        <path d="M130 70L126 78M130 70L134 78M130 290L126 282M130 290L134 282" />
        <path d="M150 296H290M150 290V300M290 290V300" />
        <path d="M150 296L158 293M150 296L158 299M290 296L282 293M290 296L282 299" />
      </g>
      {/* Позначки розмірів і масштабу */}
      <g stroke="none" fill="currentColor" className="font-body" fontSize="9">
        <text x="150" y="60">+3,00</text>
        <text x="158" y="246">±0,00</text>
        <text x="64" y="106">R 60</text>
        <text x="30" y="198">1:50</text>
        <text x="136" y="180" transform="rotate(-90 136 180)">4 200</text>
        <text x="208" y="288">3 600</text>
        <text x="232" y="218">А–А</text>
      </g>
      {/* Позначки-перехрестя */}
      <path d="M16 280H40M28 268V292M262 24H286M274 12V36" strokeOpacity="0.7" />
    </svg>
  );
}

/**
 * Секція «Про мене» на світлому фоні `accent`: великий заголовок, під ним роботи
 * дизайнерки трьома колонками з лініями, далі ліворуч два накладені фото з
 * креслярським декором, праворуч невеликий текст. На мобільному все в одну колонку.
 */
export function About({
  title,
  services,
  servicesLabel,
  text,
  photos,
  photoAlts = ["", ""],
}: AboutProps) {
  const photoSizes = `(min-width: ${TABLET_MIN}px) 30vw, 70vw`;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="overflow-hidden bg-accent text-ink-on-accent page-px page-py"
    >
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 py-gutter">
        <h2
          id="about-title"
          className="m-0 text-center font-display text-display-sm text-ink-on-accent desktop:text-display"
        >
          {title}
        </h2>

        <ul
          aria-label={servicesLabel}
          className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-4 p-0 tablet:grid-cols-3"
        >
          {services.map((service) => (
            <li
              key={service}
              className="border-t border-ink-on-accent pt-4 text-center font-display text-subtitle text-ink-on-accent"
            >
              {service}
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 items-center gap-8 pt-8 tablet:grid-cols-12 tablet:items-center tablet:gap-6 tablet:pt-gutter">
          <div className="relative flex flex-col pb-8 tablet:col-span-6 tablet:pb-0">
            <BlueprintDecor />
            <div className="relative aspect-cover w-3/5">
              <Image
                src={photos[0]}
                alt={photoAlts[0]}
                fill
                sizes={photoSizes}
                className="rounded-card object-cover"
              />
            </div>
            <div className="relative -mt-8 ml-auto aspect-cover w-3/5 rotate-3">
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
                <p key={paragraph} className="m-0 font-body text-caption text-ink-on-accent">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
