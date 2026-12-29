/** Headline FALSIFIED rows only. Plain English. Published lab fields. Not a trading edge. */

export const FALSIFIED_HIGHLIGHTS = [
  {
    id: "fx-vrp-semivariance-asymm",
    bookId: "fx-vrp-semivariance-asymm-v1",
    title: "Asymmetric downside VRP is not special",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#31",
    summary:
      "We asked whether downside realized-semivariance predicted next-day FX variance better than the upside. Both sides cleared the same gates. The asymmetric story did not survive.",
  },
  {
    id: "kalshi-quoting-paired-flatten",
    bookId: "kalshi-quoting-paired-flatten-v1",
    title: "Paired-flatten quoting lost money after fees",
    lab: "Kalshi MM",
    prLabel: "bfi-kalshi-mm#11",
    summary:
      "A pre-registered quoting rule that flattened leftover inventory after a lag was scored on the n=556 paper tape. The after-fee 95% interval sat entirely below zero. No live orders.",
  },
  {
    id: "fx-eurchf-ortho-lowvol-diag",
    bookId: "fx-eurchf-ortho-lowvol-diag-v1",
    title: "The SNB peg does not explain EURCHF",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#36",
    summary:
      "The confirmation window has zero SNB floor days. Adding a floor dummy still leaves EURCHF orthogonal to USD plus global vol. Low-vol attenuation holds; the joint SNB claim does not.",
  },
  {
    id: "fx-eurchf-ortho-robust",
    bookId: "fx-eurchf-ortho-robust-v1",
    title: "EURCHF orthogonality still fails 4/6 after robustness",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#38",
    summary:
      "Replay p=0.473549. USD-only residualization and train-ex-floor restore some pairs, but 4/6 still fail. The SNB floor window has n=0. Not a trading edge.",
  },
  {
    id: "fx-c11-rate-gap-closed",
    bookId: "fx-c11-rate-gap-closed-v1",
    title: "The C11 rate-gap closed after costs",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#42",
    summary:
      "Phase 154 closed the C11 rate-gap claim. Family K Romano–Wolf is 2/8 at a negative 20 bp discovery. Confirmation at 5 bp is −0.0382%. Not a trading edge.",
  },
  {
    id: "soglia-fx-real-audit",
    bookId: "soglia-fx-real-audit-v1",
    title: "SOGLIA FX size control failed on 512 days",
    lab: "SOGLIA FX",
    prLabel: "bfi-finance-agents#6",
    summary:
      "Ridge forecasts on a public 512-day fixture showed zero Holm/BH/Romano–Wolf rejections, but placebo false-positive rates sat outside the pre-registered size band. Size calibration landed later on the 2,816-day expansion.",
  },
  {
    id: "fx-vrp-oos-spa",
    bookId: "fx-vrp-oos-spa-v1",
    title: "Out-of-sample SPA did not rescue VRP",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#27",
    summary:
      "Hansen SPA on the confirmation window did not keep the VRP proxy ahead of the frozen benchmarks after costs. The row stays FALSIFIED.",
  },
  {
    id: "fx-har-shrink-factor",
    bookId: "fx-har-shrink-factor-v1",
    title: "Shrinkage factors did not beat HAR-RV",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#22",
    summary:
      "A shrunk common-factor HAR variant missed the pre-registered pair-count gate. Simpler HAR-RV remains the better description on this fixture.",
  },
];

export const SCOPE_NOTES = [
  {
    id: "hodge",
    title: "Hodge conjecture",
    body: "Unrestricted Hodge remains open and is not claimed. Iteration 613 type-(1,3) CM even models have discs 64/4/2500 and Hodge (1,6,1). They are not Weil type (2,2). Prior locks 103/123/404/202 still hold. This is not a proof and not a counterexample.",
  },
  {
    id: "trading",
    title: "No live trading",
    body: "Nothing on this site places orders, holds funds, calls exchange APIs, or emits a trading signal. PASS is a pre-registered statistical gate. Family survivors and genuine_null labels are not an edge.",
  },
  {
    id: "utility",
    title: "G10 dynamic hedges",
    body: "Family G 0/20 gamma×cost cells beat static 100% hedge on certainty equivalent. Romano–Wolf 27/27 remain worse than static. That is a published negative result, not a strategy.",
  },
];
