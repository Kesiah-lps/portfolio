"use client";
// ÈRE 7 : LE LABORATOIRE DES LOIS PHYSIQUES (démos quant interactives)
// Les démos ne se chargent que lorsque la section approche de l'écran.
import dynamic from "next/dynamic";
import { useState } from "react";
import { useInView } from "@/lib/hooks";
import type { Lang } from "@/content/types";
import type { UI } from "@/content/ui";

const MonteCarloDemo = dynamic(() => import("@/components/lab/MonteCarloDemo"), { ssr: false });
const FrontierDemo = dynamic(() => import("@/components/lab/FrontierDemo"), { ssr: false });
const BacktestTrapDemo = dynamic(() => import("@/components/lab/BacktestTrapDemo"), { ssr: false });

export default function Lab({ lang, ui }: { lang: Lang; ui: UI }) {
  const fr = lang === "fr";
  const tabs = [
    { id: "monte-carlo", label: fr ? "Monte Carlo · Cholesky" : "Monte Carlo · Cholesky", law: fr ? "Loi n°1 : le hasard corrélé" : "Law #1: correlated randomness" },
    { id: "frontier", label: fr ? "Frontière efficiente" : "Efficient frontier", law: fr ? "Loi n°2 : la diversification" : "Law #2: diversification" },
    { id: "backtest", label: fr ? "Le piège du backtest" : "The backtest trap", law: fr ? "Loi n°3 : le hasard déguisé" : "Law #3: luck in disguise" },
  ];
  const [tab, setTab] = useState(tabs[0].id);
  const [ref, seen] = useInView<HTMLDivElement>("400px");

  return (
    <div ref={ref}>
      <p className="mb-6 max-w-2xl text-ink-dim" data-reveal>{ui.labIntro}</p>
      <div className="panel overflow-hidden" data-reveal>
        <div role="tablist" aria-label="Demos" className="flex overflow-x-auto border-b border-space-line">
          {tabs.map((t) => (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => {
                const i = tabs.findIndex((x) => x.id === tab);
                if (e.key === "ArrowRight") setTab(tabs[(i + 1) % tabs.length].id);
                if (e.key === "ArrowLeft") setTab(tabs[(i + tabs.length - 1) % tabs.length].id);
              }}
              className={`shrink-0 border-b-2 px-5 py-4 text-left transition ${tab === t.id ? "border-[var(--era)] bg-white/[0.03]" : "border-transparent text-ink-dim hover:text-white"}`}
            >
              <span className="block font-mono text-[10px] uppercase tracking-widest text-ink-faint">{t.law}</span>
              <span className="block text-sm font-medium text-white">{t.label}</span>
            </button>
          ))}
          <span className="ml-auto hidden shrink-0 items-center px-5 font-mono text-[10px] tracking-widest text-bang-gold md:flex">● {ui.simulatedData.toUpperCase()}</span>
        </div>
        <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="min-h-[420px] p-5 md:p-7">
          {seen && tab === "monte-carlo" && <MonteCarloDemo lang={lang} />}
          {seen && tab === "frontier" && <FrontierDemo lang={lang} />}
          {seen && tab === "backtest" && <BacktestTrapDemo lang={lang} />}
        </div>
      </div>
    </div>
  );
}
