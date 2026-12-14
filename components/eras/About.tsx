// ÈRE 2 : L'INFLATION (à propos)
// L'expansion rapide de l'espace : d'où vient la passion, ce qui l'a déclenchée,
// et les résultats clés, chacun relié au projet qui le prouve.
import Link from "next/link";
import { eras } from "@/content/eras";
import { keyFigures, profile } from "@/content/profile";
import type { Lang } from "@/content/types";
import type { UI } from "@/content/ui";
import EraHeader from "./EraHeader";
import EraDecor from "@/components/ui/EraDecor";

export default function About({ lang, ui }: { lang: Lang; ui: UI }) {
  const [first, ...rest] = profile.bigBang[lang];
  return (
    <section id="about" data-era="2" aria-labelledby="about-title" className="relative overflow-x-clip py-16 md:py-32">
      <EraDecor n={2} color={eras[2].color} />
      <div className="container-era relative">
        <EraHeader era={eras[2]} lang={lang} />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div data-reveal>
            <p className="font-display text-2xl leading-snug text-white md:text-3xl">{first}</p>
            {rest.map((p, i) => <p key={i} className="mt-6 text-lg leading-relaxed text-ink-dim">{p}</p>)}
            <ul className="mt-8 flex flex-wrap gap-2 text-sm text-ink-dim">
              {profile.languages.map((l) => <li key={l.name.en} className="rounded-full border border-space-line px-3 py-1">{l.name[lang]} · {l.level[lang]}</li>)}
              {profile.interests.map((i) => <li key={i.en} className="rounded-full border border-space-line px-3 py-1">✦ {i[lang]}</li>)}
            </ul>
          </div>

          {/* Résultats clés : un chiffre, ce qu'il prouve, le projet d'où il vient */}
          <div data-reveal>
            <p className="era-label mb-4">{ui.keyFigures}</p>
            <ol className="divide-y divide-space-line overflow-hidden rounded-2xl border border-space-line bg-space-panel/70 backdrop-blur-md">
              {keyFigures.map((k) => (
                <li key={k.project + k.value}>
                  <Link href={`/${lang}/projects/${k.project}/`} className="group grid grid-cols-[7.5rem_1fr] items-baseline gap-3 p-5 transition hover:bg-white/[0.03] md:grid-cols-[8rem_1fr]">
                    <span className="whitespace-nowrap font-display text-xl font-semibold tabular-nums text-white md:text-3xl">{k.value}</span>
                    <span>
                      <span className="block leading-snug text-ink">{k.label[lang]}</span>
                      <span className="mt-1 block font-mono text-[11px] text-[var(--era)] opacity-80 transition group-hover:opacity-100">→ {k.projectName}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
