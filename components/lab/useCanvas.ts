"use client";
// Gère un <canvas> net sur tous les écrans (Retina) et redimensionnable.
import { useEffect, useRef, useState } from "react";

export function useCanvas(height: number) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ w: 0, h: height });
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ro = new ResizeObserver(() => {
      const w = c.parentElement?.clientWidth ?? 600;
      const d = Math.min(2, window.devicePixelRatio || 1);
      c.width = w * d; c.height = height * d;
      c.style.width = `${w}px`; c.style.height = `${height}px`;
      c.getContext("2d")?.setTransform(d, 0, 0, d, 0, 0);
      setSize({ w, h: height });
    });
    ro.observe(c.parentElement ?? c);
    return () => ro.disconnect();
  }, [height]);
  return [ref, size] as const;
}

export const fmtEur = (v: number, lang: string) =>
  new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);

export const fmtPct = (v: number, lang: string, d = 1) =>
  new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", { style: "percent", minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
