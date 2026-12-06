import { ContactForm, type ContactFormProps, type ContactTexts } from "./ContactForm";

export interface ContactProps {
  /** Заголовок секції. */
  title: string;
  /** Опис під заголовком. */
  description: string;
  /** Тексти форми. */
  form: ContactTexts;
  /** Серверна функція форми. */
  action: ContactFormProps["action"];
}

/**
 * Секція «Contact» (`id="contact"`): ліворуч заголовок з описом, праворуч форма заявки.
 * До 900px усе в одну колонку.
 */
export function Contact({ title, description, form, action }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-canvas py-section text-ink page-px"
    >
      <div className="mx-auto grid w-full max-w-page grid-cols-1 gap-8 tablet:grid-cols-12 tablet:gap-6">
        <div className="flex flex-col items-start gap-6 tablet:col-span-5">
          <h2
            id="contact-title"
            className="m-0 font-display text-display-sm text-ink uppercase desktop:text-display"
          >
            {title}
          </h2>
          <p className="m-0 font-body text-lead text-ink">{description}</p>
        </div>
        <div className="tablet:col-span-6 tablet:col-start-7">
          <ContactForm texts={form} action={action} />
        </div>
      </div>
    </section>
  );
}
