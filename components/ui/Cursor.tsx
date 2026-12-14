"use client";
// Suivi de la souris pour l'univers (gravité des particules, parallaxe du Fil).
// Le curseur du navigateur reste le curseur normal.
import { useEffect } from "react";
import { cosmos } from "@/lib/store";

export default function Cursor() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => cosmos.set({ mouse: { x: (e.clientX / innerWidth) * 2 - 1, y: -(e.clientY / innerHeight) * 2 + 1 } });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
