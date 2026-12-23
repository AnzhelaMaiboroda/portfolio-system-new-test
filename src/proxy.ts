import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "./i18n/dictionaries";

// Якщо в адресі немає мови, переспрямовуємо на /uk або /en за мовою браузера
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  const preferred = request.headers.get("accept-language")?.toLowerCase() ?? "";
  const locale = preferred.startsWith("uk") ? "uk" : preferred ? "en" : defaultLocale;
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Усі шляхи, крім службових (_next, storybook, адмінка keystatic та її API, превʼю чернеток, файли зі статикою, наприклад favicon.ico)
  matcher: ["/((?!_next|storybook(?:/|$)|keystatic(?:/|$)|api/keystatic(?:/|$)|api/preview(?:/|$)|.*\\..*).*)"],
};
