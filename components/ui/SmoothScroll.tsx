"use client";
// Défilement fluide (Lenis), désactivé si l'utilisateur préfère moins d'animations.
import { useEffect } from "react";
import Lenis from "lenis";

/** Lien direct (/#projects) : on recale la position une fois polices et mises en page stabilisées */
function settleHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id || !document.getElementById(id)) return;
  const go = () => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(y, { immediate: true }); else window.scrollTo(0, y);
  };
  document.fonts?.ready.then(() => { go(); setTimeout(go, 400); setTimeout(go, 1200); });
}

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { settleHash(); return; }
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -72 } });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    // Bloqué pendant l'intro
    const lock = () => (document.body.classList.contains("intro-lock") ? lenis.stop() : lenis.start());
    const mo = new MutationObserver(lock);
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    lock();
    settleHash();
    return () => { cancelAnimationFrame(raf); mo.disconnect(); lenis.destroy(); delete (window as unknown as { __lenis?: Lenis }).__lenis; };
  }, []);
  return null;
}
