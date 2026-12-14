"use client";
// ÈRE 4 : LES PREMIÈRES ÉTOILES (compétences)
// Chaque compétence est une étoile, regroupée en constellations.
// Survol / focus / toucher d'une étoile → les projets qui l'utilisent s'allument.
import { useState } from "react";
import { constellations, learning, skillName, type Skill } from "@/content/skills";
import { projects } from "@/content/projects";
import type { Lang } from "@/content/types";
import type { UI } from "@/content/ui";

export default function Skills({ lang, ui }: { lang: Lang; ui: UI }) {
  const [active, setActive] = useState<{ skill: Skill; color: string } | null>(null);
  const lit = new Set(active?.skill.projects ?? []);
  const pick = (skill: Skill, color: string) => setActive((a) => (a?.skill === skill ? a : { skill, color }));

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
      <div data-reveal>
        <p className="mb-4 text-sm text-ink-dim">{ui.skillsHint}</p>

        {/* Constellations (écrans moyens et grands) */}
        <div className="panel relative hidden overflow-hidden p-2 md:block">
          <svg viewBox="0 0 1000 580" className="h-auto w-full" role="group" aria-label={ui.skillsHint}>
            {constellations.map((c) => (
              <g key={c.id}>
                {/* Lignes de la constellation */}
                <polyline points={c.skills.map((s) => `${s.x},${s.y}`).join(" ")} fill="none" stroke={c.color} strokeOpacity="0.25" strokeWidth="1" />
                <text x={c.label[0]} y={c.label[1]} fill={c.color} fontSize="15" fontFamily="JetBrains Mono Variable, monospace" letterSpacing="2" opacity="0.8">
                  {c.name[lang].toUpperCase()}
                </text>
                {c.skills.map((s) => {
                  const on = active?.skill === s;
                  const r = 4 + Math.min(5, s.projects.length);
                  return (
                    <g
                      key={skillName(s.name, "en")}
                      tabIndex={0}
                      role="button"
                      aria-label={`${skillName(s.name, lang)}: ${s.projects.length} ${lang === "fr" ? "projet(s)" : "project(s)"}`}
                      onMouseEnter={() => pick(s, c.color)}
                      onFocus={() => pick(s, c.color)}
                      onClick={() => pick(s, c.color)}
                      className="cursor-pointer outline-none [&:focus-visible_circle.halo]:stroke-white"
                    >
                      <circle className="halo" cx={s.x} cy={s.y} r={r * 3.2} fill={c.color} opacity={on ? 0.25 : 0.06} stroke="transparent" strokeWidth="1.5" style={{ transition: "opacity .4s" }} />
                      <circle cx={s.x} cy={s.y} r={on ? r + 2 : r} fill="#fff" style={{ filter: `drop-shadow(0 0 ${on ? 10 : 4}px ${c.color})`, transition: "r .3s" }} />
                      <text x={s.x} y={s.y + r + 22} textAnchor="middle" fill={on ? "#fff" : "#A3A9B8"} fontSize="18" fontFamily="Inter Variable, sans-serif">
                        {skillName(s.name, lang)}
                      </text>
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>
        </div>

        {/* Version mobile : même logique, en pastilles */}
        <div className="space-y-5 md:hidden">
          {constellations.map((c) => (
            <div key={c.id}>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-widest" style={{ color: c.color }}>{c.name[lang]}</p>
              <div className="flex flex-wrap gap-2">
                {c.skills.map((s) => (
                  <button key={skillName(s.name, "en")} type="button" onClick={() => pick(s, c.color)} className="chip" style={active?.skill === s ? { borderColor: c.color, color: "#fff" } : undefined} aria-pressed={active?.skill === s}>
                    ✦ {skillName(s.name, lang)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Panneau : projets qui utilisent la compétence active */}
      <aside className="panel h-fit p-5 lg:sticky lg:top-28" data-reveal aria-live="polite">
        <p className="era-label">{ui.usedIn}</p>
        <p className="mt-1 font-display text-xl text-white">{active ? skillName(active.skill.name, lang) : "—"}</p>
        <ul className="mt-4 space-y-2">
          {projects.map((p) => {
            const on = lit.has(p.slug);
            return (
              <li key={p.slug} className="flex items-center gap-3 text-sm transition-all duration-500" style={{ opacity: !active || on ? 1 : 0.3 }}>
                <span aria-hidden className="h-2 w-2 shrink-0 rounded-full transition-all duration-500" style={{ background: on ? active?.color : "#2A3040", boxShadow: on ? `0 0 10px ${active?.color}` : "none" }} />
                <a href={`/${lang}/projects/${p.slug}/`} className={on ? "text-white" : "text-ink-dim"}>{p.name}</a>
              </li>
            );
          })}
        </ul>
        {active && active.skill.projects.length === 0 && <p className="mt-3 text-xs text-ink-faint">{ui.noProject}</p>}
        <p className="era-label mb-2 mt-6">{ui.learning}</p>
        <ul className="space-y-1 text-sm text-ink-dim">
          {learning.map((l) => <li key={l.en}>☆ {l[lang]}</li>)}
        </ul>
      </aside>
    </div>
  );
}
