// ─────────────────────────────────────────────────────────────
// Le cœur quant des démos : portage en TypeScript de mon moteur Python
// (github.com/Kesiah-lps/monte-carlo-engine). Même algorithme, même logique.
// ─────────────────────────────────────────────────────────────

export type Matrix = number[][];

/** Décomposition de Cholesky : Σ = L Lᵀ (L triangulaire inférieure) */
export function cholesky(A: Matrix): Matrix {
  const n = A.length;
  const L: Matrix = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let j = 0; j < n; j++) {
    // 1) Diagonale : A[j][j] moins les carrés déjà placés sur la ligne j
    let s = A[j][j];
    for (let k = 0; k < j; k++) s -= L[j][k] * L[j][k];
    if (s <= 0) throw new Error("not-positive-definite");
    L[j][j] = Math.sqrt(s);
    // 2) Sous la diagonale : ce qu'il reste de A[i][j], divisé par L[j][j]
    for (let i = j + 1; i < n; i++) {
      let t = A[i][j];
      for (let k = 0; k < j; k++) t -= L[i][k] * L[j][k];
      L[i][j] = t / L[j][j];
    }
  }
  return L;
}

/** Covariance à partir des volatilités et des corrélations : cov(i,j) = σi σj ρij */
export function covariance(vols: number[], corr: Matrix): Matrix {
  return vols.map((vi, i) => vols.map((vj, j) => vi * vj * corr[i][j]));
}

/** Simule n jours de rendements corrélés (Z · Lᵀ) à partir d'une covariance annuelle */
export function simulateReturns(sigmaAnnual: Matrix, nDays: number, normal: () => number): Float64Array[] {
  const n = sigmaAnnual.length;
  const L = cholesky(sigmaAnnual.map((r) => r.map((v) => v / 252))); // covariance d'un jour
  const out = Array.from({ length: n }, () => new Float64Array(nDays));
  const z = new Float64Array(n);
  for (let d = 0; d < nDays; d++) {
    for (let k = 0; k < n; k++) z[k] = normal();
    for (let i = 0; i < n; i++) {
      let r = 0;
      for (let k = 0; k <= i; k++) r += L[i][k] * z[k];
      out[i][d] = r;
    }
  }
  return out;
}

/** VaR : perte dépassée seulement (1 − niveau) du temps, en positif */
export function valueAtRisk(pnl: Float64Array, level = 0.99) {
  const sorted = Float64Array.from(pnl).sort();
  return -sorted[Math.floor((1 - level) * sorted.length)];
}

/** Expected Shortfall : perte moyenne au-delà de la VaR */
export function expectedShortfall(pnl: Float64Array, level = 0.99) {
  const sorted = Float64Array.from(pnl).sort();
  const k = Math.max(1, Math.floor((1 - level) * sorted.length));
  let s = 0;
  for (let i = 0; i < k; i++) s += sorted[i];
  return -s / k;
}
