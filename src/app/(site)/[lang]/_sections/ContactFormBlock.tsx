import { ContactForm, type ContactFormProps, type ContactTexts } from "./ContactForm";
import { IntroWords } from "../_animations/IntroWords";

export interface ContactFormBlockProps {
  /** Заголовок ліворуч («Або напишіть тут»). */
  title: string;
  /** Тексти форми: ті самі, що в секції на головній. */
  form: ContactTexts;
  /** Серверна функція форми. */
  action: ContactFormProps["action"];
}

/**
 * Форма заявки на сторінці «Контакти» (`id="contact-form"`) на фоні `canvas`: та сама `ContactForm`, що
 * в секції `Contact` на головній, без змін. Від 901px заголовок ліворуч (5 з 12 колонок), форма праворуч
 * (6 колонок); до 900px одна колонка.
 */
export function ContactFormBlock({ title, form, action }: ContactFormBlockProps) {
  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-title"
      className="bg-canvas pb-section text-ink page-px"
    >
      <div className="mx-auto grid w-full max-w-page grid-cols-1 gap-8 tablet:grid-cols-12 tablet:gap-x-6">
        <h2
          id="contact-form-title"
          data-reveal="title"
          className="m-0 font-body text-display-sm text-ink tablet:col-span-5 desktop:text-display"
        >
          <IntroWords text={title} />
        </h2>
        <div data-reveal="up" className="tablet:col-span-6 tablet:col-start-7">
          <ContactForm texts={form} action={action} />
        </div>
      </div>
    </section>
  );
}
