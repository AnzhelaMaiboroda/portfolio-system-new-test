import Link from "next/link";
import { ContactForm, type ContactFormProps, type ContactTexts } from "./ContactForm";
import { IntroWords } from "../_animations/IntroWords";

export interface ContactProps {
  /** Заголовок секції. */
  title: string;
  /** Короткий опис під заголовком. */
  description: string;
  /** Тексти форми. */
  form: ContactTexts;
  /** Серверна функція форми. */
  action: ContactFormProps["action"];
  /** Рядок під формою: текст до посилання, текст посилання, текст після нього й адреса сторінки «Контакти». */
  more: { before: string; link: string; after: string; href: string };
}

/* Перспективний ескіз: дві точки сходу на лінії горизонту, об'єми зміщені й накладені один на одного */
const HORIZON = 340;
const VANISH_LEFT = [-200, HORIZON] as const;
const VANISH_RIGHT = [620, HORIZON] as const;

interface Volume {
  /** Горизонталь переднього ребра. */
  edge: number;
  /** Верх і низ переднього ребра. */
  top: number;
  bottom: number;
  /** Де закінчуються лівий і правий фасади. */
  left: number;
  right: number;
}

const LOWER: Volume = { edge: 190, top: 300, bottom: 395, left: 60, right: 330 };
const MIDDLE: Volume = { edge: 230, top: 205, bottom: 304, left: 90, right: 360 };
const UPPER: Volume = { edge: 140, top: 120, bottom: 225, left: 40, right: 300 };

/** Точка на фасаді: `u` від переднього ребра (0) до краю (1), `h` від низу (0) до верху (1). */
function facade(volume: Volume, side: "left" | "right") {
  const far = side === "left" ? volume.left : volume.right;
  const vanish = side === "left" ? VANISH_LEFT : VANISH_RIGHT;
  const t = (far - volume.edge) / (vanish[0] - volume.edge);
  return (u: number, h: number) => {
    const bottom = volume.bottom + (HORIZON - volume.bottom) * u * t;
    const top = volume.top + (HORIZON - volume.top) * u * t;
    return [volume.edge + (far - volume.edge) * u, bottom + (top - bottom) * h] as const;
  };
}

type Facade = ReturnType<typeof facade>;

const round = (value: number) => value.toFixed(1);

function polygon(at: Facade, corners: readonly (readonly [number, number])[]) {
  return (
    corners
      .map(([u, h], index) => {
        const [x, y] = at(u, h);
        return `${index === 0 ? "M" : "L"}${round(x)} ${round(y)}`;
      })
      .join("") + "Z"
  );
}

function segments(at: Facade, lines: readonly (readonly [number, number, number, number])[]) {
  return lines
    .map(([u1, h1, u2, h2]) => {
      const [x1, y1] = at(u1, h1);
      const [x2, y2] = at(u2, h2);
      return `M${round(x1)} ${round(y1)}L${round(x2)} ${round(y2)}`;
    })
    .join("");
}

const FULL = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
] as const;

const lowerLeft = facade(LOWER, "left");
const lowerRight = facade(LOWER, "right");
const middleLeft = facade(MIDDLE, "left");
const middleRight = facade(MIDDLE, "right");
const upperLeft = facade(UPPER, "left");
const upperRight = facade(UPPER, "right");

/** Штрихування тіні: вертикальні лінії на частині фасаду. */
const hatch = (at: Facade, from: number, to: number, step: number, low: number, high: number) =>
  segments(
    at,
    Array.from({ length: Math.round((to - from) / step) + 1 }, (_, index) => {
      const u = from + index * step;
      return [u, low, u, high] as const;
    }),
  );

/** Допоміжні лінії до точок сходу від кутів об'ємів. */
const guides = [
  [LOWER.edge, LOWER.top],
  [LOWER.edge, LOWER.bottom],
  [MIDDLE.edge, MIDDLE.top],
  [UPPER.edge, UPPER.top],
  [UPPER.edge, UPPER.bottom],
]
  .flatMap(([x, y]) => [
    `M${x} ${y}L${VANISH_LEFT[0]} ${VANISH_LEFT[1]}`,
    `M${x} ${y}L${VANISH_RIGHT[0]} ${VANISH_RIGHT[1]}`,
  ])
  .join("");

/**
 * Архітектурний ескіз у перспективі: три зміщені об'єми, що накладаються, засклені стрічки,
 * штрихування тіней, допоміжні лінії до точок сходу й людина для масштабу. Графічний елемент
 * секції. Колір бере з тексту (`ink-on-accent`), прогалини заливає `accent`; лише оформлення.
 */
function HouseDrawing() {
  return (
    <svg
      viewBox="0 0 400 520"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className="pointer-events-none h-auto w-full text-ink-on-accent"
    >
      {/* Горизонт і допоміжні лінії до точок сходу */}
      <g strokeOpacity="0.28">
        <path d={`M0 ${HORIZON}H400`} strokeDasharray="10 4 2 4" />
        <path d={guides} />
        <path d="M-200 340L0 440M-200 340L0 500M-200 340L70 520M620 340L400 450M620 340L400 505M620 340L300 520" />
        <path d="M190 395L400 425M190 395L0 419" strokeOpacity="0.8" />
      </g>

      {/* Верхній об'єм */}
      <g className="fill-accent" strokeWidth="1.4">
        <path d={polygon(upperLeft, FULL)} />
        <path d={polygon(upperRight, FULL)} />
      </g>
      <path d={hatch(upperLeft, 0.12, 0.92, 0.08, 0.04, 0.96)} strokeOpacity="0.55" />
      <path
        d={polygon(upperRight, [
          [0.12, 0.28],
          [0.62, 0.28],
          [0.62, 0.82],
          [0.12, 0.82],
        ])}
        strokeOpacity="0.9"
      />
      <path
        d={segments(upperRight, [
          [0.37, 0.28, 0.37, 0.82],
          [0.12, 0.55, 0.62, 0.55],
        ])}
        strokeOpacity="0.5"
      />

      {/* Середній об'єм */}
      <g className="fill-accent" strokeWidth="1.4">
        <path d={polygon(middleLeft, FULL)} />
        <path d={polygon(middleRight, FULL)} />
      </g>
      <path d={hatch(middleLeft, 0.05, 0.6, 0.06, 0.05, 0.95)} strokeOpacity="0.55" />
      <path
        d={polygon(middleRight, [
          [0.08, 0.22],
          [0.92, 0.22],
          [0.92, 0.7],
          [0.08, 0.7],
        ])}
        strokeOpacity="0.9"
      />
      <path
        d={segments(middleRight, [
          [0.3, 0.22, 0.3, 0.7],
          [0.5, 0.22, 0.5, 0.7],
          [0.7, 0.22, 0.7, 0.7],
        ])}
        strokeOpacity="0.5"
      />

      {/* Нижній об'єм: суцільне засклення ліворуч, вхід праворуч */}
      <g className="fill-accent" strokeWidth="1.4">
        <path d={polygon(lowerLeft, FULL)} />
        <path d={polygon(lowerRight, FULL)} />
      </g>
      <path
        d={polygon(lowerLeft, [
          [0.1, 0.18],
          [0.92, 0.18],
          [0.92, 0.7],
          [0.1, 0.7],
        ])}
        strokeOpacity="0.9"
      />
      <path
        d={segments(lowerLeft, [
          [0.24, 0.18, 0.24, 0.7],
          [0.38, 0.18, 0.38, 0.7],
          [0.52, 0.18, 0.52, 0.7],
          [0.66, 0.18, 0.66, 0.7],
          [0.8, 0.18, 0.8, 0.7],
          [0.1, 0.44, 0.92, 0.44],
        ])}
        strokeOpacity="0.5"
      />
      <path d={hatch(lowerRight, 0.55, 1, 0.06, 0.02, 0.98)} strokeOpacity="0.45" />
      <path
        d={polygon(lowerRight, [
          [0.3, 0],
          [0.5, 0],
          [0.5, 0.78],
          [0.3, 0.78],
        ])}
        strokeOpacity="0.9"
      />

      {/* Земля й людина для масштабу */}
      <path d="M96 436L170 442M260 410L360 396M300 470L396 450" strokeOpacity="0.5" />
      <circle cx="150" cy="397" r="5" className="fill-accent" />
      <path d="M150 402V428M150 408L142 424M150 408L158 422M150 428L144 452M150 428L158 450" />

      {/* Розмірна лінія й вузли */}
      <g strokeOpacity="0.8">
        <path d="M376 120V400M370 120H382M370 400H382" />
        <path d="M376 120L373 128M376 120L379 128M376 400L373 392M376 400L379 392" />
      </g>
      <g>
        <circle cx={UPPER.edge} cy={UPPER.top} r="3" fill="currentColor" />
        <circle cx={LOWER.edge} cy={LOWER.bottom} r="3" fill="currentColor" />
        <circle cx="28" cy="70" r="10" strokeOpacity="0.7" />
      </g>
      <path d="M130 56H150M140 46V66M338 470H358M348 460V480" strokeOpacity="0.6" />
      <g stroke="none" fill="currentColor" className="font-body" fontSize="11">
        <text x="383" y="264" transform="rotate(-90 383 264)">9 600</text>
        <text x="24" y="74">А</text>
        <text x="196" y="414">±0,00</text>
      </g>
    </svg>
  );
}

/**
 * Секція «Contact» (`id="contact"`): ліворуч заголовок з коротким описом і креслення будинку
 * внизу, праворуч форма. До 900px усе в одну колонку: текст, форма, креслення.
 */
export function Contact({ title, description, form, action, more }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-accent py-section text-ink-on-accent page-px"
    >
      <div className="mx-auto grid w-full max-w-page grid-cols-1 gap-8 tablet:grid-cols-12 tablet:gap-x-6">
        <div className="flex flex-col items-start gap-6 tablet:col-span-5 tablet:row-start-1">
          <h2
            id="contact-title"
            data-reveal="title"
            className="m-0 font-body text-display-sm text-ink-on-accent desktop:text-display"
          >
            <IntroWords text={title} />
          </h2>
          <p data-reveal="up" className="m-0 font-body text-lead text-ink-on-accent">{description}</p>
        </div>
        <div className="tablet:col-span-6 tablet:col-start-7 tablet:row-span-2 tablet:row-start-1 tablet:self-center">
          {/* Темна картка на світлому фоні: поля й кнопка лишаються у своїх кольорах */}
          <div data-reveal="up" className="flex flex-col gap-6 rounded-card bg-canvas p-6 text-ink tablet:p-8">
            <ContactForm texts={form} action={action} />
            <p className="m-0 font-body text-body text-ink-muted">
              {more.before}
              <Link
                href={more.href}
                className="rounded-control py-3 text-ink underline underline-offset-4 outline-offset-4 outline-accent hover:no-underline focus-visible:outline-2"
              >
                {more.link}
              </Link>
              {more.after}
            </p>
          </div>
        </div>
        <div data-reveal="line" className="tablet:col-span-5 tablet:row-start-2 tablet:self-end tablet:w-4/5">
          <HouseDrawing />
        </div>
      </div>
    </section>
  );
}
