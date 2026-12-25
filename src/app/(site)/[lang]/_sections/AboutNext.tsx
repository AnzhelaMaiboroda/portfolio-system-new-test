import { Button } from "@/components/Button";

export interface AboutNextProps {
  /** Назва блоку (h2): видимого заголовка немає, тому вона лише для читача екрана. */
  title: string;
  /** Що шукаю й у якому форматі працюю. */
  text: string;
  /** Підпис кнопки. */
  ctaLabel: string;
  /** Куди веде кнопка: адреса з мовою, наприклад `/uk#contact`. */
  ctaHref: string;
  /** Рядок під кнопкою. */
  reply: string;
}

/**
 * Останній блок сторінки «Про мене» на фоні `canvas`: текст і одна кнопка `primary` до форми заявки на
 * головній (видимого заголовка немає, h2 лише для читача екрана). Від 901px текст ліворуч (8 з 12 колонок, від 1121px 6), кнопка праворуч; до 900px усе
 * в одну колонку, кнопка в свою ширину ліворуч.
 */
export function AboutNext({ title, text, ctaLabel, ctaHref, reply }: AboutNextProps) {
  return (
    <section
      id="about-next"
      aria-labelledby="about-next-title"
      className="bg-canvas py-section text-ink page-px"
    >
      <div className="mx-auto grid w-full max-w-page grid-cols-1 gap-8 tablet:grid-cols-12 tablet:items-end tablet:gap-x-6">
        <div className="flex flex-col gap-4 tablet:col-span-8 desktop:col-span-6">
          <h2 id="about-next-title" className="sr-only">
            {title}
          </h2>
          <p data-reveal="up" className="m-0 font-body text-caption text-ink">{text}</p>
        </div>
        <div data-reveal="up" className="flex flex-col items-start gap-3 tablet:col-span-4 tablet:col-start-9">
          <Button href={ctaHref} size="lg">
            {ctaLabel}
          </Button>
          <p className="m-0 font-body text-caption text-ink-muted">{reply}</p>
        </div>
      </div>
    </section>
  );
}
