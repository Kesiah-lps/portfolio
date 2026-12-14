"use client";
// Navigation douce vers une section, compatible avec Lenis (smooth scroll)
type LenisLike = { scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; immediate?: boolean }) => void };

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  const offset = -96;
  if (lenis) lenis.scrollTo(el, { offset });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
  // Le focus suit la navigation (lecteurs d'écran, clavier)
  const heading = el.querySelector<HTMLElement>("h1, h2");
  heading?.setAttribute("tabindex", "-1");
  setTimeout(() => heading?.focus({ preventScroll: true }), 600);
}
