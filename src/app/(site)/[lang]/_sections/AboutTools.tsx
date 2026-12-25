import { IntroWords } from "../_animations/IntroWords";

export interface AboutToolsProps {
  /** Заголовок блоку (h2). */
  title: string;
  /** Інструменти: назва й для чого. */
  items: { name: string; text: string }[];
}

/**
 * Блок «Інструменти» сторінки «Про мене» на фоні `canvas`: заголовок і список. До 900px одна колонка,
 * від 901px три, від 1121px п'ять.
 */
export function AboutTools({ title, items }: AboutToolsProps) {
  return (
    <section id="about-tools" aria-labelledby="about-tools-title" className="bg-canvas py-section text-ink page-px">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <h2
          id="about-tools-title"
          data-reveal="title"
          className="m-0 font-body text-display-sm text-ink desktop:text-display"
        >
          <IntroWords text={title} />
        </h2>

        <ul className="m-0 grid list-none grid-cols-1 gap-8 p-0 tablet:grid-cols-3 tablet:gap-6 desktop:grid-cols-5">
          {items.map((item) => (
            <li key={item.name} data-reveal="up" className="flex flex-col gap-2">
              <h3 className="m-0 font-display text-subtitle text-ink">{item.name}</h3>
              <p className="m-0 font-body text-caption text-ink-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
