// Вхід у превʼю: сюди веде посилання з адмінки (previewUrl у keystatic.config.ts).
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getEditor } from "@/lib/preview";

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!/^[a-z0-9-]+$/.test(slug)) return new Response("Неправильна адреса превʼю.", { status: 400 });

  if (!(await getEditor())) {
    return new Response("Щоб відкрити превʼю, увійди в адмінку /keystatic і натисни посилання ще раз.", {
      status: 401,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  (await draftMode()).enable();
  redirect(`/uk/work/${slug}`);
}
