"use client";
// ÈRE 5 : LES GALAXIES (expériences)
// Chaque expérience est une galaxie spirale ; un clic zoome dessus et révèle les détails.
import { useState } from "react";
import { experiences } from "@/content/career";
import type { Lang } from "@/content/types";
import type { UI } from "@/content/ui";

function Galaxy({ hue, big }: { hue: string; big?: boolean }) {
  return (
    <span aria-hidden className={`relative block ${big ? "h-28 w-28" : "h-20 w-20"} shrink-0`}>
      <span className="galaxy-spin absolute inset-0 rounded-full opacity-90" style={{ background: `conic-gradient(from 0deg, transparent 0deg, ${hue} 40deg, transparent 120deg, transparent 180deg, ${hue} 220deg, transparent 300deg)`, maskImage: "radial-gradient(circle, #000 20%, transparent 70%)", WebkitMaskImage: "radial-gradient(circle, #000 20%, transparent 70%)" }} />
      <span className="absolute inset-[38%] rounded-full bg-white shadow-[0_0_30px_8px_rgba(255,255,255,0.6)]" />
    </span>
  );
}

export default function Experience({ lang, ui }: { lang: Lang; ui: UI }) {
  const [open, setOpen] = useState<string | null>(experiences[0]?.id ?? null);
  const hues = ["#6FB7FF", "#8B5CF6"];
  return (
    <div>
      <p className="mb-6 text-sm text-ink-dim" data-reveal>{ui.expHint}</p>
      <div className="grid gap-5 md:grid-cols-2">
        {experiences.map((e, i) => {
          const isOpen = open === e.id;
          return (
            <article key={e.id} className={`panel overflow-hidden transition-all duration-700 ${isOpen ? "border-[var(--era)]/50 md:col-span-2" : ""}`} data-reveal>
              <button type="button" className="flex w-full items-center gap-5 p-5 text-left" onClick={() => setOpen(isOpen ? null : e.id)} aria-expanded={isOpen} aria-controls={`exp-${e.id}`}>
                <span className={`transition-transform duration-700 ${isOpen ? "scale-125" : ""}`}><Galaxy hue={hues[i % 2]} big={isOpen} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-xs text-ink-faint">{e.dates[lang]} · {e.place}</span>
                  <span className="mt-1 block font-display text-xl font-semibold text-white">{e.role[lang]}</span>
                  <span className="block text-ink-dim">{e.company}</span>
                </span>
                <span aria-hidden className={`text-2xl text-ink-faint transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
              </button>
              <div id={`exp-${e.id}`} hidden={!isOpen} className="border-t border-space-line px-5 pb-6 pt-4 md:pl-[8.5rem]">
                <ul className="space-y-2">
                  {e.missions.map((m) => <li key={m.en} className="flex gap-3 text-ink"><span className="text-[var(--era)]">✦</span>{m[lang]}</li>)}
                </ul>
                {e.stack.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{e.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
