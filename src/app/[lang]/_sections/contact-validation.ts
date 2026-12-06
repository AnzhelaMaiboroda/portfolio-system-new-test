// Спільні перевірки форми заявки: їх викликає серверна функція, клієнт нічого не перевіряє сам.

export const MESSAGE_MAX = 1000;
/** Назва поля-пастки для ботів: нейтральна, не схожа на жодне поле контактів. */
export const CONTACT_TRAP_FIELD = "entry_code";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactField = "name" | "email" | "message";
export type ContactErrors = Partial<Record<ContactField, string>>;

export interface ContactErrorTexts {
  nameEmpty: string;
  emailEmpty: string;
  emailInvalid: string;
  messageEmpty: string;
  messageTooLong: string;
}

/**
 * Стан форми: після успіху форма зникає, після помилок перевірки показуються зведення
 * й підписи біля полів, після збою надсилання (`failed`) над формою стоїть повідомлення.
 */
export interface ContactFormState {
  status: "idle" | "error" | "failed" | "success";
  errors: ContactErrors;
}

export const initialContactState: ContactFormState = { status: "idle", errors: {} };

/** Перевіряє значення без пробілів на початку й у кінці. Повертає лише поля з помилками. */
export function validateContact(
  values: Record<ContactField, string>,
  texts: ContactErrorTexts,
): ContactErrors {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = texts.nameEmpty;

  if (!email) errors.email = texts.emailEmpty;
  else if (!EMAIL_PATTERN.test(email)) errors.email = texts.emailInvalid;

  if (!message) errors.message = texts.messageEmpty;
  else if (message.length > MESSAGE_MAX) errors.message = texts.messageTooLong;

  return errors;
}
