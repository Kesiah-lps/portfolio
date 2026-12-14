"use client";
// ─────────────────────────────────────────────────────────────
// DÉMO 1 : MONTE CARLO PAR CHOLESKY (mon projet monte-carlo-engine, en direct)
// Portefeuille de 1 M€ réparti en 3 actifs (vol 20 / 30 / 25 %).
// On choisit la corrélation → on simule 100 000 jours → VaR 99 % et ES.
// Les trajectoires sur un an sont dessinées comme des traînées de comètes.
// Toutes les données sont SIMULÉES.
// ─────────────────────────────────────────────────────────────
import { useEffect, useMemo, useState } from "react";
import { covariance, expectedShortfall, simulateReturns, valueAtRisk, type Matrix } from "@/lib/quant";
import { gaussian, rng } from "@/lib/random";
import Slider from "./Slider";
import { fmtEur, fmtPct, useCanvas } from "./useCanvas";
import type { Lang } from "@/content/types";

const VOLS = [0.2, 0.3, 0.25];
const REAL: Matrix = [[1, 0.3, 0.5], [0.3, 1, 0.4], [0.5, 0.4, 1]]; // corrélations de mon notebook
const AMOUNT = 1_000_000 / 3;
const N_DAYS = 100_000;

type Preset = "indep" | "real" | "crisis" | "custom";

export default function MonteCarloDemo({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const [preset, setPreset] = useState<Preset>("real");
  const [rho, setRho] = useState(0.4);
  const [nPaths, setNPaths] = useState(80);
  const [seed, setSeed] = useState(1);
  const [histRef, hist] = useCanvas(180);
  const [pathRef, path] = useCanvas(260);

  const corr: Matrix = useMemo(() => {
    if (preset === "real") return REAL;
    const r = preset === "indep" ? 0 : preset === "crisis" ? 0.9 : rho;
    return [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j ? 1 : r)));
  }, [preset, rho]);

  // Simulation (rapide : environ 20 ms pour 100 000 jours)
  const result = useMemo(() => {
    const sigma = covariance(VOLS, corr);
    const normal = gaussian(rng(seed));
    const r = simulateReturns(sigma, N_DAYS, normal);
    const pnl = new Float64Array(N_DAYS);
    for (let d = 0; d < N_DAYS; d++) pnl[d] = (r[0][d] + r[1][d] + r[2][d]) * AMOUNT;
    let loss20 = 0;
    for (let d = 0; d < N_DAYS; d++) if (pnl[d] < -20000) loss20++;
    // Trajectoires sur un an (252 jours) : valeur du portefeuille
    const pr = simulateReturns(sigma, 252 * nPaths, gaussian(rng(seed + 99)));
    const paths: Float64Array[] = [];
    for (let p = 0; p < nPaths; p++) {
      const v = new Float64Array(253); v[0] = 1;
      for (let t = 0; t < 252; t++) { const k = p * 252 + t; v[t + 1] = v[t] * (1 + (pr[0][k] + pr[1][k] + pr[2][k]) / 3); }
      paths.push(v);
    }
    return { pnl, var99: valueAtRisk(pnl), es99: expectedShortfall(pnl), p20: loss20 / N_DAYS, paths };
  }, [corr, nPaths, seed]);

  // Histogramme du P&L avec la ligne de VaR
  useEffect(() => {
    const c = histRef.current?.getContext("2d");
    if (!c || !hist.w) return;
    const { w, h } = hist;
    c.clearRect(0, 0, w, h);
    const lo = -60000, hi = 60000, bins = 90;
    const counts = new Array(bins).fill(0);
    for (const v of result.pnl) { const b = Math.floor(((v - lo) / (hi - lo)) * bins); if (b >= 0 && b < bins) counts[b]++; }
    const max = Math.max(...counts);
    const bw = w / bins;
    const varX = ((-result.var99 - lo) / (hi - lo)) * w;
    counts.forEach((n, i) => {
      const x = i * bw;
      const bh = (n / max) * (h - 30);
      c.fillStyle = x + bw < varX ? "#F87171" : "rgba(217,70,239,0.55)";
      c.fillRect(x + 0.5, h - 18 - bh, bw - 1, bh);
    });
    c.strokeStyle = "#F87171"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(varX, 4); c.lineTo(varX, h - 18); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#F87171"; c.font = "11px JetBrains Mono Variable, monospace";
    c.fillText(`VaR 99 % = ${fmtEur(result.var99, lang)}`, Math.min(w - 170, varX + 6), 16);
    c.fillStyle = "#6B7283";
    c.fillText(fmtEur(lo, lang), 2, h - 4); c.fillText("0 €", w / 2 - 8, h - 4); c.fillText(fmtEur(hi, lang), w - 70, h - 4);
  }, [result, hist, histRef, lang]);

  // Trajectoires en comètes, dessinées progressivement
  useEffect(() => {
    const c = pathRef.current?.getContext("2d");
    if (!c || !path.w) return;
    const { w, h } = path;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Échelle verticale ajustée aux trajectoires simulées
    let lo = 1, hi = 1;
    for (const v of result.paths) for (const x of v) { if (x < lo) lo = x; if (x > hi) hi = x; }
    lo -= 0.03; hi += 0.03;
    const y = (v: number) => h - 16 - ((v - lo) / (hi - lo)) * (h - 28);
    const x = (t: number) => (t / 252) * (w - 10) + 4;
    let raf = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      const upto = reduced ? 252 : Math.min(252, Math.floor(((now - t0) / 1600) * 252));
      c.clearRect(0, 0, w, h);
      c.strokeStyle = "rgba(255,255,255,0.08)"; c.beginPath(); c.moveTo(0, y(1)); c.lineTo(w, y(1)); c.stroke();
      c.fillStyle = "#6B7283"; c.font = "10px JetBrains Mono Variable, monospace";
      c.fillText(fr ? "1 M€ investi" : "€1M invested", 6, y(1) - 5);
      c.fillText(fr ? "1 an →" : "1 year →", w - 50, h - 4);
      for (const v of result.paths) {
        // Traînée : plus lumineuse vers la tête de la comète
        // (le corps en une passe, puis la queue en 4 segments de plus en plus lumineux)
        const rgb = v[upto] >= 1 ? "111,183,255" : "217,70,239";
        const seg = (from: number, to: number, a: number) => {
          if (to <= from) return;
          c.strokeStyle = `rgba(${rgb},${a})`;
          c.beginPath(); c.moveTo(x(from), y(v[from]));
          for (let t = from + 1; t <= to; t++) c.lineTo(x(t), y(v[t]));
          c.stroke();
        };
        const tail = Math.max(0, upto - 60);
        seg(0, tail, 0.06);
        for (let k = 0; k < 4; k++) seg(Math.max(0, tail + k * 15), Math.min(upto, tail + (k + 1) * 15), 0.12 + k * 0.14);
        c.fillStyle = "#fff"; c.beginPath(); c.arc(x(upto), y(v[upto]), 1.6, 0, Math.PI * 2); c.fill();
      }
      if (upto < 252) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [result, path, pathRef, fr]);

  const presets: { id: Preset; label: string }[] = [
    { id: "indep", label: fr ? "Indépendants (ρ = 0)" : "Independent (ρ = 0)" },
    { id: "real", label: fr ? "Corrélation réelle" : "Realistic" },
    { id: "crisis", label: fr ? "Crise (ρ = 0,9)" : "Crisis (ρ = 0.9)" },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="space-y-5">
        <p className="text-sm leading-relaxed text-ink-dim">
          {fr
            ? "1 M€ réparti en 3 actifs. La décomposition de Cholesky (Σ = LLᵀ) transforme des chocs indépendants en rendements corrélés. Augmentez la corrélation : la diversification s'effondre."
            : "€1M split across 3 assets. Cholesky decomposition (Σ = LLᵀ) turns independent shocks into correlated returns. Raise the correlation: diversification collapses."}
        </p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={fr ? "Scénario" : "Scenario"}>
          {presets.map((p) => (
            <button key={p.id} type="button" role="radio" aria-checked={preset === p.id} onClick={() => setPreset(p.id)} className={`chip ${preset === p.id ? "border-[var(--era)] text-white" : ""}`}>
              {p.label}
            </button>
          ))}
        </div>
        <Slider id="mc-rho" label={fr ? "Corrélation ρ (personnalisée)" : "Correlation ρ (custom)"} value={rho} min={-0.4} max={0.95} step={0.05} onChange={(v) => { setRho(v); setPreset("custom"); }} display={rho.toFixed(2)} />
        <Slider id="mc-paths" label={fr ? "Trajectoires affichées" : "Paths shown"} value={nPaths} min={20} max={200} step={10} onChange={setNPaths} display={String(nPaths)} />
        <button type="button" className="btn-ghost w-full py-2 text-xs" onClick={() => setSeed((s) => s + 1)}>↻ {fr ? "Nouvelle simulation" : "New simulation"}</button>
        <dl className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-down/40 p-2"><dt className="text-[10px] text-ink-faint">VaR 99 %</dt><dd className="font-mono text-sm text-white">{fmtEur(result.var99, lang)}</dd></div>
          <div className="rounded-xl border border-down/40 p-2"><dt className="text-[10px] text-ink-faint">ES 99 %</dt><dd className="font-mono text-sm text-white">{fmtEur(result.es99, lang)}</dd></div>
          <div className="rounded-xl border border-space-line p-2"><dt className="text-[10px] text-ink-faint">{fr ? "P(perte > 20 k€)" : "P(loss > €20k)"}</dt><dd className="font-mono text-sm text-white">{fmtPct(result.p20, lang)}</dd></div>
        </dl>
      </div>
      <div className="min-w-0 space-y-3">
        <div>
          <p className="mb-1 font-mono text-[11px] text-ink-faint">{fr ? `Valeur du portefeuille sur 1 an · ${nPaths} trajectoires` : `Portfolio value over 1 year · ${nPaths} paths`}</p>
          <div className="w-full"><canvas ref={pathRef} role="img" aria-label={fr ? "Trajectoires simulées du portefeuille" : "Simulated portfolio paths"} /></div>
        </div>
        <div>
          <p className="mb-1 font-mono text-[11px] text-ink-faint">{fr ? "Distribution du P&L d'une journée · 100 000 jours simulés" : "One-day P&L distribution · 100,000 simulated days"}</p>
          <div className="w-full"><canvas ref={histRef} role="img" aria-label={`VaR 99 % ${fmtEur(result.var99, lang)}`} /></div>
        </div>
      </div>
    </div>
  );
}
