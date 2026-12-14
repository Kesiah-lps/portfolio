import type { L } from "./types";

// ─────────────────────────────────────────────────────────────
// FORMATION (ère 3) et EXPÉRIENCES (ère 5)
// ─────────────────────────────────────────────────────────────

export type Education = {
  school: string;
  degree: L;
  place: string;
  dates: L;
  details: L[];
};

export const education: Education[] = [
  {
    school: "ENSC · Bordeaux INP",
    degree: {
      fr: "Diplôme d'ingénieur en cognitique : IA & data science",
      en: "Engineering degree (MSc) in Cognitive Engineering: AI & data science",
    },
    place: "Bordeaux, France",
    dates: { fr: "Sept. 2025 – juin 2028", en: "Sep 2025 – Jun 2028" },
    details: [
      { fr: "Programmation, statistiques & probabilités, analyse de données", en: "Programming, statistics & probability, data analysis" },
      { fr: "Signaux & systèmes, sciences cognitives", en: "Signals & systems, cognitive science" },
    ],
  },
  {
    school: "Lycée Henri Poincaré · CPGE PSI",
    degree: { fr: "Classes préparatoires aux grandes écoles", en: "Preparatory classes for French Grandes Écoles" },
    place: "Nancy, France",
    dates: { fr: "Sept. 2023 – juil. 2025", en: "Sep 2023 – Jul 2025" },
    details: [
      { fr: "Deux ans intensifs de mathématiques, physique et sciences de l'ingénieur", en: "Two intensive years of mathematics, physics and engineering sciences" },
    ],
  },
  {
    school: "Lycée Antoine de Saint-Exupéry",
    degree: { fr: "Baccalauréat général, mention", en: "French Baccalaureate with Honors" },
    place: "Fameck, France",
    dates: { fr: "Juil. 2023", en: "Jul 2023" },
    details: [{ fr: "Mathématiques, physique, maths expertes", en: "Mathematics, physics, advanced mathematics" }],
  },
];

// Auto-formation : présentée comme une méthode (lire → coder → construire), pas comme un programme
export const selfStudy = {
  title: { fr: "Auto-formation", en: "Self-study" } as L,
  text: {
    fr: "En dehors de l'école, je me forme en continu sur les mathématiques du machine learning et de la finance quantitative. Je ne m'arrête pas à la théorie : chaque notion devient un algorithme que je code moi-même, puis un projet.",
    en: "Outside school, I keep learning the mathematics behind machine learning and quantitative finance. I don't stop at theory: every concept becomes an algorithm I code myself, then a project.",
  } as L,
  // Sources : ajoute ici le second livre et tes autres ressources (une ligne chacun)
  sources: [
    { name: "Mathematics for Machine Learning", by: "Deisenroth, Faisal & Ong" },
    { name: "The Elements of Quantitative Investing", by: "Giuseppe A. Paleologo" },
    // { name: "Autre source", by: "Auteur" },
  ],
  otherSources: { fr: "et d'autres ressources", en: "and other resources" } as L,
  // La méthode, en trois temps
  method: [
    { step: { fr: "Lire", en: "Read" }, detail: { fr: "La théorie, crayon en main", en: "Theory, pen in hand" } },
    { step: { fr: "Coder", en: "Code" }, detail: { fr: "L'algorithme, de zéro", en: "The algorithm, from scratch" } },
    { step: { fr: "Construire", en: "Build" }, detail: { fr: "Un projet qui s'en sert", en: "A project that uses it" } },
  ],
  // Exemples concrets : algorithme codé à la main → projet qui l'utilise
  examples: [
    { algo: "Cholesky", project: "monte-carlo-engine", projectName: "Monte Carlo Risk Engine" },
    { algo: "Gram-Schmidt · QR", project: "quantitative-regression-engine", projectName: "Quantitative Regression Engine" },
    { algo: "VaR · Expected Shortfall", project: "monte-carlo-engine", projectName: "Monte Carlo Risk Engine" },
  ],
};

export type Experience = {
  id: string;
  role: L;
  company: string;
  place: string;
  dates: L;
  missions: L[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    id: "waystone",
    role: { fr: "Assistant automatisation des processus financiers", en: "Financial Process Automation Assistant" },
    company: "Waystone",
    place: "Luxembourg",
    dates: { fr: "Été 2026", en: "Summer 2026" },
    missions: [
      { fr: "Automatisation de processus financiers récurrents, pour gagner en efficacité et en fiabilité des données", en: "Automated recurring financial processes, improving operational efficiency and data accuracy" },
      { fr: "Traitement, nettoyage et analyse de données financières avec Excel et Power Query", en: "Processed, cleaned and analysed financial data with Excel and Power Query" },
      { fr: "Expérience concrète des opérations financières, de l'automatisation et du traitement de données", en: "Hands-on experience in financial operations, process automation and data processing" },
    ],
    stack: ["Excel", "Power Query"],
  },
  {
    id: "showjumping",
    role: { fr: "Staff événementiel : concours international de saut d'obstacles", en: "Event Staff: International Show Jumping Competition" },
    company: "Event Management",
    place: "Luxembourg",
    dates: { fr: "Été 2023", en: "Summer 2023" },
    missions: [
      { fr: "Gestion de la station de recharge des bracelets d'accès", en: "Managed the access wristband charging station" },
      { fr: "Accueil et orientation des visiteurs internationaux, appui aux équipes d'organisation", en: "Guided international visitors and supported the organising teams" },
    ],
    stack: [],
  },
];
