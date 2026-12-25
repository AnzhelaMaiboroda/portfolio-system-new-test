import Image, { type StaticImageData } from "next/image";
import { IntroWords } from "../_animations/IntroWords";

export interface ContactIntroProps {
  /** Заголовок сторінки (h1). */
  title: string;
  /** Рядок під заголовком. */
  subtitle: string;
  /** Широке фото над карткою, імпортоване з теки `assets`. */
  image: StaticImageData;
  /** Опис фото для читача екрана. */
  imageAlt: string;
}

/**
 * Перший блок сторінки «Контакти» (`id="contact-intro"`) на фоні `canvas`: широке фото, на його нижній
 * край накладається картка `surface` із заголовком h1 і підзаголовком по центру. Від 901px картка вужча
 * (2/3 ширини контенту), до 900px на всю ширину. Фото до 900px обрізається до `aspect-cover`, від
 * 901px показується у своїх пропорціях.
 */
export function ContactIntro({ title, subtitle, image, imageAlt }: ContactIntroProps) {
  return (
    <section
      id="contact-intro"
      aria-labelledby="contact-intro-title"
      className="bg-canvas pt-section text-ink page-px"
    >
      <div className="mx-auto flex w-full max-w-page flex-col">
        <Image
          data-intro="media"
          src={image}
          alt={imageAlt}
          sizes="(min-width: 1121px) 1320px, 100vw"
          priority
          className="aspect-cover h-auto w-full rounded-card object-cover tablet:aspect-auto"
        />
        <div data-intro="card" className="relative -mt-8 flex flex-col gap-4 rounded-card bg-surface p-6 text-center tablet:mx-auto tablet:w-2/3 tablet:p-8">
          <h1
            id="contact-intro-title"
            data-intro="title"
            className="m-0 font-body text-display-sm text-ink desktop:text-display"
          >
            <IntroWords text={title} />
          </h1>
          <p data-intro="text" className="m-0 font-body text-lead text-ink">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
