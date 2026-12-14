"use client";
// ─────────────────────────────────────────────────────────────
// DÉMO 3 : LE PIÈGE DU BACKTEST
// On génère N stratégies SANS AUCUN AVANTAGE (rendements de moyenne nulle).
// La « meilleure » affiche pourtant un Sharpe flatteur, par pur hasard.
// Leçon : le surapprentissage vient du nombre d'essais.
// Ordre de grandeur : Sharpe max ≈ √(2 ln N) / √(années).
// ─────────────────────────────────────────────────────────────
import { useEffect, useMemo, useState } from "react";
import { gaussian, rng } from "@/lib/random";
import Slider from "./Slider";
import { useCanvas } from "./useCanvas";
import type { Lang } from "@/content/types";

export default function BacktestTrapDemo({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const [n, setN] = useState(100);
  const [years, setYears] = useState(1);
  const [seed, setSeed] = useState(11);
  const [ref, size] = useCanvas(320);

  const sim = useMemo(() => {
    const days = Math.round(252 * years);
    const z = gaussian(rng(seed));
    const curves: Float32Array[] = [];
    const sharpes: number[] = [];
    for (let s = 0; s < n; s++) {
      const c = new Float32Array(days + 1);
      let sum = 0, sum2 = 0;
      for (let d = 0; d < days; d++) {
        const r = 0.01 * z(); // 1 % de volatilité quotidienne, espérance nulle
        sum += r; sum2 += r * r;
        c[d + 1] = c[d] + r;
      }
      const mean = sum / days, sd = Math.sqrt(sum2 / days - mean * mean);
      sharpes.push((mean / sd) * Math.sqrt(252));
      curves.push(c);
    }
    const bestIdx = sharpes.indexOf(Math.max(...sharpes));
    return { curves, sharpes, bestIdx, days, theory: Math.sqrt(2 * Math.log(Math.max(2, n))) / Math.sqrt(years) };
  }, [n, years, seed]);

  useEffect(() => {
    const c = ref.current?.getContext("2d");
    if (!c || !size.w) return;
    const { w, h } = size;
    c.clearRect(0, 0, w, h);
    let lo = 0, hi = 0;
    for (const cv of sim.curves) for (const v of cv) { if (v < lo) lo = v; if (v > hi) hi = v; }
    const x = (d: number) => 6 + (d / sim.days) * (w - 12);
    const y = (v: number) => h - 20 - ((v - lo) / (hi - lo || 1)) * (h - 34);
    c.strokeStyle = "rgba(255,255,255,0.1)"; c.beginPath(); c.moveTo(0, y(0)); c.lineTo(w, y(0)); c.stroke();
    const step = Math.max(1, Math.floor(sim.days / 300));
    sim.curves.forEach((cv, i) => {
      if (i === sim.bestIdx) return;
      c.strokeStyle = "rgba(139,92,246,0.18)";
      c.beginPath(); c.moveTo(x(0), y(cv[0]));
      for (let d = step; d <= sim.days; d += step) c.lineTo(x(d), y(cv[d]));
      c.stroke();
    });
    // La « meilleure » stratégie, en or
    const b = sim.curves[sim.bestIdx];
    c.strokeStyle = "#F5C26B"; c.lineWidth = 2; c.shadowColor = "#F5C26B"; c.shadowBlur = 10;
    c.beginPath(); c.moveTo(x(0), y(b[0]));
    for (let d = step; d <= sim.days; d += step) c.lineTo(x(d), y(b[d]));
    c.stroke(); c.lineWidth = 1; c.shadowBlur = 0;
    c.fillStyle = "#6B7283"; c.font = "10px JetBrains Mono Variable, monospace";
    c.fillText(fr ? "rendement cumulé" : "cumulative return", 8, 14);
    c.fillText(`${years} ${fr ? (years > 1 ? "ans" : "an") : years > 1 ? "years" : "year"} →`, w - 60, h - 5);
  }, [sim, size, ref, fr, years]);

  const best = sim.sharpes[sim.bestIdx];
  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="space-y-5">
        <p className="text-sm leading-relaxed text-ink-dim">
          {fr
            ? "Chaque courbe est une stratégie qui n'a strictement aucun avantage : du pur hasard. Testez-en assez, et la meilleure aura l'air géniale."
            : "Every curve is a strategy with zero edge: pure chance. Test enough of them and the best one will look brilliant."}
        </p>
        <Slider id="bt-n" label={fr ? "Nombre de stratégies testées" : "Strategies tested"} value={n} min={1} max={500} step={1} onChange={setN} display={String(n)} />
        <Slider id="bt-y" label={fr ? "Durée du backtest (années)" : "Backtest length (years)"} value={years} min={1} max={10} step={1} onChange={setYears} display={String(years)} />
        <button type="button" className="btn-ghost w-full py-2 text-xs" onClick={() => setSeed((s) => s + 1)}>↻ {fr ? "Relancer" : "Re-run"}</button>
        <div className="rounded-xl border border-bang-gold/40 p-4" aria-live="polite">
          <p className="font-mono text-[11px] text-ink-faint">{fr ? "Sharpe de la « meilleure » stratégie" : "Sharpe of the “best” strategy"}</p>
          <p className="font-display text-4xl font-semibold text-bang-gold">{best.toFixed(2)}</p>
          <p className="mt-1 text-xs text-ink-dim">{fr ? "Attendu par pur hasard ≈ " : "Expected from pure luck ≈ "}<span className="font-mono text-white">{sim.theory.toFixed(2)}</span></p>
          <p className="mt-3 text-xs leading-relaxed text-ink-dim">
            {fr
              ? "Vrai avantage de chaque stratégie : 0. Avant de croire un backtest, demandez combien d'essais ont été faits, et validez hors échantillon."
              : "True edge of every strategy: 0. Before trusting a backtest, ask how many trials were run, and validate out of sample."}
          </p>
        </div>
      </div>
      <div className="min-w-0">
        <canvas ref={ref} role="img" aria-label={fr ? `${n} stratégies aléatoires, la meilleure en or` : `${n} random strategies, the best in gold`} />
      </div>
    </div>
  );
}
