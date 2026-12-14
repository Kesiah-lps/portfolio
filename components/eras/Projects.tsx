"use client";
// ÈRE 6 : LES SYSTÈMES PLANÉTAIRES (projets réalisés)
// Le projet phare est le soleil ; les autres sont des planètes en orbite.
// Taille = importance · vitesse orbitale = récence · couleur = catégorie.
// Un clic sur une planète : zoom caméra + fiche projet.
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { CATEGORY_COLOR, projects } from "@/content/projects";
import type { Lang, Project } from "@/content/types";
import type { UI } from "@/content/ui";
import { scrollToId } from "@/lib/nav";
import Visuals from "@/components/ui/Visuals";

const TODAY = new Date("2026-12-12").getTime();

export default function Projects({ lang, ui }: { lang: Lang; ui: UI }) {
  const sun = projects.find((p) => p.featured) ?? projects[0];
  const planets = projects.filter((p) => p !== sun);
  const [selected, setSelected] = useState<Project>(sun);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const systemRef = useRef<HTMLDivElement>(null);

  const orbits = useMemo(
    () =>
      planets.map((p, i) => {
        const days = Math.max(1, (TODAY - new Date(p.lastUpdate).getTime()) / 86400000);
        return {
          p,
          radius: 24 + i * 5.2, // en % de la taille du système
          period: 28 + days * 1.6, // récent = rapide
          size: [14, 20, 28][p.importance - 1],
          angle: (i * 137.5) % 360, // angles bien répartis (angle d'or)
        };
      }),
    [planets]
  );

  const choose = (p: Project, el?: HTMLElement | null) => {
    setSelected(p);
    const sys = systemRef.current;
    if (!sys || !el || p === sun || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setZoom(null); return; }
    // Zoom « caméra » centré sur la planète cliquée
    const s = sys.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setZoom({ x: ((r.left + r.width / 2 - s.left) / s.width) * 100, y: ((r.top + r.height / 2 - s.top) / s.height) * 100 });
  };

  return (
    <div>
      <p className="mb-6 text-sm text-ink-dim" data-reveal>{ui.projectsHint}</p>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Le système planétaire */}
        <div className="panel relative mx-auto aspect-square w-full max-w-[620px] overflow-hidden" data-reveal>
          <div
            ref={systemRef}
            className={`system absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(.16,1,.3,1)] ${zoom ? "is-zoomed" : ""}`}
            style={zoom ? { transform: "scale(1.45)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          >
            {/* Orbites */}
            {orbits.map((o) => (
              <div key={`ring-${o.p.slug}`} aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" style={{ width: `${o.radius * 2}%`, height: `${o.radius * 2}%` }} />
            ))}
            {/* Le soleil : projet phare */}
            <button
              type="button"
              onClick={() => { setSelected(sun); setZoom(null); }}
              className="absolute left-1/2 top-1/2 z-10 flex h-[19%] w-[19%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-center"
              style={{ background: "radial-gradient(circle at 40% 35%, #FFF8E7, #F5C26B 45%, #E8A23A 70%, transparent 72%)", boxShadow: "0 0 60px 18px rgba(245,194,107,.45)" }}
              aria-label={`${ui.featured}: ${sun.name}`}
              aria-pressed={selected === sun}
            >
              <span className="px-1 font-display text-[clamp(8px,1.6vw,12px)] font-semibold leading-tight text-space">{sun.name.replace(" Risk Engine", "")}</span>
            </button>
            {/* Planètes */}
            {orbits.map((o) => (
              <div
                key={o.p.slug}
                className="orbit pointer-events-none absolute left-1/2 top-1/2"
                style={{ width: `${o.radius * 2}%`, height: `${o.radius * 2}%`, marginLeft: `-${o.radius}%`, marginTop: `-${o.radius}%`, ["--period" as string]: `${o.period}s`, ["--a" as string]: `${o.angle}deg` }}
              >
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                  <div className="planet-inner flex flex-col items-center">
                    <button
                      type="button"
                      onClick={(e) => choose(o.p, e.currentTarget)}
                      className="pointer-events-auto rounded-full transition-transform hover:scale-125"
                      style={{ width: o.size, height: o.size, background: `radial-gradient(circle at 35% 30%, #fff, ${CATEGORY_COLOR[o.p.category]} 55%, #0008)`, boxShadow: `0 0 ${selected === o.p ? 26 : 12}px ${CATEGORY_COLOR[o.p.category]}` }}
                      aria-label={o.p.name}
                      aria-pressed={selected === o.p}
                    />
                    <span className="mt-1 hidden max-w-[110px] text-center font-mono text-[9px] leading-tight text-ink-dim sm:block">{o.p.name.split(":")[0].replace("Can a Statistical Model Beat Football Bookmakers?", "Football vs bookmakers")}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {zoom && (
            <button type="button" onClick={() => setZoom(null)} className="btn-ghost absolute bottom-3 right-3 z-20 bg-space/80 py-1.5 text-xs">− zoom</button>
          )}
          {/* Légende des couleurs */}
          <ul className="absolute bottom-3 left-3 z-20 space-y-0.5 font-mono text-[10px] text-ink-faint">
            {(Object.keys(CATEGORY_COLOR) as Project["category"][]).map((c) => (
              <li key={c} className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full" style={{ background: CATEGORY_COLOR[c] }} />{ui.categories[c]}</li>
            ))}
          </ul>
        </div>

        {/* Fiche du projet sélectionné */}
        <article className="panel p-6 lg:sticky lg:top-28" aria-live="polite" data-reveal>
          <div className="flex flex-wrap items-center gap-2">
            {selected.featured && <span className="chip border-bang-gold/50 text-bang-gold">★ {ui.featured}</span>}
            {selected.status === "in-progress" && <span className="chip border-signal/50 text-signal">◐ {ui.inProgress}</span>}
            <span className="chip" style={{ color: CATEGORY_COLOR[selected.category] }}>{ui.categories[selected.category]}</span>
          </div>
          <h3 className="mt-4 font-display text-2xl font-semibold text-white">{selected.name}</h3>
          <p className="mt-2 font-display text-lg leading-snug text-ink">{selected.question[lang]}</p>
          <div className="mt-4 flex items-baseline gap-4 rounded-xl border p-4" style={{ borderColor: `${CATEGORY_COLOR[selected.category]}55`, background: `${CATEGORY_COLOR[selected.category]}0d` }}>
            <span className="shrink-0 font-display text-3xl font-semibold text-white">{selected.keyResult.value}</span>
            <span className="text-sm leading-snug text-ink">{selected.keyResult.label[lang]}</span>
          </div>
          {selected.visuals?.[0] && selected.visuals[0].kind !== "code" && (
            <div className="mt-4"><Visuals visuals={[selected.visuals[0]]} lang={lang} color={CATEGORY_COLOR[selected.category]} compact /></div>
          )}
          <div className="mt-4 flex flex-wrap gap-1.5">{selected.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href={`/${lang}/projects/${selected.slug}/`} className="btn-primary py-2">{ui.details}</Link>
            <a href={selected.github} className="btn-ghost py-2" target="_blank" rel="noopener noreferrer">{ui.github} ↗</a>
            {selected.demoAnchor && <button type="button" className="btn-ghost py-2" onClick={() => scrollToId("lab")}>{ui.tryDemo}</button>}
          </div>
        </article>
      </div>

      {/* Liste simple de tous les projets (lisible sans interaction) */}
      <h3 className="era-label mb-4 mt-16" data-reveal>{ui.allProjects}</h3>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug} data-reveal>
            <Link href={`/${lang}/projects/${p.slug}/`} className="panel group flex h-full flex-col p-5 transition hover:border-white/25">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider" style={{ color: CATEGORY_COLOR[p.category] }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: CATEGORY_COLOR[p.category] }} />
                {ui.categories[p.category]}{p.featured ? ` · ★ ${ui.featured}` : ""}{p.status === "in-progress" ? ` · ${ui.inProgress}` : ""}
              </span>
              <span className="mt-2 font-display text-lg font-semibold leading-snug text-white">{p.name}</span>
              <span className="mt-1 text-sm text-ink-dim">{p.question[lang]}</span>
              <span className="mt-3 flex flex-1 items-end gap-2"><span className="font-display text-xl font-semibold text-white">{p.keyResult.value}</span></span>
              <span className="mt-3 text-sm text-ink-faint transition group-hover:text-white">{ui.details} →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
