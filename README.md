# 🌌 La genèse d'un univers : portfolio de Kesiah Lopes

Portfolio interactif bilingue (FR / EN). Le défilement fait avancer le temps, du Big Bang à l'expansion de l'univers, et chaque ère cosmique révèle une partie du parcours.

- **Stack** : Next.js 15 (export statique), TypeScript, Tailwind CSS, React Three Fiber (3D), Lenis (défilement fluide)
- **Hébergement** : Vercel, gratuit, HTTPS, déploiement automatique à chaque `git push`
- **Aucun serveur, aucune base de données.** Le site est 100 % statique.

---

## 1. Lancer le site sur ton ordinateur

Prérequis : [Node.js](https://nodejs.org) version 20 ou plus récente (prends la version « LTS »).

```bash
npm install      # installe les dépendances (une seule fois)
npm run dev      # lance le site sur http://localhost:3000
```

Toute modification d'un fichier s'affiche instantanément dans le navigateur.

Pour vérifier la version finale, exactement comme en ligne :

```bash
npm run build    # génère le site dans le dossier out/
npm start        # le sert sur http://localhost:3000
```

---

## 2. Modifier ton contenu (sans toucher au code)

**Tout ton contenu est dans le dossier `content/`.** Chaque texte existe en deux langues : `{ fr: "...", en: "..." }`.

| Fichier | Ce qu'il contient |
|---|---|
| `content/profile.ts` | Nom, titre, accroche, disponibilité, liens, ton « Big Bang », chiffres clés, **URL du site** |
| `content/projects.ts` | Les projets (système planétaire + fiches projet) |
| `content/career.ts` | Formation, lecture MML, expériences |
| `content/skills.ts` | Compétences (constellations) et projets associés |
| `content/roadmap.ts` | Projets en cours et à venir (ère de l'Expansion) |
| `content/eras.ts` | Noms, couleurs et âges cosmiques des ères |
| `content/ui.ts` | Textes de l'interface (boutons, libellés) |

### Ajouter un projet
1. Ouvre `content/projects.ts`.
2. Copie un bloc `{ slug: ..., ... }` et colle-le dans la liste.
3. Change le `slug` (il devient l'URL : `/fr/projects/mon-slug/`), le nom, les textes et le lien GitHub.
4. Pour qu'une compétence l'allume dans les constellations, ajoute son `slug` dans `content/skills.ts`.

Les réglages visuels du projet :
- `importance` (1 à 3) donne la taille de la planète.
- `lastUpdate` donne la vitesse orbitale : plus c'est récent, plus elle tourne vite.
- `category` donne la couleur.
- `featured: true` en fait le soleil, au centre du système. Ne mets qu'un seul projet en `featured`.

### Faire avancer la roadmap
Dans `content/roadmap.ts`, change le `status` d'une mission : `"planned"`, puis `"in-progress"` avec un `progress` de 0 à 100, puis `"launched"`.

### Remplacer le CV
Remplace `public/Kesiah_Lopes_CV.pdf` par ton nouveau fichier, en gardant **exactement le même nom**.

### À compléter
- **L'intitulé exact du projet P2I** : dans `content/roadmap.ts`, mission `p2i`, remplace `[Intitulé exact à compléter]`.
- **Relis les textes rédigés pour toi**, en particulier ton « Big Bang » dans `content/profile.ts`, et ajuste-les à ta voix.

---

## 3. Mettre le site en ligne gratuitement (Vercel)

### Étape 1 : créer le dépôt GitHub
1. Sur [github.com/new](https://github.com/new), crée un dépôt nommé `portfolio` (public ou privé, les deux marchent).
2. Dans le dossier du projet, lance :
   ```bash
   git init
   git add .
   git commit -m "Genèse de l'univers"
   git branch -M main
   git remote add origin https://github.com/Kesiah-lps/portfolio.git
   git push -u origin main
   ```

### Étape 2 : brancher Vercel
1. Va sur [vercel.com](https://vercel.com) et clique sur **Sign up**, puis **Continue with GitHub**. Le plan gratuit « Hobby » suffit.
2. Clique sur **Add New… → Project**, puis **Import** à côté de ton dépôt `portfolio`.
3. Vercel détecte Next.js tout seul. Dans **Project Name**, écris `kesiah-lopes` : c'est ce qui donne l'adresse `kesiah-lopes.vercel.app`.
4. Clique sur **Deploy**. Une minute plus tard, le site est en ligne. 🎉

> Si le nom `kesiah-lopes` est déjà pris, choisis-en un autre. Pense ensuite à mettre la nouvelle adresse dans `site.url` (`content/profile.ts`), car elle sert au QR code, au référencement et aux images de partage.

### Étape 3 : les mises à jour
Chaque `git push` sur `main` redéploie automatiquement le site :

```bash
git add .
git commit -m "Ajout du projet Kalman"
git push
```

### Plus tard : un nom de domaine personnalisé (environ 10 €/an)
1. Achète un domaine, par exemple `kesiahlopes.com`, chez OVH, Gandi ou Namecheap.
2. Dans Vercel, va dans ton projet, puis **Settings → Domains → Add** et saisis le domaine.
3. Vercel affiche les enregistrements DNS à créer chez ton registrar (un enregistrement `A` et un `CNAME`). Copie-les, puis attends de quelques minutes à quelques heures.
4. Mets à jour `site.url` dans `content/profile.ts`, puis fais un `git push`. Le QR code se régénère automatiquement.

---

## 4. Ce que fait le site

| Ère | Section | Interaction |
|---|---|---|
| 0 · Singularité | Entrée | Un point qui pulse, la question, puis le Big Bang au clic ou au défilement. « Passer l'intro » est visible tout de suite, et l'intro est raccourcie pour les visiteurs qui reviennent. |
| 1 · Big Bang | Accueil | Les particules 3D dessinent ton nom, puis se dispersent en champ d'étoiles |
| 2 · Inflation | À propos | Ton déclic, des chiffres clés animés |
| 3 · Premiers atomes | Formation | Une ligne du temps et la progression de ta lecture MML |
| 4 · Premières étoiles | Compétences | Des constellations : survoler une compétence allume les projets qui l'utilisent |
| 5 · Galaxies | Expériences | Des galaxies spirales à ouvrir. L'univers 3D se met en spirale. |
| 6 · Systèmes planétaires | Projets | Des orbites (taille, vitesse, couleur), un zoom caméra et une fiche projet |
| 7 · Laboratoire | Démos quant | Monte Carlo par Cholesky (portage de ton moteur), frontière efficiente, piège du backtest |
| 8 · Expansion | Roadmap | Des missions LAUNCHED / IN PROGRESS / PLANNED, puis la mission finale |
| 9 · Signal | Contact | Une onde émise, un formulaire (ouvre la messagerie), le CV et le QR code |

**Éléments transverses**
- **Le Fil** : une courbe de prix générée par un processus d'Ornstein-Uhlenbeck, qui se dessine au défilement.
- **Le HUD** : âge de l'univers, ère en cours, horloges de Paris, Londres, New York et Tokyo.
- **Le ticker** : des prix **simulés**, signalés comme tels.
- **La mini-carte** des ères.
- **Le son**, désactivé par défaut.

**Terminal** : bouton `>_` ou touche `` ` ``. Commandes : `help`, `whoami`, `projects`, `skills`, `timeline`, `contact`, `cv`, `bigbang`, `lang fr|en`, `clear`, `exit`.

**Easter eggs** : le code Konami (↑↑↓↓←→←→BA) et la commande `blackhole` déclenchent le mode trou noir. D'autres commandes cachées existent dans `components/ui/Terminal.tsx`.

### Facilité d'accès
- **Mode « Recruteur pressé »** : `/en/brief/`, une seule page sans animation, imprimable.
- **Liens directs** : `/en/#projects`, `/fr/#contact`, `/en/projects/monte-carlo-engine/`. L'intro est sautée automatiquement.
- **Version 2D complète** quand WebGL est indisponible. Pour la tester, ajoute `?2d` à l'URL.
- **`prefers-reduced-motion`** : les animations sont remplacées par des fondus, et l'univers devient immobile.
- **Accessibilité** : navigation au clavier, lien d'évitement, focus visible, textes alternatifs, `aria-live` sur les zones dynamiques.
- **SEO** : métadonnées FR/EN, Open Graph (`public/og.png`), `sitemap.xml`, `robots.txt`, données structurées `Person`.
- **QR code** : `public/qr-code.png` (1024 px), à mettre sur le CV papier. Il est régénéré à chaque build à partir de `site.url`.

---

## 5. Structure du code

```
app/
  (root)/page.tsx             → « / » redirige vers /en/ ou /fr/ selon la langue du navigateur
  [lang]/layout.tsx           → métadonnées, polices, données structurées
  [lang]/page.tsx             → le voyage complet (toutes les ères)
  [lang]/brief/               → mode « Recruteur pressé »
  [lang]/projects/[slug]/     → une fiche par projet
components/
  cosmos/                     → univers 3D (CosmosGL) et version 2D de secours (Cosmos2D)
  eras/                       → une section par ère
  lab/                        → les 3 démos quant
  ui/                         → HUD, Fil, intro, terminal, mini-carte, curseur…
content/                      → TOUT ton contenu (voir plus haut)
lib/quant.ts                  → Cholesky, simulation, VaR, ES (portage de monte-carlo-engine)
public/                       → CV, image de partage, QR code, favicon
scripts/generate-qr.mjs       → génération du QR code
```

Les commentaires du code sont en français.

## 6. Données simulées
Les chiffres des démos du Laboratoire et le ticker sont **simulés**, et le site le signale partout où ils apparaissent. Les résultats des projets viennent des dépôts GitHub : notebooks, READMEs et tests.
