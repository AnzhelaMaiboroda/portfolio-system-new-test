"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import {
  CONTACT_TRAP_FIELD,
  MESSAGE_MAX,
  initialContactState,
  type ContactErrorTexts,
  type ContactField,
  type ContactFormState,
} from "./contact-validation";

export interface ContactTexts {
  formTitle: string;
  formSubtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  messageHint: string;
  /** Слово після «N / 1000» у лічильнику («символів»). */
  counter: string;
  counterLimit: string;
  submit: string;
  sending: string;
  errorPrefix: string;
  errors: ContactErrorTexts;
  /** Повідомлення над формою, якщо лист не вдалося надіслати. */
  failure: string;
  successTitle: string;
  successText: string;
  another: string;
  trapLabel: string;
}

export interface ContactFormProps {
  texts: ContactTexts;
  /** Серверна функція форми (`useActionState`): отримує попередній стан і дані форми. */
  action: (previous: ContactFormState, formData: FormData) => Promise<ContactFormState>;
}

const FIELD_IDS: Record<ContactField, string> = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
};
const FIELD_ORDER: ContactField[] = ["name", "email", "message"];

const focusRing = "outline-offset-4 outline-accent focus-visible:outline-2";

function ContactFormSession({
  texts,
  action,
  onReset,
}: ContactFormProps & { onReset: () => void }) {
  const [state, formAction, pending] = useActionState(action, initialContactState);
  // Керовані поля: React 19 скидає некеровані поля після action, а введене стирати не можна
  const [values, setValues] = useState<Record<ContactField, string>>({
    name: "",
    email: "",
    message: "",
  });
  const failureRef = useRef<HTMLDivElement>(null);
  const sendingRef = useRef(false);

  useEffect(() => {
    // Помилки показуються лише під полями; фокус переходить на перше поле з помилкою
    if (state.status === "error") {
      const first = FIELD_ORDER.find((field) => state.errors[field]);
      if (first) document.getElementById(FIELD_IDS[first])?.focus();
    }
    if (state.status === "failed") failureRef.current?.focus();
  }, [state]);

  useEffect(() => {
    if (!pending) sendingRef.current = false;
  }, [pending]);

  const change = (field: ContactField) => (event: { target: { value: string } }) =>
    setValues((current) => ({ ...current, [field]: event.target.value }));

  // Повторне натискання під час надсилання не відправляє форму вдруге
  const guard = (event: FormEvent<HTMLFormElement>) => {
    if (pending || sendingRef.current) {
      event.preventDefault();
      return;
    }
    sendingRef.current = true;
  };

  const success = state.status === "success";
  const length = values.message.length;

  return (
    <div>
      {/* Контейнер є завжди, текст підставляється після надсилання */}
      <div role="status">
        {success && (
          <div className="flex flex-col items-center gap-4 text-center">
            <h3 className="m-0 font-display text-heading-sm text-ink">{texts.successTitle}</h3>
            <p className="m-0 font-body text-body text-ink">{texts.successText}</p>
          </div>
        )}
      </div>

      {success ? (
        <div className="flex justify-center pt-8">
          <Button variant="secondary" onClick={onReset}>
            {texts.another}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="m-0 font-display text-heading-sm text-ink">{texts.formTitle}</h3>
            <p className="m-0 font-body text-body text-ink-muted">{texts.formSubtitle}</p>
          </div>

          <form action={formAction} onSubmit={guard} noValidate className="flex flex-col gap-6">
            {state.status === "failed" && (
              <div
                ref={failureRef}
                tabIndex={-1}
                role="alert"
                className={`rounded-card border border-danger p-4 font-body text-body text-danger ${focusRing}`}
              >
                <span className="sr-only">{texts.errorPrefix} </span>
                {texts.failure}
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
              <FormField
                id={FIELD_IDS.name}
                name="name"
                label={texts.nameLabel}
                placeholder={texts.namePlaceholder}
                autoComplete="name"
                value={values.name}
                onChange={change("name")}
                error={state.errors.name}
                errorPrefix={texts.errorPrefix}
              />
              <FormField
                id={FIELD_IDS.email}
                name="email"
                type="email"
                label={texts.emailLabel}
                placeholder={texts.emailPlaceholder}
                autoComplete="email"
                value={values.email}
                onChange={change("email")}
                error={state.errors.email}
                errorPrefix={texts.errorPrefix}
              />
            </div>

            <FormField
              id={FIELD_IDS.message}
              name="message"
              multiline
              label={texts.messageLabel}
              placeholder={texts.messagePlaceholder}
              value={values.message}
              onChange={change("message")}
              error={state.errors.message}
              errorPrefix={texts.errorPrefix}
              hint={texts.messageHint}
              aside={
                <p
                  className={`m-0 font-body text-caption ${
                    length > MESSAGE_MAX ? "text-danger" : "text-ink-muted"
                  }`}
                >
                  {length === MESSAGE_MAX
                    ? texts.counterLimit
                    : `${length} / ${MESSAGE_MAX} ${texts.counter}`}
                </p>
              }
            />

            {/* Пастка для ботів: поза екраном, поза Tab і прихована від скрінрідерів */}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-trap">{texts.trapLabel}</label>
              <input
                id="contact-trap"
                name={CONTACT_TRAP_FIELD}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </div>

            <div className="flex flex-col tablet:items-start">
              <Button type="submit" disabled={pending} className="w-full tablet:w-auto">
                {pending ? texts.sending : texts.submit}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

/** Форма заявки. Кнопка «ще одне повідомлення» створює форму заново (порожню). */
export function ContactForm(props: ContactFormProps) {
  const [session, setSession] = useState(0);

  useEffect(() => {
    if (session > 0) document.getElementById(FIELD_IDS.name)?.focus();
  }, [session]);

  return (
    <ContactFormSession
      key={session}
      {...props}
      onReset={() => setSession((current) => current + 1)}
    />
  );
}
