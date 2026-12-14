// ÈRE 3 : LES PREMIERS ATOMES (formation)
// Les particules s'assemblent : bases théoriques, formation, auto-formation.
import { eras } from "@/content/eras";
import { education, selfStudy } from "@/content/career";
import type { Lang } from "@/content/types";
import type { UI } from "@/content/ui";
import EraHeader from "./EraHeader";
import EraDecor from "@/components/ui/EraDecor";

export default function Education({ lang, ui }: { lang: Lang; ui: UI }) {
  return (
    <section id="education" data-era="3" aria-labelledby="education-title" className="relative overflow-x-clip py-16 md:py-32">
      <EraDecor n={3} color={eras[3].color} />
      <div className="container-era relative">
        <EraHeader era={eras[3]} lang={lang} />
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <ol className="relative space-y-5 border-l border-space-line pl-8">
            {education.map((e) => (
              <li key={e.school} className="relative" data-reveal>
                {/* Un « atome » sur la ligne du temps */}
                <span aria-hidden className="absolute -left-[41px] top-2 flex h-5 w-5 items-center justify-center">
                  <span className="absolute h-5 w-5 rounded-full border border-[var(--era)] opacity-60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--era)]" />
                </span>
                <div className="panel p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-white">{e.school}</h3>
                    <span className="font-mono text-xs text-ink-faint">{e.dates[lang]}</span>
                  </div>
                  <p className="mt-1 text-ink">{e.degree[lang]}</p>
                  <p className="mt-1 text-sm text-ink-faint">{e.place}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {e.details.map((d) => <li key={d.en} className="chip">{d[lang]}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          {/* Auto-formation : la méthode (lire → coder → construire), avec des exemples concrets */}
          <div className="panel h-fit p-6" data-reveal>
            <h3 className="font-display text-xl font-semibold text-white">{selfStudy.title[lang]}</h3>
            <p className="mt-2 leading-relaxed text-ink-dim">{selfStudy.text[lang]}</p>
            <ol className="mt-6 grid grid-cols-3 gap-2 text-center">
              {selfStudy.method.map((m, i) => (
                <li key={m.step.en} className="relative rounded-xl border border-space-line px-2 py-3">
                  <span className="block font-display text-lg text-white">{m.step[lang]}</span>
                  <span className="mt-0.5 block text-[11px] leading-tight text-ink-faint">{m.detail[lang]}</span>
                  {i < 2 && <span aria-hidden className="absolute -right-2 top-1/2 z-10 -translate-y-1/2 text-[var(--era)]">→</span>}
                </li>
              ))}
            </ol>
            <p className="era-label mb-2 mt-6">{lang === "fr" ? "Codé à la main, puis utilisé dans" : "Coded by hand, then used in"}</p>
            <ul className="space-y-1.5 text-sm">
              {selfStudy.examples.map((e) => (
                <li key={e.algo} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-mono text-white">{e.algo}</span>
                  <span className="text-ink-faint">→</span>
                  <a href={`/${lang}/projects/${e.project}/`} className="link text-ink-dim">{e.projectName}</a>
                </li>
              ))}
            </ul>
            <p className="era-label mb-2 mt-6">{lang === "fr" ? "Sources" : "Sources"}</p>
            <p className="text-sm text-ink-dim">
              {selfStudy.sources.map((src, i) => (
                <span key={src.name}>{i > 0 && ", "}<em className="not-italic text-ink">{src.name}</em> <span className="text-ink-faint">({src.by})</span></span>
              ))}
              {", "}{selfStudy.otherSources[lang]}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
