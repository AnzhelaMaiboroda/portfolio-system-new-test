import { lang as rootLang } from "next/root-params";
import { Button } from "@/components/Button";
import { Intro } from "./_animations/Intro";
import { IntroWords } from "./_animations/IntroWords";
import { defaultLocale, getDictionary, hasLocale } from "@/i18n/dictionaries";

/** Сторінка «не знайдено»: без шапки й футера, вміст по центру екрана, мова з адреси. */
export default async function NotFound() {
  const value = await rootLang();
  const lang = value && hasLocale(value) ? value : defaultLocale;
  const t = getDictionary(lang).notFound;

  return (
    <Intro>
    <main id="main-content" className="flex min-h-dvh flex-col items-center justify-center bg-canvas py-8 text-center text-ink page-px">
      <div className="flex w-full max-w-page flex-col items-center gap-6">
        <h1 data-intro="title" className="m-0 font-body text-display-sm desktop:text-display">
          <IntroWords text={t.title} />
        </h1>
        <p data-intro="text" className="m-0 font-body text-body text-ink-muted">{t.text}</p>
        <div data-intro="button" className="flex flex-wrap justify-center gap-4">
          <Button href={`/${lang}`}>{t.home}</Button>
          <Button href={`/${lang}/work`} variant="secondary">
            {t.cta}
          </Button>
        </div>
      </div>
    </main>
    </Intro>
  );
}
