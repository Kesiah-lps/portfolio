// En-tête commun à chaque ère : nom poétique (petit) + titre fonctionnel (grand),
// pour qu'un recruteur sache toujours où il se trouve.
import type { Era } from "@/content/eras";
import type { Lang } from "@/content/types";

export default function EraHeader({ era, lang, subtitle }: { era: Era; lang: Lang; subtitle?: string }) {
  return (
    <header className="mb-8 md:mb-14" data-reveal>
      <p className="era-label mb-3">
        {lang === "fr" ? "Ère" : "Era"} {String(era.n).padStart(2, "0")} · {era.poetic[lang]}
      </p>
      <h2 id={`${era.id}-title`} className="h-era outline-none">{era.functional[lang]}</h2>
      {subtitle && <p className="mt-4 max-w-2xl text-base text-ink-dim md:text-lg">{subtitle}</p>}
    </header>
  );
}
