// Адреси картинок у превʼю. Без серверного коду: потрібно й компонентам.
const route = "/api/preview/image";

export const previewImageUrl = (src: string) => `${route}?path=${encodeURIComponent(src)}`;

/** Такі картинки не можна пропускати через оптимізацію Next.js: вона не передає cookies. */
export const isPreviewImage = (src: unknown) => typeof src === "string" && src.startsWith(`${route}?`);
