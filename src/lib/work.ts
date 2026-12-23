// Кейси з Keystatic для сторінок сайту. Лише на сервері.
// Назовні віддаються тільки опубліковані: чернетки відсіюються тут, а не на сторінках.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import type { Node } from "@markdoc/markdoc";
import { imageSize } from "image-size";
import { cacheLife } from "next/cache";
import type { Locale } from "@/i18n/dictionaries";
import keystaticConfig from "../../keystatic.config";
import { toRenderable, type CaseContent } from "./case-markdoc";

export interface CaseImage {
  src: string;
  width: number;
  height: number;
}

export interface CaseSummary {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  tags: string[];
  cover: CaseImage;
  coverAlt: string;
  /** Мова текстів, якщо вона не збігається з мовою сторінки (немає перекладу). */
  lang?: "uk";
}

export interface CaseStudyData extends CaseSummary {
  projectType: "diploma" | "course" | "university";
  stage: "defended" | "concept" | "reformatting";
  statusNote: string;
  team: string;
  tools: string[];
  links: { label: string; url: string }[];
  body: CaseContent;
  /** Картинка для шерингу з поля «OG image»; без неї сторінка бере спільну. */
  ogImage?: CaseImage;
  /** Те саме для тексту кейсу: переклад тексту може з'явитися пізніше за назву. */
  bodyLang?: "uk";
}

const reader = createReader(process.cwd(), keystaticConfig);
const publicDir = path.join(process.cwd(), "public");

// У dev правки з адмінки мають з'являтися після оновлення сторінки, на сайті контент змінюється лише деплоєм
function setCacheLife() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 300, revalidate: 1, expire: 3600 });
  else cacheLife("max");
}

/** Справжні width і height з файлу картинки за її адресою на сайті (`/images/work/…`). */
async function readImage(src: string): Promise<CaseImage> {
  const file = path.join(publicDir, decodeURIComponent(src));
  if (!file.startsWith(publicDir + path.sep)) throw new Error(`Картинка поза текою public: ${src}`);
  const { width, height, orientation = 1 } = imageSize(await readFile(file));
  // EXIF-орієнтація 5–8 означає, що браузер покаже картинку повернутою на 90°
  return orientation >= 5 ? { src, width: height, height: width } : { src, width, height };
}

type Entry = NonNullable<Awaited<ReturnType<typeof reader.collections.work.read>>>;

/** Тексти кейсу мовою сторінки: порожнє англійське поле замінюється українським. */
async function toSummary(slug: string, entry: Entry, lang: Locale): Promise<CaseSummary> {
  if (!entry.cover) throw new Error(`У кейса "${slug}" немає обкладинки`);
  const en = lang === "en" ? entry.en : undefined;
  return {
    slug,
    title: en?.title || entry.title,
    summary: en?.summary || entry.summary,
    role: en?.role || entry.role,
    year: entry.year,
    tags: [...(en?.directions.length ? en.directions : entry.directions)],
    cover: await readImage(entry.cover),
    coverAlt: en?.coverAlt || entry.coverAlt,
    lang: en && !en.title ? "uk" : undefined,
  };
}

async function readBody(body: () => Promise<{ node: unknown }>) {
  return (await body()).node as Node;
}

/** Опубліковані кейси в порядку поля `order` (за однакового порядку за назвою). */
export async function getPublishedCases(lang: Locale): Promise<CaseSummary[]> {
  "use cache";
  setCacheLife();
  const all = await reader.collections.work.all();
  const published = all
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0) || a.entry.title.localeCompare(b.entry.title, "uk"));
  return Promise.all(published.map(({ slug, entry }) => toSummary(slug, entry, lang)));
}

/** Один опублікований кейс. Чернетка й неіснуючий slug дають `null`. */
export async function getPublishedCase(slug: string, lang: Locale): Promise<CaseStudyData | null> {
  "use cache";
  setCacheLife();
  // Лише дозволені в адмінці символи: адреса не може вийти за межі content/work
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;

  const en = lang === "en" ? entry.en : undefined;
  const translated = en ? await readBody(en.body) : undefined;
  const hasTranslation = Boolean(translated?.children.length);
  const node = hasTranslation ? translated! : await readBody(entry.body);

  const sources = new Set<string>();
  for (const child of node.walk()) {
    const src = child.type === "image" ? String(child.attributes.src) : "";
    if (src.startsWith("/")) sources.add(src);
  }
  const images = new Map((await Promise.all([...sources].map(readImage))).map((image) => [image.src, image]));

  return {
    ...(await toSummary(slug, entry, lang)),
    projectType: entry.projectType,
    stage: entry.status.stage,
    statusNote: en?.statusNote || entry.status.note,
    team: en?.team || entry.team,
    tools: [...entry.tools],
    links: entry.links.map((link) => ({ label: link.label, url: link.url ?? "" })),
    body: toRenderable(node, images),
    ogImage: entry.ogImage ? await readImage(entry.ogImage) : undefined,
    bodyLang: en && !hasTranslation ? "uk" : undefined,
  };
}
