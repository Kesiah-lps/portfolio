// ÈRE 8 : L'EXPANSION (roadmap)
// L'univers continue de s'étendre : les projets à venir, regroupés en chantiers.
// Chaque chantier dit à quoi il sert, puis montre ses étapes.
import { finalMission, tracks } from "@/content/roadmap";
import type { Lang, RoadmapStatus } from "@/content/types";
import type { UI } from "@/content/ui";

const ICON: Record<RoadmapStatus, string> = { launched: "✓", "in-progress": "◐", planned: "○", final: "★" };
const COLOR: Record<RoadmapStatus, string> = { launched: "text-up", "in-progress": "text-signal", planned: "text-ink-faint", final: "text-bang-gold" };

export default function Roadmap({ lang, ui }: { lang: Lang; ui: UI }) {
  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-2">
        {tracks.map((tr) => (
          <article key={tr.id} className={`panel relative flex flex-col overflow-hidden p-6 ${tr.id === "research" ? "lg:col-span-2" : ""}`} data-reveal>
            <span aria-hidden className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-30" style={{ background: `radial-gradient(circle, ${tr.color}, transparent 65%)` }} />
            <p className="font-mono text-[11px]" style={{ color: tr.color }}>{tr.horizon[lang]}</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-white">{tr.title[lang]}</h3>
            {tr.question && <p className="mt-3 font-display text-base leading-snug text-white">« {tr.question[lang]} »</p>}
            <p className="mt-2 text-sm leading-relaxed text-ink-dim">{tr.why[lang]}</p>
            <ol className="mt-5 space-y-3 border-t border-space-line pt-4">
              {tr.steps.map((s) => (
                <li key={s.title.en} className="flex gap-3 text-sm">
                  <span className={`mt-0.5 w-4 shrink-0 text-center font-mono ${COLOR[s.status]}`} aria-label={ui.statuses[s.status]}>{ICON[s.status]}</span>
                  <span className="min-w-0 flex-1">
                    <span className={s.status === "planned" ? "text-ink-dim" : "text-white"}>
                      {s.link ? <a href={s.link} target="_blank" rel="noopener noreferrer" className="link">{s.title[lang]}</a> : s.title[lang]}
                    </span>
                    {s.progress !== undefined && (
                      <span className="mt-1.5 flex items-center gap-2">
                        <span className="h-1 flex-1 rounded-full bg-space-line"><span className="block h-1 rounded-full bg-signal" style={{ width: `${s.progress}%` }} /></span>
                        <span className="font-mono text-[10px] text-signal">{s.progress} %</span>
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
      <p className="mt-4 flex flex-wrap gap-4 font-mono text-[11px] text-ink-faint" data-reveal>
        <span><span className="text-up">✓</span> {ui.statuses.launched}</span>
        <span><span className="text-signal">◐</span> {ui.statuses["in-progress"]}</span>
        <span>○ {ui.statuses.planned}</span>
      </p>

      {/* La mission finale : l'étoile la plus lointaine */}
      <div className="relative mt-12 overflow-hidden rounded-3xl border border-bang-gold/30 p-8 md:p-12" data-reveal>
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,194,107,0.35),transparent_65%)]" />
        <div aria-hidden className="absolute right-12 top-12 h-3 w-3 rounded-full bg-bang-white shadow-[0_0_30px_10px_rgba(245,194,107,0.7)]" />
        <p className="font-mono text-xs tracking-[0.15em] text-bang-gold">★ {ui.statuses.final}</p>
        <h3 className="mt-3 max-w-2xl font-display text-2xl font-semibold text-white md:text-4xl">{finalMission.title[lang]}</h3>
        <p className="mt-4 max-w-2xl text-lg text-ink-dim">{finalMission.detail[lang]}</p>
      </div>
    </div>
  );
}
