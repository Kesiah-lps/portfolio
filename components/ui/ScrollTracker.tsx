"use client";
// Suit le défilement : ère courante, progression, couleur dominante (--era).
import { useEffect } from "react";
import { cosmos } from "@/lib/store";
import { eras } from "@/content/eras";

export default function ScrollTracker() {
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - vh);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-era]"));
      let era = 1;
      let eraProgress = 0;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= vh * 0.5) {
          era = Number(s.dataset.era);
          eraProgress = Math.min(1, Math.max(0, (vh * 0.5 - r.top) / Math.max(1, r.height)));
        }
      }
      // En bas de page, on est forcément dans la dernière ère
      if (progress > 0.995 && sections.length) { era = Number(sections[sections.length - 1].dataset.era); eraProgress = 1; }
      const prev = cosmos.get();
      if (prev.era !== era) doc.style.setProperty("--era", eras[era]?.color ?? "#F5C26B");
      cosmos.set({ progress, era, eraProgress });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
