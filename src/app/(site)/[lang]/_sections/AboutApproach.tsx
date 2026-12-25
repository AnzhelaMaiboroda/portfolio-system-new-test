import { IntroWords } from "../_animations/IntroWords";

export interface AboutApproachProps {
  /** Заголовок блоку (h2). */
  title: string;
  /** Вступний рядок під заголовком. */
  intro: string;
  /** Підпис списку етапів для читача екрана. */
  stepsLabel: string;
  /** Етапи шляху: назва й пояснення. */
  steps: { title: string; text: string }[];
  /** Рядок під етапами. */
  note: string;
}

/**
 * Блок «Цифровий продукт як будівля» на фоні `canvas`: заголовок, вступ, три пронумеровані етапи (вхід,
 * повороти й паузи, вихід) і рядок під ними. Ліній і декору немає. Від 901px етапи в три колонки
 * (3 з 12 колонок по 4), до 900px одна під одною.
 */
export function AboutApproach({ title, intro, stepsLabel, steps, note }: AboutApproachProps) {
  return (
    <section
      id="about-approach"
      aria-labelledby="about-approach-title"
      className="bg-canvas py-section text-ink page-px"
    >
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h2
            id="about-approach-title"
            data-reveal="title"
            className="m-0 font-body text-display-sm text-ink desktop:text-display"
          >
            <IntroWords text={title} />
          </h2>
          <p data-reveal="up" className="m-0 font-body text-lead text-ink">{intro}</p>
        </div>

        <ol
          aria-label={stepsLabel}
          className="m-0 grid list-none grid-cols-1 gap-8 p-0 tablet:grid-cols-3 tablet:gap-6"
        >
          {steps.map((step, index) => (
            <li key={step.title} data-reveal="up" className="flex flex-col gap-2">
              <span aria-hidden="true" className="font-display text-subtitle text-ink-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="m-0 font-display text-subtitle text-ink">{step.title}</h3>
              <p className="m-0 font-body text-caption text-ink-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <p data-reveal="up" className="m-0 font-body text-caption text-ink-muted">{note}</p>
      </div>
    </section>
  );
}
