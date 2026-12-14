"use client";
// Petit « store » partagé sans dépendance : l'état du voyage dans le temps.
// Le ScrollTracker l'alimente, le HUD, le Fil et la 3D l'écoutent.
import { useSyncExternalStore } from "react";

export type CosmosState = {
  progress: number; // 0 → 1 sur toute la page
  era: number; // ère courante (0 à 9)
  eraProgress: number; // 0 → 1 à l'intérieur de l'ère courante
  bang: number; // horodatage (ms) du déclenchement du Big Bang, 0 = pas encore
  introDone: boolean;
  mouse: { x: number; y: number }; // position normalisée -1 → 1
  sound: boolean;
  gl: boolean | null; // null = pas encore décidé, true = 3D, false = 2D
};

let state: CosmosState = { progress: 0, era: 0, eraProgress: 0, bang: 0, introDone: false, mouse: { x: 0, y: 0 }, sound: false, gl: null };
const listeners = new Set<() => void>();

export const cosmos = {
  get: () => state,
  set(patch: Partial<CosmosState>) {
    state = { ...state, ...patch };
    listeners.forEach((l) => l());
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => { listeners.delete(l); };
  },
};

/** Hook React : se réabonne seulement à la valeur choisie */
export function useCosmos<T>(select: (s: CosmosState) => T): T {
  return useSyncExternalStore(cosmos.subscribe, () => select(state), () => select(state));
}
