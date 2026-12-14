"use client";
// Choisit entre l'univers 3D (chargé en arrière-plan, après le contenu)
// et la version 2D complète si WebGL est indisponible ou l'appareil trop faible.
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { canRun3D } from "@/lib/hooks";
import { cosmos } from "@/lib/store";
import Cosmos2D from "./Cosmos2D";

// La 3D n'est jamais dans le premier téléchargement : chargement différé
const CosmosGL = dynamic(() => import("./CosmosGL"), { ssr: false });

export default function Cosmos() {
  const [mode, setMode] = useState<"none" | "gl" | "2d" | "still">("none");
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = !reduced && canRun3D();
    cosmos.set({ gl });
    setMode(gl ? "gl" : reduced ? "still" : "2d");
  }, []);
  return (
    <div className="no-print pointer-events-none fixed inset-0 z-0" aria-hidden>
      {/* Lueur de fond, visible avant même le chargement de la 3D */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(245,194,107,0.07),transparent_60%)]" />
      {mode === "gl" && <CosmosGL />}
      {(mode === "2d" || mode === "still") && <Cosmos2D still={mode === "still"} />}
    </div>
  );
}
