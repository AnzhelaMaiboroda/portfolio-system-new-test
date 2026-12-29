import Image from "next/image";
import Link from "next/link";
import type { CaseContent } from "@/lib/case-markdoc";
import { isPreviewImage } from "@/lib/preview-image";
import { CaseBody } from "./CaseBody";
import { IntroWords } from "../_animations/IntroWords";

export interface CaseFact {
  label: string;
  value: string;
}

export interface CaseStudyProps {
  /** Назва кейсу (h1). */
  title: string;
  /** Короткий опис під назвою. */
  summary: string;
  /** Обкладинка з її справжніми розмірами. */
  cover: { src: string; width: number; height: number };
  coverAlt: string;
  /** Факти про роботу: роль, рік, команда тощо. */
  facts: CaseFact[];
  /** Напрями роботи. */
  tags: string[];
  tagsLabel: string;
  /** Зовнішні посилання (прототип, презентація). */
  links: { label: string; url: string }[];
  linksLabel: string;
  /** Текст кейсу з Markdoc. */
  body: CaseContent;
  /** Посилання назад до списку робіт. */
  back: { label: string; href: string };
  /** Мова назви й фактів, якщо вона не збігається з мовою сторінки (немає перекладу). */
  contentLang?: string;
  /** Те саме для тексту кейсу. */
  bodyLang?: string;
}

const textLink =
  "inline-flex min-h-touch items-center rounded-control font-body text-body text-ink underline underline-offset-4 outline-offset-4 outline-accent hover:no-underline focus-visible:outline-2";

/**
 * Сторінка одного кейсу: назва й опис, обкладинка, факти ліворуч і текст праворуч.
 * До 900px усе в одну колонку.
 */
export function CaseStudy({
  title,
  summary,
  cover,
  coverAlt,
  facts,
  tags,
  tagsLabel,
  links,
  linksLabel,
  body,
  back,
  contentLang,
  bodyLang,
}: CaseStudyProps) {
  return (
    <article className="bg-canvas py-section text-ink page-px">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <header className="flex flex-col items-start gap-4">
          <Link data-intro="button" href={back.href} className={textLink}>
            ← {back.label}
          </Link>
          <h1 data-intro="title" lang={contentLang} className="m-0 max-w-full break-words font-body text-display-sm desktop:text-display">
            <IntroWords text={title} />
          </h1>
          <p data-intro="text" lang={contentLang} className="m-0 font-body text-lead">
            {summary}
          </p>
        </header>

        <Image
          data-intro="media"
          src={cover.src}
          alt={coverAlt}
          width={cover.width}
          height={cover.height}
          sizes="100vw"
          preload
          unoptimized={isPreviewImage(cover.src)}
          className="mx-auto h-auto max-w-full rounded-card"
        />

        <div className="grid grid-cols-1 items-start gap-8 tablet:grid-cols-12 tablet:gap-6">
          <dl className="m-0 flex min-w-0 flex-col gap-4 break-words tablet:col-span-4">
            {facts.map((fact) => (
              <div key={fact.label} data-reveal="up" className="draw-top flex flex-col gap-2 pt-3">
                <dt className="font-body text-caption text-ink-muted">{fact.label}</dt>
                <dd lang={contentLang} className="m-0 font-body text-body">
                  {fact.value}
                </dd>
              </div>
            ))}
            {tags.length ? (
              <div data-reveal="up" className="draw-top flex flex-col gap-2 pt-3">
                <dt className="font-body text-caption text-ink-muted">{tagsLabel}</dt>
                <dd lang={contentLang} className="m-0 flex flex-wrap gap-2 font-body text-caption">
                  {tags.map((tag) => (
                    <span key={tag} className="rounded-control border border-line px-2">
                      {tag}
                    </span>
                  ))}
                </dd>
              </div>
            ) : null}
            {links.length ? (
              <div data-reveal="up" className="draw-top flex flex-col gap-2 pt-3">
                <dt className="font-body text-caption text-ink-muted">{linksLabel}</dt>
                {links.map((item) => (
                  <dd key={item.url} className="m-0">
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className={textLink}>
                      {item.label}
                    </a>
                  </dd>
                ))}
              </div>
            ) : null}
          </dl>
          <div lang={bodyLang} className="min-w-0 tablet:col-span-8 desktop:col-span-7">
            <CaseBody content={body} />
          </div>
        </div>
      </div>
    </article>
  );
}
