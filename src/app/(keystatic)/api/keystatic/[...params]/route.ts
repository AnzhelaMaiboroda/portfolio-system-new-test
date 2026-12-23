import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../../keystatic.config";

const handler = makeRouteHandler({ config });

// У локальному режимі API не має входу: на опублікованому сайті він віддав би будь-кому файли проєкту,
// зокрема чернетки кейсів. Тому поза розробкою його немає.
const closed = config.storage.kind === "local" && process.env.NODE_ENV === "production";
const notFound = () => new Response("Not found", { status: 404 });

export const GET = closed ? notFound : handler.GET;
export const POST = closed ? notFound : handler.POST;
