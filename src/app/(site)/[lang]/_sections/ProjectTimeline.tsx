import Image from "next/image";
import Link from "next/link";
import { TABLET_MIN } from "@/breakpoints";
import type { WorksItem } from "./Works";

/** Вузол на осі: коло з перехрестям, як точка прив'язки на кресленні. */
function Node() {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="size-3 shrink-0 fill-canvas stroke-line transition-colors duration-200 group-hover:fill-accent"
    >
      <circle cx="6" cy="6" r="4.5" />
      <path d="M6 0V3M6 9V12" />
    </svg>
  );
}

/** Позначка на кінцях осі. */
function AxisMark({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={`absolute left-0 size-8 -translate-x-1/2 text-line tablet:left-1/2 ${className}`}
    >
      <circle cx="16" cy="16" r="8" />
      <path d="M16 0V32M4 16H28" />
    </svg>
  );
}

/** Кутики навколо обкладинки, як межі кадру на кресленні. */
function Corners() {
  const corner = "pointer-events-none absolute size-3 border-line";
  return (
    <span aria-hidden="true">
      <span className={`${corner} -top-2 -left-2 border-t border-l`} />
      <span className={`${corner} -top-2 -right-2 border-t border-r`} />
      <span className={`${corner} -bottom-2 -left-2 border-b border-l`} />
      <span className={`${corner} -right-2 -bottom-2 border-r border-b`} />
    </span>
  );
}

/** Розмірна лінія із засічками під обкладинкою. */
function DimensionLine() {
  return (
    <span aria-hidden="true" className="flex items-center pt-2 text-ink-muted">
      <span className="h-3 border-l border-current" />
      <span className="flex-1 border-t border-dashed border-current" />
      <span className="h-3 border-l border-current" />
    </span>
  );
}

/**
 * Зона кліку поверх тексту чи обкладинки. Для клавіатури й читача екрана посилання одне (назва),
 * тому ця копія прихована й не отримує фокус.
 */
function HitArea({ href }: { href: string }) {
  return <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0" />;
}

export interface ProjectTimelineProps {
  /** Проєкти в потрібному порядку. */
  items: WorksItem[];
  /** Рівень назви проєкту: 2 на сторінці `/work`, 3 у блоці головної. */
  itemHeadingLevel: 2 | 3;
}

/**
 * Проєкти вздовж осі: від 901px назва й факти по один бік лінії, обкладинка з описом по другий,
 * сторони чергуються. До 900px вісь ліворуч, усе в одну колонку. Клік і hover діють лише на тексті
 * та обкладинці, не на описі під нею й не на порожньому місці: тому `li` має `pointer-events-none`, а ці блоки `auto`.
 */
export function ProjectTimeline({ items, itemHeadingLevel }: ProjectTimelineProps) {
  const Heading = itemHeadingLevel === 2 ? "h2" : "h3";
  return (
    <div className="relative py-8">
      <span data-draw-down aria-hidden="true" className="absolute inset-y-0 left-0 border-l border-line tablet:left-1/2" />
      <AxisMark className="top-0" />
      <AxisMark className="bottom-0" />

      <ol className="m-0 flex list-none flex-col gap-gutter p-0 tablet:gap-section">
        {items.map((item, index) => {
          // 1-й, 3-й…: факти ліворуч від осі; 2-й, 4-й…: праворуч
          const labelLeft = index % 2 === 0;
          return (
            <li
              key={item.href}
              lang={item.lang}
              // Увесь проєкт виходить однією карткою, по черзі з сусідніми (Reveal)
              data-reveal="card"
              className="group pointer-events-none relative grid grid-cols-1 items-start gap-4 rounded-card py-8 outline-2 outline-offset-4 outline-transparent transition-colors duration-200 ease-out has-focus-visible:outline-accent motion-reduce:transition-none tablet:grid-cols-2 tablet:gap-0"
            >
              <div
                className={`flex min-w-0 items-start gap-2 ${labelLeft ? "tablet:flex-row-reverse tablet:text-right" : "tablet:order-last"}`}
              >
                <span aria-hidden="true" className="flex h-8 shrink-0 items-center">
                  <span className={`w-3 border-t border-line tablet:w-8 ${labelLeft ? "tablet:order-last" : ""}`} />
                  <Node />
                </span>
                <div
                  className={`pointer-events-auto relative flex min-w-0 flex-col gap-2 break-words ${labelLeft ? "items-start tablet:items-end" : "items-start"}`}
                >
                  <Heading className="m-0 font-body text-lead text-ink">
                    <Link
                      href={item.href}
                      className="decoration-accent decoration-2 underline-offset-8 outline-none group-hover:underline"
                    >
                      {item.title}
                    </Link>
                  </Heading>
                  <p className="m-0 font-display text-subtitle text-ink-muted">{item.year}</p>
                  <p className="m-0 font-body text-caption text-ink">{item.authorRole}</p>
                  <ul className={`m-0 flex list-none flex-wrap gap-2 p-0 ${labelLeft ? "tablet:justify-end" : ""}`}>
                    {item.tags?.map((tag) => (
                      <li key={tag} className="rounded-control border border-line px-2 font-body text-caption text-ink">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <span aria-hidden="true" className="font-display text-display-sm text-ink-muted desktop:text-display">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <HitArea href={item.href} />
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-4 pr-2 pl-8 transition duration-150 ease-out group-active:opacity-80 motion-reduce:transition-none tablet:px-8 desktop:px-gutter">
                <span className="relative block">
                  <span className="pointer-events-auto relative isolate block w-full overflow-hidden rounded-card">
                    <span className="block will-change-transform transition duration-300 ease-out motion-reduce:transition-none motion-safe:group-hover:scale-105 motion-safe:group-has-focus-visible:scale-105 motion-safe:group-active:scale-100">
                    <Image
                      src={item.image}
                      alt={item.imageAlt ?? ""}
                      width={item.image.width}
                      height={item.image.height}
                      sizes={`(min-width: ${TABLET_MIN}px) 50vw, 100vw`}
                      // Обкладинка у власних пропорціях: у рамці 16:9 зрізалися краї разом з текстом на картинці
                      className="block h-auto w-full"
                    />
                    </span>
                    <HitArea href={item.href} />
                  </span>
                  <Corners />
                </span>
                <DimensionLine />
                <p className="m-0 font-body text-caption text-ink-muted">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
