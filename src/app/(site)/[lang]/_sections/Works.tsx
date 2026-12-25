import { Button } from "@/components/Button";
import { WorkCard, type WorkCardProps } from "@/components/WorkCard";
import { ProjectTimeline } from "./ProjectTimeline";
import { IntroWords } from "../_animations/IntroWords";

export type WorksItem = Pick<
  WorkCardProps,
  "href" | "title" | "description" | "image" | "imageAlt" | "authorRole" | "year" | "tags"
> & {
  /** Мова текстів проєкту, якщо вона не збігається з мовою сторінки. */
  lang?: string;
};

export interface WorksProps {
  /** Заголовок секції. */
  title: string;
  /** 1, коли це заголовок сторінки `/work`. */
  headingLevel?: 1 | 2;
  /** Вигляд: `timeline` (проєкти вздовж осі) або `grid` (сітка карток). */
  layout?: "timeline" | "grid";
  /** Проєкти в потрібному порядку. */
  items: WorksItem[];
  /** Текст, коли карток немає. */
  emptyText?: string;
  /** Кнопка під сіткою, наприклад на всі роботи. */
  more?: { label: string; href: string };
  /** Якір секції. */
  id?: string;
}

/** Блок проєктів: хронологія вздовж осі або сітка карток (одна колонка до 900px, дві від 901px, три від 1121px). */
export function Works({ title, headingLevel = 2, layout = "timeline", items, emptyText, more, id }: WorksProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section id={id} className="bg-canvas py-section text-ink page-px">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <Heading
          data-intro={headingLevel === 1 ? "title" : undefined}
          data-reveal={headingLevel === 1 ? undefined : "title"}
          className="m-0 font-body text-display-sm text-ink desktop:text-display"
        >
          <IntroWords text={title} />
        </Heading>
        {!items.length ? (
          <p data-intro={headingLevel === 1 ? "text" : undefined} className="m-0 font-body text-body text-ink-muted">{emptyText}</p>
        ) : layout === "timeline" ? (
          <ProjectTimeline items={items} itemHeadingLevel={headingLevel === 1 ? 2 : 3} />
        ) : (
          <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 tablet:grid-cols-2 desktop:grid-cols-3">
            {items.map(({ lang, ...item }) => (
              <li key={item.href} data-reveal="card" lang={lang} className="flex min-w-0">
                <WorkCard {...item} />
              </li>
            ))}
          </ul>
        )}
        {more ? (
          <div data-reveal="up" className="flex justify-center">
            <Button href={more.href} variant="secondary">
              {more.label}
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
