"use client";
// Bandeau défilant de prix SIMULÉS (marche aléatoire log-normale), clairement signalés.
import { useEffect, useState } from "react";
import { gaussian, rng } from "@/lib/random";

const SYMBOLS = ["ALPHA", "BETA", "GAMMA", "DELTA", "VEGA", "THETA", "SIGMA", "RHO", "KAPPA", "LAMBDA"];

export default function Ticker({ label, title }: { label: string; title: string }) {
  const [quotes, setQuotes] = useState(() => {
    const r = rng(7);
    return SYMBOLS.map((s) => ({ s, p: 50 + r() * 150, c: 0 }));
  });

  useEffect(() => {
    const n = gaussian(rng(Date.now() % 100000));
    const id = setInterval(() => {
      // Mouvement brownien géométrique : P(t+1) = P(t) · exp(σ√dt · Z)
      setQuotes((q) => q.map((x) => { const r = 0.004 * n(); return { s: x.s, p: x.p * Math.exp(r), c: x.c + r }; }));
    }, 2500);
    return () => clearInterval(id);
  }, []);

  const items = quotes.map((q) => (
    <span key={q.s} className="inline-flex items-center gap-2 px-4">
      <span className="text-ink-dim">{q.s}</span>
      <span className="text-ink">{q.p.toFixed(2)}</span>
      <span className={q.c >= 0 ? "text-up" : "text-down"}>{q.c >= 0 ? "▲" : "▼"} {(q.c * 100).toFixed(2)}%</span>
    </span>
  ));

  return (
    <div className="ticker relative flex h-7 items-center overflow-hidden border-b border-space-line bg-space-deep font-mono text-[11px]" title={title}>
      <span className="z-10 flex h-full shrink-0 items-center border-r border-space-line bg-space-deep px-3 text-[10px] tracking-widest text-bang-gold shadow-[8px_0_12px_#05060A]" aria-label={title}>● {label}</span>
      <div className="ticker-track flex whitespace-nowrap" aria-hidden>
        <span className="flex">{items}</span>
        <span className="flex">{items}</span>
      </div>
    </div>
  );
}
