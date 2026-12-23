// Превʼю чернеток: хто може його бачити і звідки тоді брати кейси. Лише на сервері.
import { cookies, draftMode } from "next/headers";
import { cache } from "react";
import keystaticConfig from "../../keystatic.config";

/** Репозиторій у GitHub-режимі; `null` у локальному режимі (кейси це файли проєкту). */
export const repo = keystaticConfig.storage.kind === "github" ? (keystaticConfig.storage.repo as `${string}/${string}`) : null;

/** Чи має власник токена право писати в репозиторій. Питаємо GitHub: cookie можна підробити. */
const canPush = cache(async (token: string) => {
  const response = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) return false;
  const data = (await response.json()) as { permissions?: { push?: boolean } };
  return data.permissions?.push === true;
});

/**
 * Доступ редактора. У GitHub-режимі це токен, який Keystatic кладе в cookie після входу.
 * У локальному режимі входу немає, тому доступ є лише в розробці.
 */
export async function getEditor(): Promise<{ token: string } | { token: null } | null> {
  if (!repo) return process.env.NODE_ENV === "development" ? { token: null } : null;
  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  return token && (await canPush(token)) ? { token } : null;
}

/** Редактор у режимі превʼю; `null` для всіх інших. Cookies читаються лише в цьому режимі. */
export async function getPreview() {
  const { isEnabled } = await draftMode();
  return isEnabled ? getEditor() : null;
}

/** Свіжий файл із main, ще до деплою. */
export async function readRepoFile(file: string, token: string): Promise<Uint8Array<ArrayBuffer> | null> {
  const url = `https://api.github.com/repos/${repo}/contents/${file.split("/").map(encodeURIComponent).join("/")}`;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.raw+json" },
    cache: "no-store",
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub не віддав файл ${file}: ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}
