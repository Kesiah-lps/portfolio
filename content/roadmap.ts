import type { L, RoadmapStatus } from "./types";

// ─────────────────────────────────────────────────────────────
// ROADMAP (ère 8 : l'Expansion)
// Les projets à venir sont regroupés en grands CHANTIERS : chacun explique
// à quoi il sert, puis liste ses étapes.
// status : "launched" (terminé), "in-progress", "planned"
// Pour faire avancer une étape : change son status (et son progress si en cours).
// ─────────────────────────────────────────────────────────────

export type Step = { title: L; status: RoadmapStatus; progress?: number; link?: string };
export type Track = { id: string; color: string; title: L; why: L; horizon: L; steps: Step[] };

export const tracks: Track[] = [
  {
    id: "risk",
    color: "#F5C26B",
    title: { fr: "Risque & portefeuille", en: "Risk & portfolio" },
    why: {
      fr: "Mesurer une perte extrême, puis construire le portefeuille qui l'encaisse le mieux.",
      en: "Measure an extreme loss, then build the portfolio that withstands it best.",
    },
    horizon: { fr: "Fin janvier 2027", en: "End of January 2027" },
    steps: [
      { title: { fr: "Monte Carlo multi-actifs : VaR et ES sous stress de corrélation", en: "Multi-asset Monte Carlo: VaR and ES under correlation stress" }, status: "launched", link: "https://github.com/Kesiah-lps/monte-carlo-engine" },
      { title: { fr: "Markowitz sous contraintes : formule fermée, descente de gradient, cvxpy", en: "Constrained Markowitz: closed form, gradient descent, cvxpy" }, status: "planned" },
      { title: { fr: "Queues épaisses : ce que la loi normale sous-estime", en: "Fat tails: what the normal distribution underestimates" }, status: "planned" },
    ],
  },
  {
    id: "models",
    color: "#6FB7FF",
    title: { fr: "Modèles statistiques & machine learning", en: "Statistical models & machine learning" },
    why: {
      fr: "Expliquer les rendements par des facteurs, suivre des paramètres qui changent, détecter les régimes de marché.",
      en: "Explain returns with factors, track parameters that change, detect market regimes.",
    },
    horizon: { fr: "Fin janvier 2027", en: "End of January 2027" },
    steps: [
      { title: { fr: "Moteur de régression : QR, SVD, stabilité numérique", en: "Regression engine: QR, SVD, numerical stability" }, status: "in-progress", progress: 50, link: "https://github.com/Kesiah-lps/quantitative-regression-engine" },
      { title: { fr: "Modèle factoriel Fama-French avec régularisation Ridge", en: "Fama-French factor model with Ridge regularisation" }, status: "planned" },
      { title: { fr: "ACP : courbe des taux et facteurs cachés du marché", en: "PCA: yield curve and hidden market factors" }, status: "planned" },
      { title: { fr: "Filtre de Kalman : un bêta qui évolue dans le temps", en: "Kalman filter: a beta that evolves over time" }, status: "planned" },
      { title: { fr: "Régimes de marché (calme / crise) par mélange gaussien", en: "Market regimes (calm / crisis) via Gaussian mixture" }, status: "planned" },
    ],
  },
  {
    id: "research",
    color: "#D946EF",
    title: { fr: "Recherche", en: "Research" },
    why: {
      fr: "Aller au-delà des exercices : un projet d'école de grande taille, puis un travail écrit relu par des experts.",
      en: "Go beyond exercises: a large school project, then a written piece reviewed by experts.",
    },
    horizon: { fr: "2026–2027", en: "2026–2027" },
    steps: [
      { title: { fr: "Projet P2I ENSC : modèles stochastiques appuyés par des LLM, dans la salle IA de l'école", en: "ENSC P2I project: stochastic models supported by LLMs, in the school's AI lab" }, status: "planned" },
    ],
  },
];

// La mission finale : l'étoile la plus lointaine
export const finalMission = {
  title: { fr: "Article : des mathématiques au monde réel", en: "Article: from mathematics to the real world" } as L,
  detail: {
    fr: "Un article relu par des professeurs de statistiques, qui relie concrètement les mathématiques, le machine learning et leurs usages réels.",
    en: "An article reviewed by statistics professors, linking mathematics, machine learning and their real-world use.",
  } as L,
};
