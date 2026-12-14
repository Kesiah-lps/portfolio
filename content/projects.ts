import type { Project } from "./types";

// ─────────────────────────────────────────────────────────────
// PROJETS (ère 6 : le système planétaire)
// Pour ajouter un projet : copie un bloc, change le slug et les textes.
// - featured: true  → il devient le soleil au centre du système
// - importance 1-3  → taille de la planète
// - lastUpdate      → plus c'est récent, plus l'orbite est rapide
// - category        → couleur (risk = or, linalg = bleu, ml = violet, research = magenta)
// Tous les chiffres viennent des dépôts GitHub.
// ─────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: "monte-carlo-engine",
    question: { fr: "Que devient le risque d'un portefeuille quand tout se met à chuter en même temps ?", en: "What happens to portfolio risk when everything falls at once?" },
    keyResult: { value: "+65 %", label: { fr: "de VaR 99 % quand les corrélations passent en mode crise", en: "99% VaR when correlations switch to crisis mode" } },
    visuals: [
      {
        kind: "bars",
        title: { fr: "VaR 99 % à 1 jour, portefeuille de 1 M€ (simulation)", en: "1-day 99% VaR, €1M portfolio (simulation)" },
        bars: [
          { label: { fr: "Actifs indépendants", en: "Independent assets" }, value: 21507, display: "21 507 €" },
          { label: { fr: "Corrélation réaliste", en: "Realistic correlation" }, value: 28545, display: "28 545 €" },
          { label: { fr: "Crise (ρ = 0,9)", en: "Crisis (ρ = 0.9)" }, value: 35564, display: "35 564 €", highlight: true },
        ],
      },
      {
        kind: "code",
        title: { fr: "Le cœur du moteur : Cholesky codé à la main", en: "The engine's core: Cholesky coded by hand" },
        file: "src/linear_algebra/cholesky.py",
        code: `def cholesky(A):
    n = A.shape[0]
    L = np.zeros((n, n))
    for j in range(n):
        s = A[j, j] - np.dot(L[j, :j], L[j, :j])
        if s <= 0:
            raise ValueError("La matrice n'est pas définie positive.")
        L[j, j] = np.sqrt(s)
        for i in range(j + 1, n):
            L[i, j] = (A[i, j] - np.dot(L[i, :j], L[j, :j])) / L[j, j]
    return L`,
      },
      { kind: "image", src: "/projects/mc-pnl-histogram.png", alt: { fr: "Histogramme du P&L simulé avec la VaR 99 %", en: "Histogram of simulated P&L with 99% VaR" }, caption: { fr: "Figure du notebook 03 : distribution du P&L sur 100 000 jours simulés", en: "Notebook 03 figure: P&L distribution over 100,000 simulated days" } },
    ],
    name: "Monte Carlo Risk Engine",
    featured: true,
    status: "done",
    category: "risk",
    importance: 3,
    lastUpdate: "2026-12-07",
    pitch: {
      fr: "Un moteur Monte Carlo qui simule des rendements corrélés pour mesurer le risque d'un portefeuille.",
      en: "A Monte Carlo engine that simulates correlated returns to measure portfolio risk.",
    },
    problem: {
      fr: "Les actifs d'un portefeuille ne bougent pas indépendamment. Pour estimer une perte extrême réaliste, il faut simuler des rendements qui respectent leurs corrélations, et voir ce qui se passe quand ces corrélations montent en crise.",
      en: "Portfolio assets do not move independently. Estimating a realistic extreme loss requires simulating returns that respect their correlations, and seeing what happens when those correlations spike in a crisis.",
    },
    approach: [
      { fr: "Décomposition de Cholesky codée à la main (Σ = LLᵀ), avec rejet des matrices non définies positives", en: "Cholesky decomposition coded from scratch (Σ = LLᵀ), rejecting non positive-definite matrices" },
      { fr: "Simulation de rendements corrélés : chocs gaussiens indépendants Z, puis rendements = Z·Lᵀ", en: "Correlated return simulation: independent Gaussian shocks Z, then returns = Z·Lᵀ" },
      { fr: "P&L quotidien du portefeuille, VaR 99 % et Expected Shortfall sur 100 000 jours simulés", en: "Daily portfolio P&L, 99% VaR and Expected Shortfall over 100,000 simulated days" },
      { fr: "Tests pytest : exemple calculé à la main, reconstruction LLᵀ = Σ, égalité avec NumPy", en: "pytest suite: hand-computed example, LLᵀ = Σ reconstruction, equality with NumPy" },
    ],
    results: [
      { fr: "Volatilités retrouvées : 20 / 30 / 25 % visées → 20,06 / 29,92 / 25,04 % simulées", en: "Volatilities recovered: 20 / 30 / 25% targeted → 20.06 / 29.92 / 25.04% simulated" },
      { fr: "En scénario de crise (ρ = 0,9), la VaR 99 % grimpe de 65 % : la diversification disparaît au pire moment", en: "Under a crisis scenario (ρ = 0.9), 99% VaR rises 65%: diversification vanishes when it is needed most" },
    ],
    metrics: [
      { label: { fr: "jours simulés", en: "simulated days" }, value: "100 000" },
      { label: { fr: "hausse de la VaR en crise", en: "VaR increase in a crisis" }, value: "+65 %" },
      { label: { fr: "tests unitaires", en: "unit tests" }, value: "4" },
    ],
    table: {
      caption: { fr: "Portefeuille de 1 M€ réparti en 3 actifs (vol 20 / 30 / 25 %), horizon 1 jour", en: "€1M portfolio split across 3 assets (vol 20 / 30 / 25%), 1-day horizon" },
      head: [
        { fr: "Scénario", en: "Scenario" },
        { fr: "VaR 99 %", en: "99% VaR" },
        { fr: "ES 99 %", en: "99% ES" },
        { fr: "P(perte > 20 k€)", en: "P(loss > €20k)" },
      ],
      rows: [
        [{ fr: "Indépendants (ρ = 0)", en: "Independent (ρ = 0)" }, "21 507 €", "24 602 €", "1,5 %"],
        [{ fr: "Corrélation réelle", en: "Realistic correlation" }, "28 545 €", "32 652 €", "5,0 %"],
        [{ fr: "Crise (ρ = 0,9)", en: "Crisis (ρ = 0.9)" }, "35 564 €", "40 678 €", "9,4 %"],
      ],
      note: { fr: "Chiffres issus de simulations (données synthétiques), pas de données de marché réelles.", en: "Figures from simulations (synthetic data), not real market data." },
    },
    stack: ["Python", "NumPy", "pytest", "Matplotlib"],
    github: "https://github.com/Kesiah-lps/monte-carlo-engine",
    demoAnchor: "monte-carlo",
  },
  {
    slug: "quantitative-regression-engine",
    question: { fr: "Pourquoi une régression devient-elle instable quand les facteurs se ressemblent ?", en: "Why does a regression become unstable when factors look alike?" },
    keyResult: { value: "Rβ = Qᵀy", label: { fr: "une régression résolue par décomposition QR, codée de zéro", en: "a regression solved via QR decomposition, coded from scratch" } },
    visuals: [
      {
        kind: "code",
        title: { fr: "La résolution par QR, plutôt que d'inverser XᵀX", en: "Solving via QR instead of inverting XᵀX" },
        file: "src/models/linear_regression.py",
        code: `# Décomposition QR
Q, R = np.linalg.qr(X_design, mode="reduced")

# Vérification du rang
if np.linalg.matrix_rank(X_design) < X_design.shape[1]:
    raise ValueError("La matrice X est de rang insuffisant.")

# Résolution de R beta = Q.T y
beta = solve_triangular(R, Q.T @ y)`,
      },
    ],
    name: "Quantitative Regression Engine",
    status: "in-progress",
    category: "linalg",
    importance: 3,
    lastUpdate: "2026-12-06",
    pitch: {
      fr: "Une régression linéaire construite de zéro, de l'algèbre linéaire jusqu'à l'analyse factorielle des marchés.",
      en: "Linear regression built from scratch, from linear algebra up to factor analysis of markets.",
    },
    problem: {
      fr: "En finance, la régression est partout : bêta, modèles factoriels, couverture. Mais avec des facteurs très corrélés, la méthode naïve (équations normales) devient numériquement instable. Ce projet reconstruit chaque étape pour comprendre où et pourquoi.",
      en: "Regression is everywhere in finance: beta, factor models, hedging. But with highly correlated factors, the naive method (normal equations) becomes numerically unstable. This project rebuilds every step to understand where and why.",
    },
    approach: [
      { fr: "Orthogonalisation de Gram-Schmidt codée à la main, puis décomposition QR comparée à NumPy", en: "Gram-Schmidt orthogonalisation coded by hand, then QR decomposition compared with NumPy" },
      { fr: "Classe LinearRegression résolue par QR (Rβ = Qᵀy) avec contrôles de rang et de dimensions", en: "LinearRegression class solved via QR (Rβ = Qᵀy) with rank and shape checks" },
      { fr: "Métriques MSE, RMSE, R² et vérification de l'orthogonalité des résidus", en: "MSE, RMSE, R² metrics and a check that residuals are orthogonal" },
      { fr: "À venir : stabilité numérique, données financières réelles, ACP et analyse factorielle", en: "Next: numerical stability, real financial data, PCA and factor analysis" },
    ],
    results: [
      { fr: "Résidus orthogonaux aux colonnes de X vérifiés numériquement (Qᵀr ≈ 10⁻¹⁶)", en: "Residuals numerically orthogonal to X's columns (Qᵀr ≈ 10⁻¹⁶)" },
      { fr: "Régression marché / actif : β = 1,99, R² = 0,997 sur l'exemple de validation", en: "Market / asset regression: β = 1.99, R² = 0.997 on the validation example" },
    ],
    metrics: [
      { label: { fr: "notebooks prévus", en: "planned notebooks" }, value: "6" },
      { label: { fr: "avancement", en: "progress" }, value: "~50 %" },
    ],
    stack: ["Python", "NumPy", "SciPy", "pytest"],
    github: "https://github.com/Kesiah-lps/quantitative-regression-engine",
  },
  {
    slug: "football-value-betting",
    question: { fr: "Un modèle statistique peut-il battre les bookmakers ?", en: "Can a statistical model beat the bookmakers?" },
    keyResult: { value: "+3,1 %", label: { fr: "de closing-line value sur ~7 600 paris, positive chaque saison, en prenant le bookmaker le plus précis comme référence", en: "closing-line value over ~7,600 bets, positive every season, using the sharpest bookmaker as reference" } },
    visuals: [
      {
        kind: "bars",
        title: { fr: "Qualité des probabilités (log loss, plus bas = meilleur, axe zoomé)", en: "Probability quality (log loss, lower is better, zoomed axis)" },
        baseline: 0.95,
        bars: [
          { label: { fr: "Fréquences naïves", en: "Naive frequencies" }, value: 1.073, display: "1,073" },
          { label: { fr: "Mon modèle Dixon-Coles", en: "My Dixon-Coles model" }, value: 1.004, display: "1,004", highlight: true },
          { label: { fr: "Marché avant clôture", en: "Market, pre-closing" }, value: 0.978, display: "0,978" },
          { label: { fr: "Marché à la clôture", en: "Market, closing" }, value: 0.975, display: "0,975" },
        ],
        note: { fr: "Conclusion honnête : le marché est plus précis que le modèle dans les 9 ligues.", en: "Honest conclusion: the market beats the model in all 9 leagues." },
      },
    ],
    name: "Can a Statistical Model Beat Football Bookmakers?",
    status: "done",
    category: "research",
    importance: 2,
    lastUpdate: "2026-12-01",
    pitch: {
      fr: "Un modèle Dixon-Coles testé contre de vraies cotes sur 35 000 matchs : le marché gagne, mais une petite inefficacité persiste.",
      en: "A Dixon-Coles model tested against real odds over 35,000 matches: the market wins, but a small inefficiency persists.",
    },
    problem: {
      fr: "Un modèle statistique classique peut-il trouver un avantage face aux marchés de paris, avec une évaluation strictement hors échantillon ?",
      en: "Can a classic statistical model find an edge against betting markets under strictly out-of-sample evaluation?",
    },
    approach: [
      { fr: "Modèle Dixon-Coles ajusté par maximum de vraisemblance, réajusté chaque semaine (walk-forward)", en: "Dixon-Coles model fitted by maximum likelihood, refitted weekly (walk-forward)" },
      { fr: "9 ligues européennes, saisons 2015 à 2026, cotes réelles", en: "9 European leagues, 2015 to 2026 seasons, real odds" },
      { fr: "ROI avec intervalles de confiance bootstrap, closing-line value, 14 tests sans look-ahead", en: "ROI with bootstrap confidence intervals, closing-line value, 14 no-look-ahead tests" },
    ],
    results: [
      { fr: "Le marché est plus précis que le modèle dans les 9 ligues", en: "The market is more accurate than the model in all 9 leagues" },
      { fr: "Une stratégie qui prend le bookmaker le plus précis comme référence obtient une CLV positive chaque saison (+3,1 % sur environ 7 600 paris)", en: "A strategy using the sharpest bookmaker as reference shows positive CLV every season (+3.1% over ~7,600 bets)" },
    ],
    stack: ["Python", "pandas", "SciPy", "statsmodels", "Streamlit"],
    github: "https://github.com/Kesiah-lps/football-value-betting-research",
  },
  {
    slug: "quant-research-engine",
    question: { fr: "Comment mesurer la performance et le risque d'un portefeuille de bout en bout, sans se mentir ?", en: "How do you measure a portfolio's performance and risk end to end, without fooling yourself?" },
    keyResult: { value: "43", label: { fr: "tests automatisés, dont l'absence de look-ahead et la récupération des paramètres GARCH", en: "automated tests, including no look-ahead and GARCH parameter recovery" } },
    visuals: [
      { kind: "modules", title: { fr: "Les modules de la plateforme", en: "Platform modules" }, items: ["Data engine", "Portfolio ledger (FIFO / avg cost)", "TWR / IRR", "Statistical tests", "GARCH(1,1) · HAR-RV", "VaR / ES · Kupiec", "Walk-forward backtest", "Paper trading", "Streamlit dashboard"] },
    ],
    name: "Quant Research Engine",
    status: "done",
    category: "risk",
    importance: 2,
    lastUpdate: "2026-12-01",
    pitch: {
      fr: "Une plateforme d'analyse de portefeuille et de risque : données, performance, volatilité, VaR, backtesting.",
      en: "A portfolio and risk analytics platform: data, performance, volatility, VaR, backtesting.",
    },
    problem: {
      fr: "Mesurer et expliquer la performance et le risque d'un portefeuille de bout en bout, avec des données fiables et des tests honnêtes.",
      en: "Measure and explain a portfolio's performance and risk end to end, with reliable data and honest tests.",
    },
    approach: [
      { fr: "Collecte de données avec contrôles qualité, registre des transactions (FIFO et coût moyen)", en: "Data collection with quality checks, transaction ledger (FIFO and average cost)" },
      { fr: "TWR et IRR, modèles de volatilité GARCH(1,1) et HAR, VaR / ES avec backtest de Kupiec", en: "TWR and IRR, GARCH(1,1) and HAR volatility models, VaR / ES with Kupiec backtest" },
      { fr: "Backtesting walk-forward, paper trading, tableau de bord Streamlit", en: "Walk-forward backtesting, paper trading, Streamlit dashboard" },
    ],
    results: [{ fr: "43 tests automatisés, dont l'absence de look-ahead et la récupération des paramètres GARCH", en: "43 automated tests, including no look-ahead and GARCH parameter recovery" }],
    stack: ["Python", "pandas", "statsmodels", "SQLite", "Streamlit"],
    github: "https://github.com/Kesiah-lps/quant-research-engine",
  },
  {
    slug: "sp500-risk-analysis",
    question: { fr: "Un modèle de VaR historique tient-il ses promesses sur de vraies actions ?", en: "Does a historical VaR model keep its promises on real stocks?" },
    keyResult: { value: "505", label: { fr: "actions du S&P 500 analysées sur 4 ans (497 472 observations)", en: "S&P 500 stocks analysed over 4 years (497,472 observations)" } },
    name: "Market Risk Analytics: S&P 500 (2014–2017)",
    status: "done",
    category: "risk",
    importance: 1,
    lastUpdate: "2026-10-21",
    pitch: {
      fr: "Risque de marché historique sur 505 actions : volatilité, drawdowns, VaR / CVaR et backtesting.",
      en: "Historical market risk across 505 stocks: volatility, drawdowns, VaR / CVaR and backtesting.",
    },
    problem: {
      fr: "Mesurer le risque baissier d'actions du S&P 500 et vérifier si un modèle de VaR historique tient ses promesses.",
      en: "Measure the downside risk of S&P 500 stocks and check whether a historical VaR model holds up.",
    },
    approach: [
      { fr: "497 472 observations quotidiennes, contrôles de qualité des données", en: "497,472 daily observations, data quality checks" },
      { fr: "Volatilité annualisée, drawdown maximal, VaR et CVaR", en: "Annualised volatility, maximum drawdown, VaR and CVaR" },
      { fr: "Backtest de la VaR historique en fenêtre glissante", en: "Rolling-window backtest of historical VaR" },
    ],
    results: [{ fr: "Évaluation critique du modèle de VaR et de l'effet de la qualité des données", en: "Critical assessment of the VaR model and of data quality effects" }],
    stack: ["Python", "pandas"],
    github: "https://github.com/Kesiah-lps/portfolio-performance-analysis-S-P-500-2014-2017",
  },
  {
    slug: "credit-scoring-ml",
    question: { fr: "Peut-on prédire qui obtiendra un prêt à partir de son profil ?", en: "Can you predict who gets a loan from their profile?" },
    keyResult: { value: "AUC 1,00", label: { fr: "un score parfait… qui trahissait une fuite de données, détectée et expliquée", en: "a perfect score… that revealed target leakage, detected and explained" } },
    visuals: [
      { kind: "image", src: "/projects/credit-eligibility.png", alt: { fr: "Nuage des prêts existants et grille d'éligibilité", en: "Existing loans and eligibility grid" }, caption: { fr: "Figure du dépôt : seuls 6,6 % des prêts existants respectent la grille d'éligibilité", en: "Repo figure: only 6.6% of existing loans meet the eligibility grid" } },
    ],
    name: "Credit Scoring & Borrower Segmentation",
    status: "done",
    category: "ml",
    importance: 1,
    lastUpdate: "2026-12-01",
    pitch: {
      fr: "32 424 profils d'emprunteurs : scoring, détection de fuite de données et segmentation K-Means.",
      en: "32,424 borrower profiles: scoring, target-leakage detection and K-Means segmentation.",
    },
    problem: {
      fr: "Peut-on prédire le score de crédit et l'octroi d'un prêt à partir du profil d'un emprunteur ?",
      en: "Can credit score and loan approval be predicted from a borrower's profile?",
    },
    approach: [
      { fr: "Découpage temporel train / test, baselines et tests de permutation", en: "Temporal train / test split, baselines and permutation tests" },
      { fr: "Grille d'éligibilité par règles (score, DTI, reste à vivre)", en: "Rule-based eligibility grid (score, DTI, disposable income)" },
      { fr: "Segmentation K-Means des emprunteurs, tableau de bord Streamlit", en: "K-Means borrower segmentation, Streamlit dashboard" },
    ],
    results: [
      { fr: "Le score n'est pas prédictible (AUC ≈ 0,50, permutation p = 0,69) : le modèle le dit honnêtement", en: "The score is not predictable (AUC ≈ 0.50, permutation p = 0.69): the analysis says so honestly" },
      { fr: "Une variable connue seulement après l'octroi fait passer l'AUC à 1,00 : fuite de données détectée", en: "A variable only known after approval pushes AUC to 1.00: target leakage detected" },
    ],
    stack: ["Python", "pandas", "scikit-learn", "Streamlit"],
    github: "https://github.com/Kesiah-lps/personnal-finance-ml",
  },
];

/** Couleur de chaque catégorie de projet */
export const CATEGORY_COLOR: Record<Project["category"], string> = {
  risk: "#F5C26B",
  linalg: "#6FB7FF",
  ml: "#8B5CF6",
  research: "#D946EF",
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
