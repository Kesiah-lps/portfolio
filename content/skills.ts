import type { L } from "./types";

// ─────────────────────────────────────────────────────────────
// COMPÉTENCES (ère 4 : les constellations)
// projects = slugs des projets qui utilisent la compétence (ils s'allument au survol)
// x, y = position de l'étoile dans la constellation (repère 0-1000 × 0-560)
// ─────────────────────────────────────────────────────────────

export type Skill = { name: string | L; level?: L; projects: string[]; x: number; y: number };
export type Constellation = { id: string; name: L; color: string; label: [number, number]; skills: Skill[] };

const ALL = ["monte-carlo-engine", "quantitative-regression-engine", "football-value-betting", "quant-research-engine", "sp500-risk-analysis", "credit-scoring-ml"];

export const constellations: Constellation[] = [
  {
    id: "languages",
    label: [60, 50],
    name: { fr: "Langages", en: "Languages" },
    color: "#F5C26B",
    skills: [
      { name: "Python", projects: ALL, x: 100, y: 115 },
      { name: "SQL", projects: ["quant-research-engine"], x: 235, y: 100 },
      { name: "R", projects: [], x: 285, y: 190 },
      { name: "C#", projects: [], x: 150, y: 215 },
    ],
  },
  {
    id: "libraries",
    label: [380, 50],
    name: { fr: "Bibliothèques", en: "Libraries" },
    color: "#6FB7FF",
    skills: [
      { name: "NumPy", projects: ["monte-carlo-engine", "quantitative-regression-engine", "quant-research-engine"], x: 420, y: 115 },
      { name: "pandas", projects: ["football-value-betting", "quant-research-engine", "sp500-risk-analysis", "credit-scoring-ml"], x: 545, y: 95 },
      { name: "SciPy", projects: ["quantitative-regression-engine", "football-value-betting"], x: 600, y: 225 },
      { name: "statsmodels", projects: ["football-value-betting", "quant-research-engine"], x: 480, y: 250 },
      { name: "scikit-learn", projects: ["credit-scoring-ml"], x: 390, y: 200 },
      { name: "pytest", projects: ["monte-carlo-engine", "quantitative-regression-engine", "football-value-betting", "quant-research-engine"], x: 635, y: 150 },
    ],
  },
  {
    id: "methods",
    label: [720, 50],
    name: { fr: "Méthodes quantitatives", en: "Quantitative methods" },
    color: "#D946EF",
    skills: [
      { name: "Monte Carlo", projects: ["monte-carlo-engine"], x: 765, y: 115 },
      { name: "VaR / ES", projects: ["monte-carlo-engine", "quant-research-engine", "sp500-risk-analysis"], x: 900, y: 105 },
      { name: "Backtesting", projects: ["football-value-betting", "quant-research-engine", "sp500-risk-analysis"], x: 920, y: 205 },
      { name: { fr: "Séries temporelles", en: "Time series" }, projects: ["quant-research-engine", "sp500-risk-analysis"], x: 830, y: 265 },
      { name: { fr: "Tests d'hypothèses", en: "Hypothesis testing" }, projects: ["football-value-betting", "quant-research-engine", "credit-scoring-ml"], x: 735, y: 215 },
    ],
  },
  {
    id: "linalg",
    label: [380, 335],
    name: { fr: "Algèbre linéaire appliquée", en: "Applied linear algebra" },
    color: "#22D3EE",
    skills: [
      { name: "Cholesky", projects: ["monte-carlo-engine"], x: 420, y: 395 },
      { name: "QR / Gram-Schmidt", projects: ["quantitative-regression-engine"], x: 505, y: 470 },
      { name: { fr: "Régression", en: "Regression" }, projects: ["quantitative-regression-engine", "quant-research-engine"], x: 610, y: 395 },
      { name: "SVD", projects: [], x: 410, y: 530 },
    ],
  },
  {
    id: "ml",
    label: [700, 335],
    name: { fr: "Machine learning & data", en: "Machine learning & data" },
    color: "#8B5CF6",
    skills: [
      { name: "K-Means", projects: ["credit-scoring-ml"], x: 745, y: 395 },
      { name: { fr: "Fuite de données", en: "Leakage detection" }, projects: ["credit-scoring-ml"], x: 745, y: 465 },
      { name: "GARCH", projects: ["quant-research-engine"], x: 890, y: 390 },
      { name: { fr: "Validation walk-forward", en: "Walk-forward validation" }, projects: ["football-value-betting", "quant-research-engine"], x: 860, y: 530 },
    ],
  },
  {
    id: "tools",
    label: [40, 330],
    name: { fr: "Outils", en: "Tools" },
    color: "#34D399",
    skills: [
      { name: "Git", projects: ALL, x: 70, y: 380 },
      { name: "Streamlit", projects: ["football-value-betting", "quant-research-engine", "credit-scoring-ml"], x: 95, y: 455 },
      { name: "Power Query", projects: [], x: 115, y: 535 },
      { name: "Power BI", projects: [], x: 235, y: 540 },
      { name: "Excel", projects: [], x: 325, y: 520 },
    ],
  },
];

// Compétences en cours d'acquisition (affichées comme des étoiles naissantes)
/** Nom d'une compétence dans la bonne langue */
export const skillName = (n: string | L, lang: "fr" | "en") => (typeof n === "string" ? n : n[lang]);

export const learning: L[] = [
  { fr: "Optimisation convexe (Markowitz sous contraintes)", en: "Convex optimisation (constrained Markowitz)" },
  { fr: "Filtre de Kalman", en: "Kalman filter" },
  { fr: "ACP & modèles factoriels", en: "PCA & factor models" },
  { fr: "Simulation de marché & agents IA (projet P2I)", en: "Market simulation & AI agents (P2I project)" },
];
