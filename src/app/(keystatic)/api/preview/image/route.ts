// Картинки кейсу в превʼю: нових ще немає на сайті до деплою, тому беремо їх з GitHub.
import { getPreview, readRepoFile } from "@/lib/preview";

const types: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
  svg: "image/svg+xml",
};

const notFound = () => new Response("Not found", { status: 404 });

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") ?? "";
  const preview = await getPreview();
  if (!preview?.token) return notFound();

  // Лише картинки кейсів: інші файли репозиторію цією адресою не віддаються
  const type = types[path.split(".").pop()?.toLowerCase() ?? ""];
  const file = decodeURIComponent(path);
  if (!type || !/^\/images\/work(-en)?\//.test(file) || file.split("/").includes("..")) return notFound();

  const bytes = await readRepoFile(`public${file}`, preview.token);
  if (!bytes) return notFound();
  return new Response(bytes, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      // SVG, відкритий напряму, не має виконувати скрипти
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
