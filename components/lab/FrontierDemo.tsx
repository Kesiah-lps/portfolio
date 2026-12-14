"use client";
// ─────────────────────────────────────────────────────────────
// DÉMO 2 : LA FRONTIÈRE EFFICIENTE « GALAXIE »
// Des milliers de portefeuilles aléatoires forment un nuage d'étoiles
// (risque en abscisse, rendement en ordonnée). Le portefeuille au meilleur
// ratio de Sharpe brille comme un soleil ; celui de variance minimale aussi.
// Mode « A / B » : mon exemple fil rouge (vol 20 % et 30 %, ρ = 0,3)
// → variance minimale à 76,6 % / 23,4 %, volatilité 18,7 %.
// Rendements attendus et corrélations : hypothèses SIMULÉES.
// ─────────────────────────────────────────────────────────────
import { useEffect, useMemo, useRef, useState } from "react";
import { rng } from "@/lib/random";
import { covariance, type Matrix } from "@/lib/quant";
import { fmtPct, useCanvas } from "./useCanvas";
import type { Lang } from "@/content/types";

type Universe = { names: string[]; mu: number[]; vols: number[]; corr: Matrix };

const FIVE: Universe = {
  names: ["Actions EU", "Actions US", "Émergents", "Obligations", "Or"],
  mu: [0.07, 0.08, 0.09, 0.03, 0.045],
  vols: [0.18, 0.17, 0.24, 0.06, 0.15],
  corr: [
    [1, 0.8, 0.65, 0.1, 0.05],
    [0.8, 1, 0.6, 0.05, 0.0],
    [0.65, 0.6, 1, 0.1, 0.15],
    [0.1, 0.05, 0.1, 1, 0.25],
    [0.05, 0.0, 0.15, 0.25, 1],
  ],
};
const FIVE_EN = ["EU equities", "US equities", "Emerging", "Bonds", "Gold"];
const AB: Universe = { names: ["A", "B"], mu: [0.06, 0.09], vols: [0.2, 0.3], corr: [[1, 0.3], [0.3, 1]] };
const RF = 0.02; // taux sans risque supposé

type Pf = { w: number[]; ret: number; vol: number; sharpe: number };

function portfolios(u: Universe, n: number, seed: number): Pf[] {
  const S = covariance(u.vols, u.corr);
  const r = rng(seed);
  const k = u.mu.length;
  const out: Pf[] = [];
  for (let i = 0; i < n; i++) {
    // Poids aléatoires positifs qui somment à 1 (loi de Dirichlet)
    let w = Array.from({ length: k }, () => -Math.log(r() + 1e-12));
    if (k === 2) w = [i / (n - 1), 1 - i / (n - 1)]; // en 2 actifs : on balaie toute la courbe
    const s = w.reduce((a, b) => a + b, 0);
    w = w.map((x) => x / s);
    const ret = w.reduce((a, wi, j) => a + wi * u.mu[j], 0);
    let v = 0;
    for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) v += w[a] * w[b] * S[a][b];
    const vol = Math.sqrt(v);
    out.push({ w, ret, vol, sharpe: (ret - RF) / vol });
  }
  return out;
}

export default function FrontierDemo({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const [mode, setMode] = useState<"five" | "ab">("five");
  const [seed, setSeed] = useState(3);
  const [hover, setHover] = useState<Pf | null>(null);
  const [ref, size] = useCanvas(340);
  const scale = useRef<{ x: (v: number) => number; y: (v: number) => number } | null>(null);

  const u = mode === "five" ? FIVE : AB;
  const names = mode === "five" ? (fr ? FIVE.names : FIVE_EN) : AB.names;
  const data = useMemo(() => portfolios(u, mode === "five" ? 4000 : 1001, seed), [u, mode, seed]);
  const best = useMemo(() => data.reduce((a, b) => (b.sharpe > a.sharpe ? b : a)), [data]);
  const minVar = useMemo(() => data.reduce((a, b) => (b.vol < a.vol ? b : a)), [data]);

  useEffect(() => {
    const c = ref.current?.getContext("2d");
    if (!c || !size.w) return;
    const { w, h } = size;
    const pad = { l: 44, r: 12, t: 12, b: 28 };
    const vx = [Math.min(...data.map((d) => d.vol)) * 0.85, Math.max(...data.map((d) => d.vol)) * 1.05];
    const ry = [Math.min(...data.map((d) => d.ret)) * 0.9, Math.max(...data.map((d) => d.ret)) * 1.05];
    const x = (v: number) => pad.l + ((v - vx[0]) / (vx[1] - vx[0])) * (w - pad.l - pad.r);
    const y = (v: number) => h - pad.b - ((v - ry[0]) / (ry[1] - ry[0])) * (h - pad.t - pad.b);
    scale.current = { x, y };
    c.clearRect(0, 0, w, h);
    // Axes
    c.strokeStyle = "rgba(255,255,255,0.08)"; c.fillStyle = "#6B7283"; c.font = "10px JetBrains Mono Variable, monospace";
    for (let i = 0; i <= 4; i++) {
      const vv = vx[0] + ((vx[1] - vx[0]) * i) / 4, rr = ry[0] + ((ry[1] - ry[0]) * i) / 4;
      c.beginPath(); c.moveTo(x(vv), pad.t); c.lineTo(x(vv), h - pad.b); c.stroke();
      c.fillText(fmtPct(vv, lang, 0), x(vv) - 10, h - 10);
      c.fillText(fmtPct(rr, lang, 1), 2, y(rr) + 3);
    }
    c.fillText(fr ? "volatilité →" : "volatility →", w - 85, h - pad.b - 6);
    c.save(); c.translate(12, pad.t + 70); c.rotate(-Math.PI / 2); c.fillText(fr ? "rendement →" : "return →", 0, 0); c.restore();
    // Nuage d'étoiles coloré selon le Sharpe
    const sMin = Math.min(...data.map((d) => d.sharpe)), sMax = best.sharpe;
    for (const d of data) {
      const t = (d.sharpe - sMin) / (sMax - sMin + 1e-9);
      c.fillStyle = `rgba(${Math.round(111 + t * 134)},${Math.round(183 - t * 0)},${Math.round(255 - t * 148)},${0.25 + t * 0.6})`;
      c.beginPath(); c.arc(x(d.vol), y(d.ret), mode === "five" ? 1.3 : 1.8, 0, Math.PI * 2); c.fill();
    }
    // Les deux « soleils »
    const sun = (p: Pf, color: string, label: string) => {
      const g = c.createRadialGradient(x(p.vol), y(p.ret), 0, x(p.vol), y(p.ret), 22);
      g.addColorStop(0, "#fff"); g.addColorStop(0.25, color); g.addColorStop(1, "transparent");
      c.fillStyle = g; c.beginPath(); c.arc(x(p.vol), y(p.ret), 22, 0, Math.PI * 2); c.fill();
      c.fillStyle = color; c.font = "11px JetBrains Mono Variable, monospace";
      c.fillText(label, Math.min(w - 120, x(p.vol) + 14), y(p.ret) - 10);
    };
    sun(minVar, "#22D3EE", fr ? "Variance min." : "Min variance");
    sun(best, "#F5C26B", fr ? "Sharpe max ☀" : "Max Sharpe ☀");
    if (hover) { c.strokeStyle = "#fff"; c.beginPath(); c.arc(x(hover.vol), y(hover.ret), 5, 0, Math.PI * 2); c.stroke(); }
  }, [data, size, ref, best, minVar, hover, lang, fr, mode]);

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = scale.current;
    if (!s) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    let bestD = 400, found: Pf | null = null;
    for (const d of data) { const dx = s.x(d.vol) - mx, dy = s.y(d.ret) - my, dd = dx * dx + dy * dy; if (dd < bestD) { bestD = dd; found = d; } }
    setHover(found);
  };

  const shown = hover ?? best;
  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="space-y-5">
        <p className="text-sm leading-relaxed text-ink-dim">
          {mode === "five"
            ? fr ? "4 000 portefeuilles aléatoires de 5 classes d'actifs. Chaque étoile est un portefeuille. Le soleil doré est celui qui rémunère le mieux chaque unité de risque." : "4,000 random portfolios of 5 asset classes. Each star is a portfolio. The golden sun pays the most per unit of risk."
            : fr ? "Mon exemple fil rouge : A (vol 20 %) et B (vol 30 %), corrélation 0,3. Le portefeuille de variance minimale est moins risqué que A seul." : "My running example: A (vol 20%) and B (vol 30%), correlation 0.3. The minimum-variance portfolio is less risky than A alone."}
        </p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Mode">
          <button type="button" role="radio" aria-checked={mode === "five"} onClick={() => setMode("five")} className={`chip ${mode === "five" ? "border-[var(--era)] text-white" : ""}`}>{fr ? "5 actifs" : "5 assets"}</button>
          <button type="button" role="radio" aria-checked={mode === "ab"} onClick={() => setMode("ab")} className={`chip ${mode === "ab" ? "border-[var(--era)] text-white" : ""}`}>{fr ? "A / B (fil rouge)" : "A / B (running example)"}</button>
          {mode === "five" && <button type="button" onClick={() => setSeed((s) => s + 1)} className="chip">↻</button>}
        </div>
        <div className="rounded-xl border border-space-line p-4" aria-live="polite">
          <p className="font-mono text-[11px] text-ink-faint">{hover ? (fr ? "Portefeuille survolé" : "Hovered portfolio") : fr ? "☀ Sharpe maximal" : "☀ Max Sharpe"}</p>
          <p className="mt-1 font-mono text-sm text-white">
            {fr ? "Rendement" : "Return"} {fmtPct(shown.ret, lang)} · Vol {fmtPct(shown.vol, lang)} · Sharpe {shown.sharpe.toFixed(2)}
          </p>
          <ul className="mt-3 space-y-1">
            {shown.w.map((wi, i) => (
              <li key={i} className="flex items-center gap-2 text-xs">
                <span className="w-24 shrink-0 text-ink-dim">{names[i]}</span>
                <span className="h-1.5 flex-1 rounded-full bg-space-line"><span className="block h-1.5 rounded-full bg-[var(--era)]" style={{ width: `${wi * 100}%` }} /></span>
                <span className="w-12 text-right font-mono text-ink">{fmtPct(wi, lang)}</span>
              </li>
            ))}
          </ul>
          {mode === "ab" && (
            <p className="mt-3 text-xs text-signal">
              {fr ? "Variance min." : "Min variance"} : A {fmtPct(minVar.w[0], lang)} / B {fmtPct(minVar.w[1], lang)} · vol {fmtPct(minVar.vol, lang)}
            </p>
          )}
        </div>
        <p className="text-[11px] text-ink-faint">{fr ? `Rendements attendus et corrélations : hypothèses simulées. Taux sans risque : ${fmtPct(RF, lang, 0)}.` : `Expected returns and correlations are simulated assumptions. Risk-free rate: ${fmtPct(RF, lang, 0)}.`}</p>
      </div>
      <div className="min-w-0">
        <canvas ref={ref} onPointerMove={onMove} onPointerLeave={() => setHover(null)} role="img" aria-label={fr ? "Nuage de portefeuilles : risque contre rendement" : "Portfolio cloud: risk vs return"} />
      </div>
    </div>
  );
}
