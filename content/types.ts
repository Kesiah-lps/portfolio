// Types partagés par tous les fichiers de contenu.
// Chaque texte affiché existe en français ET en anglais : { fr: "...", en: "..." }.

export type Lang = "fr" | "en";
export const LANGS: Lang[] = ["en", "fr"];
export const DEFAULT_LANG: Lang = "en";

/** Texte bilingue */
export type L = { fr: string; en: string };

/** Renvoie la bonne langue d'un texte bilingue */
export const t = (text: L, lang: Lang): string => text[lang];

export type ProjectCategory = "risk" | "linalg" | "ml" | "research";

/** Visuels concrets d'un projet : figure du dépôt, graphique, extrait de code ou modules */
export type Visual =
  | { kind: "image"; src: string; alt: L; caption: L }
  | { kind: "bars"; title: L; baseline?: number; bars: { label: L; value: number; display: string; highlight?: boolean }[]; note?: L }
  | { kind: "code"; title: L; file: string; code: string }
  | { kind: "modules"; title: L; items: string[] };

export type Project = {
  slug: string;
  question: L; // la question de départ, affichée en grand
  keyResult: { value: string; label: L }; // LE résultat à retenir
  visuals?: Visual[];
  name: string;
  featured?: boolean; // projet phare : soleil du système
  status: "done" | "in-progress";
  category: ProjectCategory;
  importance: 1 | 2 | 3; // taille de la planète
  lastUpdate: string; // AAAA-MM-JJ : sert à la vitesse orbitale (récent = rapide)
  pitch: L;
  problem: L;
  approach: L[];
  results: L[];
  metrics?: { label: L; value: string }[];
  table?: { caption: L; head: L[]; rows: (string | L)[][]; note?: L };
  stack: string[];
  github: string;
  demoAnchor?: string; // lien vers une démo du Laboratoire
};

export type RoadmapStatus = "launched" | "in-progress" | "planned" | "final";

export type Mission = {
  id: string;
  status: RoadmapStatus;
  title: L;
  detail: L;
  horizon: L;
  progress?: number; // 0 à 100 pour les missions en cours
  link?: string;
};
