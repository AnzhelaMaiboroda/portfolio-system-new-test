import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { Button } from "@/components/Button";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import { getPreview } from "@/lib/preview";

async function exitPreview(lang: Locale) {
  "use server";
  (await draftMode()).disable();
  redirect(`/${lang}/work`);
}

/** Плашка режиму превʼю з кнопкою виходу. Відвідувачам не показується. */
export async function PreviewBanner({ lang }: { lang: Locale }) {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  const t = getDictionary(lang).preview;
  // Токен GitHub живе кілька годин: без нього показуються лише опубліковані кейси
  const editor = await getPreview();

  return (
    <aside aria-label={t.label} className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-3">
      <p className="m-0 font-body text-body text-ink">{editor ? t.text : t.expired}</p>
      <form action={exitPreview.bind(null, lang)}>
        <Button type="submit" variant="secondary">
          {t.exit}
        </Button>
      </form>
    </aside>
  );
}
