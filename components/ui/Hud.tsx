"use client";
// HUD de cockpit : ère en cours, âge de l'univers, horloges des marchés,
// langue, son, terminal et mode « Recruteur pressé ». Toujours accessible.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cosmos, useCosmos } from "@/lib/store";
import { eras, formatAge } from "@/content/eras";
import { markets, marketTime } from "@/lib/markets";
import { scrollToId } from "@/lib/nav";
import type { Lang } from "@/content/types";
import type { UI } from "@/content/ui";
import Ticker from "./Ticker";

/** Âge de l'univers interpolé (en échelle logarithmique) entre deux ères */
function ageAt(era: number, p: number) {
  const a = eras[era]?.age ?? 0;
  const b = eras[Math.min(era + 1, eras.length - 1)]?.age ?? a;
  if (a <= 0) return b * p;
  if (b <= a) return a;
  return Math.pow(10, Math.log10(a) + (Math.log10(b) - Math.log10(a)) * p);
}

export function Logo({ className = "" }: { className?: string }) {
  // Constellation « KL » : l'avatar du site
  const stars: [number, number][] = [[6, 4], [6, 16], [6, 28], [17, 9], [17, 24], [26, 4], [26, 28], [37, 28]];
  return (
    <svg viewBox="0 0 42 32" className={className} aria-hidden>
      <path d="M6 4L6 16L6 28M6 16L17 9L26 4M6 16L17 24L26 28M26 4L26 28L37 28" stroke="var(--era)" strokeWidth="0.8" fill="none" opacity="0.6" />
      {stars.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 1 ? 2.2 : 1.5} fill="#fff" />)}
    </svg>
  );
}

export default function Hud({ lang, ui }: { lang: Lang; ui: UI }) {
  const era = useCosmos((s) => s.era);
  const sound = useCosmos((s) => s.sound);
  const ageRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [clock, setClock] = useState<{ code: string; label: string; open: boolean }[]>([]);
  const [menu, setMenu] = useState(false);
  const other = lang === "fr" ? "en" : "fr";

  // Jauge temporelle : mise à jour directe du DOM (pas de re-rendu React à chaque frame)
  useEffect(() => {
    return cosmos.subscribe(() => {
      const s = cosmos.get();
      if (ageRef.current) ageRef.current.textContent = s.era >= 9 ? (lang === "fr" ? "13,80 Ga · maintenant" : "13.80 Gyr · now") : formatAge(ageAt(s.era, s.eraProgress), lang);
      if (barRef.current) barRef.current.style.transform = `scaleX(${s.progress})`;
    });
  }, [lang]);

  // Horloges des marchés, rafraîchies toutes les 20 s
  useEffect(() => {
    const tick = () => setClock(markets.map((m) => ({ code: m.code, ...marketTime(m) })));
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);

  // Fermer le menu mobile avec Échap
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const current = eras[era] ?? eras[1];

  return (
    <header className="no-print fixed inset-x-0 top-0 z-40">
      <div className="flex h-14 items-center gap-3 border-b border-space-line bg-space/95 px-4 backdrop-blur-md md:px-6">
        <button type="button" onClick={() => scrollToId("home")} className="flex shrink-0 items-center gap-2" aria-label="Kesiah Lopes, top">
          <Logo className="h-6 w-8" />
        </button>

        {/* Ère courante : nom poétique + titre fonctionnel */}
        <div className="min-w-0 flex-1 truncate font-mono text-[11px] leading-tight md:text-xs" aria-live="polite">
          <span className="hidden text-ink-faint sm:inline">{ui.era} {String(current.n).padStart(2, "0")} · </span>
          <span className="hidden sm:inline" style={{ color: "var(--era)" }}>{current.poetic[lang]}</span>
          <span className="hidden text-ink-faint sm:inline"> · </span>
          <span className="text-ink">{current.functional[lang]}</span>
        </div>

        {/* Âge de l'univers */}
        <div className="hidden shrink-0 text-right font-mono lg:block">
          <div className="text-[9px] uppercase tracking-widest text-ink-faint">{ui.universeAge}</div>
          <span ref={ageRef} className="text-xs tabular-nums text-ink">0 s</span>
        </div>

        {/* Horloges des marchés */}
        <ul className="hidden shrink-0 gap-3 font-mono text-[10px] xl:flex" aria-label={ui.markets}>
          {clock.map((c) => (
            <li key={c.code} className="flex items-center gap-1" title={`${c.code} ${c.open ? ui.open : ui.closed}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${c.open ? "bg-up shadow-[0_0_6px_#34D399]" : "bg-ink-faint"}`} aria-hidden />
              <span className="text-ink-faint">{c.code}</span>
              <span className="tabular-nums text-ink-dim">{c.label}</span>
              <span className="sr-only">{c.open ? ui.open : ui.closed}</span>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1">
          <a href={`/${other}/`} onClick={(e) => { e.preventDefault(); try { localStorage.setItem("lang", other); } catch {} location.href = `/${other}/${location.hash}`; }} className="rounded-md px-2 py-1 font-mono text-xs text-ink-dim hover:text-white" aria-label={ui.language} hrefLang={other}>
            {ui.switchTo}
          </a>
          <button type="button" onClick={() => cosmos.set({ sound: !sound })} className="hidden rounded-md p-2 text-ink-dim hover:text-white sm:block" aria-label={sound ? ui.soundOff : ui.soundOn} aria-pressed={sound}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M4 9v6h4l5 4V5L8 9H4z" />
              {sound ? <path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" /> : <path d="M17 9l5 6M22 9l-5 6" />}
            </svg>
          </button>
          <button type="button" onClick={() => window.dispatchEvent(new Event("open-terminal"))} className="hidden rounded-md p-2 font-mono text-xs text-ink-dim hover:text-white sm:block" aria-label={ui.terminal} title={`${ui.terminal} ( \` )`}>
            &gt;_
          </button>
          <Link href={`/${lang}/brief/`} className="ml-1 rounded-full border border-bang-gold/50 px-3 py-1.5 text-xs font-medium text-bang-gold transition hover:bg-bang-gold hover:text-space" title={ui.recruiterLong}>
            ⚡ <span className="hidden sm:inline">{ui.recruiter}</span><span className="sm:hidden">{ui.recruiterShort}</span>
          </Link>
          <button type="button" onClick={() => setMenu(true)} className="ml-1 rounded-md p-2 text-ink-dim hover:text-white lg:hidden" aria-label={ui.menu} aria-expanded={menu}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M4 7h16M4 12h16M4 17h10" /></svg>
          </button>
        </div>
      </div>

      {/* Barre de progression du voyage */}
      <div className="h-px w-full bg-space-line"><div ref={barRef} className="h-px origin-left bg-[var(--era)]" style={{ transform: "scaleX(0)" }} /></div>

      <div className="hidden sm:block"><Ticker label={ui.simulated} title={ui.simulatedTicker} /></div>

      {/* Menu mobile : toutes les ères */}
      {menu && (
        <div className="fixed inset-0 z-50 bg-space/95 backdrop-blur-lg lg:hidden" role="dialog" aria-modal="true" aria-label={ui.menu}>
          <div className="flex h-14 items-center justify-between border-b border-space-line px-4">
            <Logo className="h-6 w-8" />
            <button type="button" onClick={() => setMenu(false)} className="btn-ghost py-1.5 text-xs" autoFocus>{ui.close} ✕</button>
          </div>
          <nav className="px-6 py-6">
            <ol className="space-y-1">
              {eras.filter((e) => e.n > 0).map((e) => (
                <li key={e.id}>
                  <button type="button" onClick={() => { setMenu(false); setTimeout(() => scrollToId(e.id), 50); }} className={`flex w-full items-baseline gap-3 rounded-lg px-3 py-2.5 text-left ${e.n === era ? "bg-white/5" : ""}`}>
                    <span className="font-mono text-xs" style={{ color: e.color }}>{String(e.n).padStart(2, "0")}</span>
                    <span className="text-lg text-white">{e.functional[lang]}</span>
                    <span className="text-xs text-ink-faint">{e.poetic[lang]}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href="/Kesiah_Lopes_CV.pdf" className="btn-primary" download>{ui.downloadCv}</a>
              <button type="button" onClick={() => { setMenu(false); window.dispatchEvent(new Event("open-terminal")); }} className="btn-ghost font-mono">&gt;_ terminal</button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
