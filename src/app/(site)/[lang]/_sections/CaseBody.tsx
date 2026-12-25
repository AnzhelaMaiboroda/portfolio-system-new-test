import Image from "next/image";
import { createElement, type ReactNode } from "react";
import { TABLET_MIN } from "@/breakpoints";
import type { CaseContent } from "@/lib/case-markdoc";
import { isPreviewImage } from "@/lib/preview-image";
import { IntroWords } from "../_animations/IntroWords";

const link =
  "rounded-control text-ink underline underline-offset-4 outline-offset-4 outline-accent hover:no-underline focus-visible:outline-2";

/** Оформлення елементів тексту: лише токени дизайн-системи. */
const classes: Record<string, string> = {
  div: "flex flex-col gap-4",
  h2: "m-0 pt-4 font-body text-lead text-ink",
  h3: "m-0 pt-2 font-display text-subtitle text-ink",
  h4: "m-0 font-body text-body text-ink",
  h5: "m-0 font-body text-body text-ink",
  h6: "m-0 font-body text-body text-ink",
  p: "m-0",
  ul: "m-0 flex list-disc flex-col gap-2 pl-6",
  ol: "m-0 flex list-decimal flex-col gap-2 pl-6",
  a: link,
  blockquote: "m-0 flex flex-col gap-4 border-l border-line pl-4 text-ink-muted",
  hr: "w-full border-t border-line",
  pre: "m-0 overflow-x-auto rounded-card bg-surface p-4",
  table: "w-full border-collapse text-left",
  th: "border border-line p-2",
  td: "border border-line p-2 align-top",
};

/** Атрибути, які Markdoc може віддати елементам; решту відкидаємо. */
const allowed = ["href", "title", "start", "colspan", "rowspan"] as const;
const reactNames: Record<string, string> = { colspan: "colSpan", rowspan: "rowSpan" };

function render(node: CaseContent, key: number): ReactNode {
  if (typeof node === "string" || typeof node === "number") return node;
  if (Array.isArray(node)) return node.map(render);
  if (!node || typeof node !== "object" || !("name" in node)) return null;

  const { name, attributes = {}, children = [] } = node as {
    name: string;
    attributes?: Record<string, unknown>;
    children?: CaseContent[];
  };

  if (name === "CaseImage") {
    const { src, alt, title, width, height } = attributes as {
      src: string;
      alt?: string;
      title?: string;
      width: number;
      height: number;
    };
    return (
      <figure key={key} data-reveal="photo" className="m-0 flex flex-col items-center gap-2">
        {/* Справжні розміри файлу: пропорції зберігаються, маленька картинка не розтягується */}
        <Image
          src={src}
          alt={alt ?? ""}
          width={width}
          height={height}
          sizes={`(min-width: ${TABLET_MIN}px) 66vw, 100vw`}
          unoptimized={isPreviewImage(src)}
          className="h-auto max-w-full rounded-card"
        />
        {title ? <figcaption className="text-center text-ink-muted">{title}</figcaption> : null}
      </figure>
    );
  }

  const props: Record<string, unknown> = { key, className: classes[name] };
  for (const attribute of allowed) {
    if (attributes[attribute] !== undefined) props[reactNames[attribute] ?? attribute] = attributes[attribute];
  }
  let content: ReactNode = children.length ? children.map(render) : undefined;
  // Поява при скролі: підзаголовки по словах, абзаци, пункти списків і блоки по черзі
  if (/^h[2-6]$/.test(name) && children.length && children.every((child) => typeof child === "string")) {
    content = <IntroWords text={children.join("")} />;
    props["data-reveal"] = "title";
  } else if (/^(h[2-6]|p|li|blockquote|pre|table)$/.test(name)) {
    props["data-reveal"] = "up";
  } else if (name === "hr") {
    props["data-reveal"] = "line";
  }
  const element = createElement(name, props, content);
  // Широка таблиця гортається сама, а не розтягує сторінку
  return name === "table" ? (
    <div key={key} className="overflow-x-auto">
      {element}
    </div>
  ) : (
    element
  );
}

/** Текст і картинки кейсу в тому порядку, як в адмінці. */
export function CaseBody({ content }: { content: CaseContent }) {
  return <div className="min-w-0 break-words font-body text-body text-ink">{render(content, 0)}</div>;
}
