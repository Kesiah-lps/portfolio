import type { L } from "./types";

// ─────────────────────────────────────────────────────────────
// TES INFOS PERSONNELLES : modifie ce fichier pour mettre à jour le site.
// ─────────────────────────────────────────────────────────────

export const site = {
  // URL publique du site (sert au SEO, à l'image de partage et au QR code)
  url: "https://kesiah-lopes.vercel.app",
};

export const profile = {
  firstName: "Kesiah",
  lastName: "Lopes",
  fullName: "Kesiah Lopes",
  initials: "KL",
  title: {
    fr: "Élève ingénieur en IA & statistiques · Futur analyste quant / risque",
    en: "Engineering student in AI & statistics · Aspiring Quant / Risk Analyst",
  } as L,
  tagline: {
    fr: "Comprendre les mathématiques avant de les confier aux marchés.",
    en: "Understand the mathematics before trusting it to the markets.",
  } as L,
  availability: {
    fr: "Stage de 3 à 4 mois · dès mai 2027 · Luxembourg",
    en: "3–4 month internship · from May 2027 · Luxembourg",
  } as L,
  location: { fr: "Bordeaux & Moselle, France · mobile au Luxembourg", en: "Bordeaux & Moselle, France · open to Luxembourg" } as L,
  email: "lopeskesiah@gmail.com",
  linkedin: "https://www.linkedin.com/in/kesiah-lopes",
  github: "https://github.com/Kesiah-lps",
  cv: "/Kesiah_Lopes_CV.pdf",
  languages: [
    { name: { fr: "Français", en: "French" } as L, level: { fr: "Langue maternelle", en: "Native" } as L },
    { name: { fr: "Anglais", en: "English" } as L, level: { fr: "C1", en: "C1" } as L },
    { name: { fr: "Allemand", en: "German" } as L, level: { fr: "B1", en: "B1" } as L },
  ],
  interests: [
    { fr: "Astrophysique", en: "Astrophysics" },
    { fr: "Marchés financiers", en: "Financial markets" },
    { fr: "Investissement perso", en: "Personal investing" },
    { fr: "Football (équipe ENSC)", en: "Football (ENSC team)" },
  ] as L[],

  // Ère 0 : la question qui ouvre le site
  singularity: { fr: "Et si le chaos avait une loi ?", en: "What if chaos had a law?" } as L,

  // Ère 2 : ton « Big Bang » personnel
  bigBang: {
    fr: [
      "Mon déclic, c'est de pouvoir tout modéliser.",
      "Voir une théorie mathématique devenir exacte dans le monde réel, tout en restant soumise au hasard. La finance est l'endroit où ces deux forces se rencontrent : des lois rigoureuses, appliquées à un système fondamentalement aléatoire.",
      "Depuis la prépa PSI jusqu'à l'ENSC, je construis donc mes outils à la main : décomposition de Cholesky, QR, régression, Monte Carlo. Pas pour réinventer NumPy, mais pour savoir exactement ce que fait chaque ligne quand un modèle annonce un risque.",
    ],
    en: [
      "My spark was realising that everything can be modelled.",
      "Watching a mathematical theory become exact in the real world while remaining subject to randomness. Finance is where those two forces meet: rigorous laws applied to a fundamentally random system.",
      "From preparatory classes to engineering school, I build my tools by hand: Cholesky decomposition, QR, regression, Monte Carlo. Not to reinvent NumPy, but to know exactly what each line does when a model reports a risk.",
    ],
  },
};

// Résultats clés : chaque chiffre est relié au projet qui le prouve (tous vérifiables dans les dépôts)
export const keyFigures: { value: string; label: L; project: string; projectName: string }[] = [
  { value: "+65 %", label: { fr: "de VaR quand les corrélations passent en mode crise", en: "VaR increase when correlations switch to crisis mode" }, project: "monte-carlo-engine", projectName: "Monte Carlo Risk Engine" },
  { value: "35 000", label: { fr: "matchs backtestés : le marché bat le modèle, mais une faille de prix persiste", en: "matches backtested: the market beats the model, yet a pricing gap persists" }, project: "football-value-betting", projectName: "Football vs bookmakers" },
  { value: "43", label: { fr: "tests automatisés sur une plateforme d'analyse de risque", en: "automated tests on a risk analytics platform" }, project: "quant-research-engine", projectName: "Quant Research Engine" },
  { value: "AUC 1,00", label: { fr: "un score trop beau pour être vrai : fuite de données détectée", en: "a score too good to be true: target leakage detected" }, project: "credit-scoring-ml", projectName: "Credit Scoring" },
];
