"use client";
// Curseur personnalisé : une petite étoile entourée d'un réticule de visée.
import { useEffect, useRef } from "react";
import { cosmos } from "@/lib/store";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onMoveMouse = (e: PointerEvent) => cosmos.set({ mouse: { x: (e.clientX / innerWidth) * 2 - 1, y: -(e.clientY / innerHeight) * 2 + 1 } });
    window.addEventListener("pointermove", onMoveMouse, { passive: true });
    if (!fine || reduced) return () => window.removeEventListener("pointermove", onMoveMouse);

    document.body.classList.add("custom-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0, hover = false;
    const onMove = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as HTMLElement | null;
      hover = !!t?.closest("a, button, input, textarea, select, [role='button'], label");
    };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${hover ? 1.7 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointermove", onMoveMouse);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden [@media(hover:hover)_and_(pointer:fine)]:block motion-reduce:!hidden">
      <div ref={dot} className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-white shadow-[0_0_12px_3px_var(--era)]" />
      <div ref={ring} className="absolute -left-4 -top-4 h-8 w-8 transition-[scale] duration-200">
        <svg viewBox="0 0 32 32" className="h-full w-full" fill="none" stroke="var(--era)" strokeWidth="1">
          <circle cx="16" cy="16" r="11" opacity="0.7" />
          <path d="M16 1v6M16 25v6M1 16h6M25 16h6" opacity="0.9" />
        </svg>
      </div>
    </div>
  );
}
