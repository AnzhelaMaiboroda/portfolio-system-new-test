import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../../keystatic.config";

// Обробник створюється при першому запиті: у GitHub-режимі поза розробкою без змінних
// KEYSTATIC_* він кидає помилку, і збірка падала б ще до того, як їх додано.
let handler: ReturnType<typeof makeRouteHandler> | undefined;
const getHandler = () => (handler ??= makeRouteHandler({ config }));

// У локальному режимі API не має входу: на опублікованому сайті він віддав би будь-кому файли проєкту,
// зокрема чернетки кейсів. Тому поза розробкою його немає.
const closed = config.storage.kind === "local" && process.env.NODE_ENV === "production";
const notFound = () => new Response("Not found", { status: 404 });

export const GET = (request: Request) => (closed ? notFound() : getHandler().GET(request));
export const POST = (request: Request) => (closed ? notFound() : getHandler().POST(request));
