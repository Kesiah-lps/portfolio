import type { L } from "./types";

// ─────────────────────────────────────────────────────────────
// LES ÈRES COSMIQUES : une section du site par ère.
// id      → ancre de l'URL (ex. /en/#projects)
// poetic  → nom de l'ère ; functional → titre clair pour le recruteur
// age     → âge de l'univers (en secondes) au début de l'ère, pour la jauge du HUD
// color   → couleur dominante de l'ère (particules, Fil, accents)
// ─────────────────────────────────────────────────────────────

const YEAR = 3.156e7; // secondes dans une année

export type Era = { n: number; id: string; poetic: L; functional: L; age: number; color: string };

export const eras: Era[] = [
  { n: 0, id: "singularity", poetic: { fr: "La Singularité", en: "The Singularity" }, functional: { fr: "Entrée", en: "Entry" }, age: 0, color: "#FFF8E7" },
  { n: 1, id: "home", poetic: { fr: "Le Big Bang", en: "The Big Bang" }, functional: { fr: "Accueil", en: "Home" }, age: 1e-43, color: "#F5C26B" },
  { n: 2, id: "about", poetic: { fr: "L'Inflation", en: "Inflation" }, functional: { fr: "À propos", en: "About" }, age: 1e-36, color: "#E8A23A" },
  { n: 3, id: "education", poetic: { fr: "Les premiers atomes", en: "The first atoms" }, functional: { fr: "Formation", en: "Education" }, age: 380000 * YEAR, color: "#F5C26B" },
  { n: 4, id: "skills", poetic: { fr: "Les premières étoiles", en: "The first stars" }, functional: { fr: "Compétences", en: "Skills" }, age: 1.5e8 * YEAR, color: "#6FB7FF" },
  { n: 5, id: "experience", poetic: { fr: "Les galaxies", en: "Galaxies" }, functional: { fr: "Expériences", en: "Experience" }, age: 1e9 * YEAR, color: "#3A7BD5" },
  { n: 6, id: "projects", poetic: { fr: "Les systèmes planétaires", en: "Planetary systems" }, functional: { fr: "Projets", en: "Projects" }, age: 9.2e9 * YEAR, color: "#8B5CF6" },
  { n: 7, id: "lab", poetic: { fr: "Le laboratoire des lois", en: "The laboratory of laws" }, functional: { fr: "Démos quant", en: "Quant demos" }, age: 13.7e9 * YEAR, color: "#D946EF" },
  { n: 8, id: "roadmap", poetic: { fr: "L'Expansion", en: "The Expansion" }, functional: { fr: "Roadmap", en: "Roadmap" }, age: 13.8e9 * YEAR, color: "#22D3EE" },
  { n: 9, id: "contact", poetic: { fr: "Le Signal", en: "The Signal" }, functional: { fr: "Contact", en: "Contact" }, age: 13.8e9 * YEAR, color: "#22D3EE" },
];

/** Formate un âge cosmique (en secondes) de façon lisible */
export function formatAge(seconds: number, lang: "fr" | "en"): string {
  if (seconds <= 0) return lang === "fr" ? "0 s" : "0 s";
  const sep = lang === "fr" ? "," : ".";
  if (seconds < 1) {
    const exp = Math.floor(Math.log10(seconds));
    return `10${toSuperscript(exp)} s`;
  }
  const years = seconds / YEAR;
  if (years < 1) return `${Math.round(seconds).toLocaleString(lang)} s`;
  if (years < 1e6) return `${Math.round(years).toLocaleString(lang)} ${lang === "fr" ? "ans" : "yr"}`;
  if (years < 1e9) return `${Math.round(years / 1e6)} ${lang === "fr" ? "Ma" : "Myr"}`;
  return `${(years / 1e9).toFixed(2).replace(".", sep)} ${lang === "fr" ? "Ga" : "Gyr"}`;
}

const SUP: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const toSuperscript = (n: number) => String(n).split("").map((c) => SUP[c] ?? c).join("");
