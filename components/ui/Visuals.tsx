// Visuels concrets d'un projet : figure du dépôt, graphique en barres, extrait de code, modules.
import type { Lang, Visual } from "@/content/types";

export default function Visuals({ visuals, lang, color, compact = false }: { visuals: Visual[]; lang: Lang; color: string; compact?: boolean }) {
  return (
    <div className="space-y-5">
      {visuals.map((v, i) => {
        if (v.kind === "bars") {
          const max = Math.max(...v.bars.map((b) => b.value));
          const lo = v.baseline ?? 0; // axe zoomé quand les écarts sont petits
          return (
            <figure key={i} className={compact ? "" : "panel p-6"}>
              <figcaption className="mb-3 text-sm text-ink-dim">{v.title[lang]}</figcaption>
              <ul className="space-y-2">
                {v.bars.map((b) => (
                  <li key={b.label.en} className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-3 text-xs md:grid-cols-[minmax(0,12rem)_1fr_auto]">
                    <span className={b.highlight ? "text-white" : "text-ink-dim"}>{b.label[lang]}</span>
                    <span className="h-2 rounded-full bg-space-line">
                      <span className="block h-2 rounded-full" style={{ width: `${((b.value - lo) / (max - lo)) * 100}%`, background: b.highlight ? color : "#3A4152", boxShadow: b.highlight ? `0 0 12px ${color}` : "none" }} />
                    </span>
                    <span className={`font-mono ${b.highlight ? "text-white" : "text-ink-dim"}`}>{lang === "en" ? b.display.replace(/(\d) (\d{3})/g, "$1,$2").replace(/(\d),(\d)/, "$1.$2") : b.display}</span>
                  </li>
                ))}
              </ul>
              {v.note && <p className="mt-3 text-xs text-ink-faint">{v.note[lang]}</p>}
            </figure>
          );
        }
        if (v.kind === "code") {
          return (
            <figure key={i} className="overflow-hidden rounded-2xl border border-space-line bg-[#05070B]">
              <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b border-space-line px-4 py-2 text-xs">
                <span className="text-ink-dim">{v.title[lang]}</span>
                <span className="font-mono text-ink-faint">{v.file}</span>
              </figcaption>
              <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-ink"><code>{v.code}</code></pre>
            </figure>
          );
        }
        if (v.kind === "modules") {
          return (
            <figure key={i} className={compact ? "" : "panel p-6"}>
              <figcaption className="mb-3 text-sm text-ink-dim">{v.title[lang]}</figcaption>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {v.items.map((m) => <li key={m} className="rounded-lg border border-space-line px-3 py-2 font-mono text-[11px] text-ink">{m}</li>)}
              </ul>
            </figure>
          );
        }
        return (
          <figure key={i} className="overflow-hidden rounded-2xl border border-space-line bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={v.src} alt={v.alt[lang]} loading="lazy" className="w-full" />
            <figcaption className="bg-space-panel px-4 py-2 text-xs text-ink-dim">{v.caption[lang]}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}
