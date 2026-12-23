import { lang as rootLang } from "next/root-params";
import { Button } from "@/components/Button";
import { defaultLocale, getDictionary, hasLocale } from "@/i18n/dictionaries";

/** Сторінка «не знайдено» в межах сайту: з шапкою, футером і мовою з адреси. */
export default async function NotFound() {
  const value = await rootLang();
  const lang = value && hasLocale(value) ? value : defaultLocale;
  const t = getDictionary(lang).notFound;

  return (
    <main id="main-content" className="bg-canvas py-section text-ink page-px">
      <div className="mx-auto flex w-full max-w-page flex-col items-start gap-6">
        <h1 className="m-0 font-body text-display-sm desktop:text-display">{t.title}</h1>
        <p className="m-0 font-body text-body text-ink-muted">{t.text}</p>
        <Button href={`/${lang}/work`} variant="secondary">
          {t.cta}
        </Button>
      </div>
    </main>
  );
}
