"use server";

import { Resend } from "resend";
import { defaultLocale, getDictionary, hasLocale } from "@/i18n/dictionaries";
import {
  CONTACT_TRAP_FIELD,
  validateContact,
  type ContactFormState,
} from "./_sections/contact-validation";

const FROM = "Портфоліо <onboarding@resend.dev>";
const TO = "anzhela02994@gmail.com";

const text = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
};

/**
 * Серверна функція форми заявки (`lang` підставляється через `bind`).
 * Перевіряє пастку й поля, потім надсилає лист через Resend. Будь-який збій
 * (немає ключа, виняток, помилка у відповіді Resend) обробляється однаково:
 * успіх не показується, помилка йде в `console.error` без ключа.
 */
export async function submitContact(
  lang: string,
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Пастка заповнена: відповідаємо як на успіх, але нічого не робимо
  if (text(formData, CONTACT_TRAP_FIELD).trim() !== "") {
    return { status: "success", errors: {} };
  }

  const { errors: texts } = getDictionary(hasLocale(lang) ? lang : defaultLocale).contact;
  const values = {
    name: text(formData, "name").trim(),
    email: text(formData, "email").trim(),
    message: text(formData, "message").trim(),
  };
  const errors = validateContact(values, texts);
  if (Object.keys(errors).length > 0) return { status: "error", errors };

  try {
    // Клієнт створюється тут, не на рівні файлу; без ключа конструктор кидає виняток
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: values.email,
      subject: `Заявка з сайту від ${values.name.replace(/\s+/g, " ")}`,
      text: `Ім'я: ${values.name}
Пошта: ${values.email}

Повідомлення:
${values.message}`,
    });
    if (error) {
      console.error("[contact] Resend error:", error.name, error.message);
      return { status: "failed", errors: {} };
    }
  } catch (caught) {
    console.error(
      "[contact] Send failed:",
      caught instanceof Error ? `${caught.name}: ${caught.message}` : "unknown error",
    );
    return { status: "failed", errors: {} };
  }

  return { status: "success", errors: {} };
}
