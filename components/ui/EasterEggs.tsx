"use client";
// Easter eggs : code Konami (↑↑↓↓←→←→BA) et commande « blackhole » → le trou noir aspire la page.
import { useEffect } from "react";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export default function EasterEggs() {
  useEffect(() => {
    let i = 0;
    let busy = false;
    const blackhole = () => {
      if (busy || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      busy = true;
      document.documentElement.classList.add("blackhole-active");
      setTimeout(() => { document.documentElement.classList.remove("blackhole-active"); busy = false; }, 4600);
    };
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = k === KONAMI[i] ? i + 1 : k === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) { i = 0; blackhole(); }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("blackhole", blackhole);
    // Un petit mot pour les curieux qui ouvrent la console
    console.log("%c✦ KL-OS", "color:#F5C26B;font-size:16px", "\nTry the Konami code, or press ` and type 'help'.");
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("blackhole", blackhole); };
  }, []);
  return null;
}
