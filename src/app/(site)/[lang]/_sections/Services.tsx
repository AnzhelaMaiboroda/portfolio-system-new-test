import Image, { type StaticImageData } from "next/image";
import { TABLET_MIN } from "@/breakpoints";
import { IntroWords } from "../_animations/IntroWords";

export interface ServiceItem {
  /** Назва послуги. */
  title: string;
  /** Пояснення простими словами. */
  description: string;
  /** Картинка праворуч, імпортована з теки `assets`. Декоративна. */
  image: StaticImageData;
}

export interface ServicesProps {
  /** Заголовок секції. */
  title: string;
  /** Вступне речення під заголовком. */
  intro: string;
  /** Послуги по порядку: номери 01, 02… ставляться самі. */
  items: ServiceItem[];
  /** Речення із закликом під списком. */
  ctaText: string;
  /** Куди веде заклик зі стрілкою (якір форми заявки). */
  ctaHref: string;
}

/* Геометрія креслення: кутове ребро будинку й краї двох фасадів у перспективі */
const CORNER_X = 420;
const LEFT_X = 200;
const RIGHT_X = 650;
/** Лінії поверхів: висота на куті, на лівому краю, на правому краю. */
const LEVELS = [
  [95, 250, 175],
  [115, 266, 192],
  [215, 330, 262],
  [228, 340, 273],
  [325, 400, 350],
  [340, 412, 362],
  [440, 462, 445],
] as const;
/** Скляні смуги між перекриттями: індекси верхньої та нижньої ліній. */
const GLAZING = [
  [1, 2],
  [3, 4],
  [5, 6],
] as const;
const MULLIONS = [0.18, 0.36, 0.54, 0.72, 0.88];

/** Точка на лінії поверху: `t` від 0 (кут) до 1 (край фасаду). */
function point(level: number, t: number, side: "left" | "right") {
  const [corner, left, right] = LEVELS[level];
  const x = CORNER_X + ((side === "left" ? LEFT_X : RIGHT_X) - CORNER_X) * t;
  const y = corner + ((side === "left" ? left : right) - corner) * t;
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
}

const SIDES = ["left", "right"] as const;

const slabs = SIDES.flatMap((side) =>
  LEVELS.map((_, level) => `M${point(level, 0, side)}L${point(level, 1, side)}`),
).join("");

const mullions = SIDES.flatMap((side) =>
  GLAZING.flatMap(([top, bottom]) =>
    MULLIONS.map((t) => `M${point(top, t, side)}L${point(bottom, t, side)}`),
  ),
).join("");

const transoms = SIDES.flatMap((side) =>
  GLAZING.map(([top, bottom]) => {
    const [a, b] = [LEVELS[top], LEVELS[bottom]];
    const end = side === "left" ? 1 : 2;
    const x = side === "left" ? LEFT_X : RIGHT_X;
    return `M${CORNER_X} ${a[0] + (b[0] - a[0]) * 0.3}L${x} ${a[end] + (b[end] - a[end]) * 0.3}`;
  }),
).join("");

/** Будинок як архітектурне креслення: графічний елемент секції. Колір бере з тексту. */
function BuildingDrawing() {
  return (
    <svg
      viewBox="0 0 700 480"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className="pointer-events-none h-auto w-full text-ink-muted"
    >
      {/* Допоміжні осі, кола побудови й продовження ліній до точок сходу */}
      <g strokeOpacity="0.25">
        <path d="M80 330H700M110 60H700M200 10V480M420 0V480M650 30V480M95 120V480" />
        <path d="M420 95L40 363M420 95L700 188M420 440L60 480M420 95L420 0M200 250L700 20" />
        <circle cx="300" cy="190" r="160" />
        <circle cx="420" cy="95" r="70" strokeDasharray="6 4" />
        <path d="M95 480A325 325 0 0 1 420 40H700" />
      </g>
      {/* Каркас: перекриття, дах, ребра */}
      <g strokeOpacity="0.9" strokeWidth="1.5">
        <path d={slabs} />
        <path d={`M${CORNER_X} 95V480M${LEFT_X} 250V480M${RIGHT_X} 175V480`} />
        <path d="M200 250L200 238L420 78L650 160V175M420 78V95" />
      </g>
      {/* Скління */}
      <path d={mullions} strokeOpacity="0.55" />
      <path d={transoms} strokeOpacity="0.3" strokeDasharray="3 3" />
      {/* Дерево: умовне позначення, як на фасадному кресленні */}
      <g strokeOpacity="0.6">
        <circle cx="620" cy="330" r="56" strokeDasharray="2 4" />
        <circle cx="652" cy="290" r="36" />
        <circle cx="590" cy="372" r="30" />
        <path d="M620 480V330M620 400L592 372M620 370L650 292M620 345L602 305" />
      </g>
      {/* Розмірні лінії, вузли й позначки */}
      <g strokeOpacity="0.7">
        <path d="M150 250V440M144 250H156M144 340H156M144 440H156" />
        <path d="M200 40H650M200 34V46M420 34V46M650 34V46" />
        <circle cx="420" cy="95" r="4" />
        <circle cx="200" cy="250" r="4" />
        <circle cx="650" cy="175" r="4" />
        <circle cx="95" cy="104" r="14" />
        <path d="M105 114L150 150H176" />
      </g>
      <g stroke="none" fill="currentColor" className="font-body" fontSize="11">
        <text x="288" y="32">8 400</text>
        <text x="514" y="32">9 000</text>
        <text x="142" y="312" transform="rotate(-90 142 312)">6 600</text>
        <text x="91" y="108">А</text>
        <text x="430" y="68">+10,20</text>
        <text x="156" y="468">±0,00</text>
      </g>
    </svg>
  );
}

/**
 * Стрілка вниз, намальована пензлем: стебло звужується догори й злегка вигинається, вістря з двох
 * різких мазків. Заливка кольору `line`, тонкі прожилки імітують сухий пензель. Лише оформлення.
 */
function RouteArrow() {
  return (
    <svg
      viewBox="0 0 60 100"
      aria-hidden="true"
      className="h-section w-auto text-line"
    >
      <g fill="currentColor">
        <path d="M20.5 3C22 28 29 54 29.5 88L36 88.5C36 54 28 28 24.5 3.5Z" />
        <path d="M33 98C25 90 15 80 9.5 73.5L13.5 69.5C21 76 29 84 36.5 93.5Z" />
        <path d="M33 98C38 88 46 77 53.5 68.5L49 65.5C41 74 34 83 29.5 93Z" />
      </g>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeOpacity="0.55" strokeWidth="0.7">
        <path d="M23 14C25 38 30.5 58 31 82" />
        <path d="M26.5 30C27.5 48 32 66 33 86" />
        <path d="M17 78L30 92M46 74L35 90" />
      </g>
    </svg>
  );
}

/**
 * Секція «Послуги» («маршрут»): зверху креслення будинку ліворуч і
 * заголовок зі вступом праворуч, далі пронумеровані рядки (номер, лінія, назва з
 * поясненням, картинка), унизу заклик з намальованою пензлем стрілкою вниз, що веде до форми. До 900px усе в одну колонку.
 */
export function Services({
  title,
  intro,
  items,
  ctaText,
  ctaHref,
}: ServicesProps) {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-canvas py-section text-ink">
      <div className="mx-auto w-full max-w-page">
        <div data-reveal="rule" className="draw-bottom grid grid-cols-1 tablet:grid-cols-2">
          <div className="flex flex-col items-start justify-center gap-6 page-px pb-8">
            <h2
              id="services-title"
              data-reveal="title"
              className="m-0 font-body text-display-sm text-ink desktop:text-display"
            >
              <IntroWords text={title} />
            </h2>
            <p data-reveal="up" className="m-0 font-body text-lead text-ink">{intro}</p>
          </div>
          <div data-reveal="line" className="flex items-end tablet:order-first">
            <BuildingDrawing />
          </div>
        </div>

        <div className="page-px pt-8">
          <ol className="m-0 list-none p-0">
            {items.map((item, index) => (
              <li
                key={item.title}
                data-reveal="up"
                className="draw-bottom grid grid-cols-1 gap-4 py-6 tablet:grid-cols-12 tablet:items-center tablet:gap-6"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-display-sm text-ink-muted tablet:col-span-2"
                >
                  {String(index + 1).padStart(2, "0")}.
                </span>
                <div className="flex flex-col gap-2 tablet:col-span-6 tablet:border-l tablet:border-line tablet:pl-6">
                  <h3 className="m-0 font-display text-subtitle text-ink">{item.title}</h3>
                  <p className="m-0 font-body text-caption text-ink-muted">{item.description}</p>
                </div>
                <div data-reveal="photo" data-parallax className="overflow-hidden tablet:col-span-4">
                  <Image
                    src={item.image}
                    alt=""
                    sizes={`(min-width: ${TABLET_MIN}px) 33vw, 100vw`}
                    className="h-auto w-full"
                  />
                </div>
              </li>
            ))}
          </ol>

          <div data-reveal="up" className="flex justify-center pt-8">
            <a
              href={ctaHref}
              className="flex min-h-touch flex-col items-center gap-4 rounded-control p-2 text-center font-display text-subtitle text-ink outline-offset-4 outline-accent transition-colors duration-200 hover:text-ink-muted focus-visible:outline-2"
            >
              {ctaText}
              <RouteArrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
