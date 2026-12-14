"use client";
// Mini-carte de la chronologie : sauter directement à n'importe quelle ère.
import { useCosmos } from "@/lib/store";
import { eras } from "@/content/eras";
import { scrollToId } from "@/lib/nav";
import type { Lang } from "@/content/types";

export default function EraMap({ lang }: { lang: Lang }) {
  const era = useCosmos((s) => s.era);
  return (
    <nav aria-label={lang === "fr" ? "Chronologie de l'univers" : "Timeline of the universe"} className="no-print fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
      <ol className="flex flex-col gap-1">
        {eras.map((e) => {
          const active = e.n === era;
          return (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => (e.n === 0 ? window.dispatchEvent(new Event("replay-intro")) : scrollToId(e.id))}
                className="group flex w-full items-center justify-end gap-3 py-1"
                aria-current={active ? "step" : undefined}
              >
                <span className={`whitespace-nowrap rounded bg-space/80 px-2 py-0.5 text-right font-mono text-[10px] transition-opacity ${active ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}>
                  <span style={{ color: e.color }}>{e.poetic[lang]}</span>
                  <span className="text-ink-dim"> · {e.functional[lang]}</span>
                </span>
                <span
                  className="block rounded-full transition-all duration-500"
                  style={{ width: active ? 10 : 5, height: active ? 10 : 5, background: e.n <= era ? e.color : "#2A3040", boxShadow: active ? `0 0 12px ${e.color}` : "none" }}
                  aria-hidden
                />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
