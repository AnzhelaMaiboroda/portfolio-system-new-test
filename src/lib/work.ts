// Кейси з Keystatic для сторінок сайту. Лише на сервері.
// Відвідувачам віддаються тільки опубліковані: чернетки відсіюються тут, а не на сторінках.
// Чернетки бачить лише редактор у режимі превʼю (див. preview.ts).
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import type { Node } from "@markdoc/markdoc";
import { imageSize } from "image-size";
import { cacheLife } from "next/cache";
import type { Locale } from "@/i18n/dictionaries";
import keystaticConfig from "../../keystatic.config";
import { toRenderable, type CaseContent } from "./case-markdoc";
import { getPreview, readRepoFile, repo } from "./preview";
import { previewImageUrl } from "./preview-image";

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

/** Справжні width і height картинки з вмісту файлу. */
function measure(src: string, bytes: Uint8Array): CaseImage {
  const { width, height, orientation = 1 } = imageSize(bytes);
  // EXIF-орієнтація 5–8 означає, що браузер покаже картинку повернутою на 90°
  return orientation >= 5 ? { src, width: height, height: width } : { src, width, height };
}

/** Картинка за її адресою на сайті (`/images/work/…`) з файлів проєкту. */
async function readImage(src: string): Promise<CaseImage> {
  const file = path.join(publicDir, decodeURIComponent(src));
  if (!file.startsWith(publicDir + path.sep)) throw new Error(`Картинка поза текою public: ${src}`);
  return measure(src, await readFile(file));
}

/** Звідки читати кейси: з файлів проєкту чи свіжі з GitHub. */
interface Source {
  reader: Pick<typeof reader, "collections">;
  image: (src: string) => Promise<CaseImage>;
  drafts: boolean;
}

const published: Source = { reader, image: readImage, drafts: false };

/** Джерело для превʼю: з чернетками. У GitHub-режимі читає main, тож зміни видно ще до деплою. */
async function previewSource(): Promise<Source | null> {
  const editor = await getPreview();
  if (!editor) return null;
  const { token } = editor;
  if (!repo || !token) return { ...published, drafts: true };
  return {
    reader: createGitHubReader(keystaticConfig, { repo, token }),
    image: async (src) => {
      const bytes = await readRepoFile(`public${decodeURIComponent(src)}`, token);
      if (!bytes) throw new Error(`Немає картинки в репозиторії: ${src}`);
      return measure(previewImageUrl(src), bytes);
    },
    drafts: true,
  };
}

type Entry = NonNullable<Awaited<ReturnType<typeof reader.collections.work.read>>>;

/** Тексти кейсу мовою сторінки: порожнє англійське поле замінюється українським. */
async function toSummary(source: Source, slug: string, entry: Entry, lang: Locale): Promise<CaseSummary> {
  if (!entry.cover) throw new Error(`У кейса "${slug}" немає обкладинки`);
  const en = lang === "en" ? entry.en : undefined;
  return {
    slug,
    title: en?.title || entry.title,
    summary: en?.summary || entry.summary,
    role: en?.role || entry.role,
    year: entry.year,
    tags: [...(en?.directions.length ? en.directions : entry.directions)],
    cover: await source.image(entry.cover),
    coverAlt: en?.coverAlt || entry.coverAlt,
    lang: en && !en.title ? "uk" : undefined,
  };
}

async function readBody(body: () => Promise<{ node: unknown }>) {
  return (await body()).node as Node;
}

async function listCases(source: Source, lang: Locale) {
  const all = await source.reader.collections.work.all();
  const visible = all
    .filter(({ entry }) => source.drafts || !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0) || a.entry.title.localeCompare(b.entry.title, "uk"));
  return Promise.all(visible.map(({ slug, entry }) => toSummary(source, slug, entry, lang)));
}

async function readCase(source: Source, slug: string, lang: Locale): Promise<CaseStudyData | null> {
  // Лише дозволені в адмінці символи: адреса не може вийти за межі content/work
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const entry = await source.reader.collections.work.read(slug);
  if (!entry || (entry.draft && !source.drafts)) return null;

  const en = lang === "en" ? entry.en : undefined;
  const translated = en ? await readBody(en.body) : undefined;
  const hasTranslation = Boolean(translated?.children.length);
  const node = hasTranslation ? translated! : await readBody(entry.body);

  const sources = new Set<string>();
  for (const child of node.walk()) {
    const src = child.type === "image" ? String(child.attributes.src) : "";
    if (src.startsWith("/")) sources.add(src);
  }
  const images = new Map(await Promise.all([...sources].map(async (src) => [src, await source.image(src)] as const)));

  return {
    ...(await toSummary(source, slug, entry, lang)),
    projectType: entry.projectType,
    stage: entry.status.stage,
    statusNote: en?.statusNote || entry.status.note,
    team: en?.team || entry.team,
    tools: [...entry.tools],
    links: entry.links.map((link) => ({ label: (en && link.labelEn) || link.label, url: link.url ?? "" })),
    body: toRenderable(node, images),
    ogImage: entry.ogImage ? await source.image(entry.ogImage) : undefined,
    bodyLang: en && !hasTranslation ? "uk" : undefined,
  };
}

/** Опубліковані кейси в порядку поля `order` (за однакового порядку за назвою). Без превʼю: для generateStaticParams. */
export async function getPublishedCases(lang: Locale): Promise<CaseSummary[]> {
  "use cache";
  setCacheLife();
  return listCases(published, lang);
}

async function getPublishedCase(slug: string, lang: Locale) {
  "use cache";
  setCacheLife();
  return readCase(published, slug, lang);
}

/** Кейси для сторінки: у превʼю разом із чернетками. */
export async function getCases(lang: Locale) {
  const preview = await previewSource();
  return preview ? listCases(preview, lang) : getPublishedCases(lang);
}

/** Один кейс для сторінки. Чернетка (поза превʼю) й неіснуючий slug дають `null`. */
export async function getCase(slug: string, lang: Locale) {
  const preview = await previewSource();
  return preview ? readCase(preview, slug, lang) : getPublishedCase(slug, lang);
}
