/** Headline FALSIFIED rows only. Plain English. Published lab fields. Not a trading edge. */

export const FALSIFIED_HIGHLIGHTS = [
  {
    id: "kalshi-maker-queue-adverse-fill-sim",
    bookId: "kalshi-maker-queue-adverse-fill-sim-v1",
    title: "Kalshi post-only dual-bid fill-sim failed after fees",
    lab: "Kalshi MM",
    prLabel: "bfi-kalshi-mm#20",
    summary:
      "On 586 paper windows the queue/adverse fill-sim completed 0 of 12 two-sided fills. After-fee mean was −$0.0135 per $100. n met 400. FAIL maps to FALSIFIED. No live orders.",
  },
  {
    id: "fx-harq-dist-horizon",
    bookId: "fx-harq-dist-horizon-v1",
    title: "HAR-Q Student-t lost the CRPS race",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#53",
    summary:
      "Student-t improved QLIKE and tails, but best heavy CRPS was 0/6. The jointly gated distribution story did not survive. Not a trading edge.",
  },
  {
    id: "fx-vol-managed-utility",
    bookId: "fx-vol-managed-utility-v1",
    title: "Vol-managed HAR-Q utility missed after 1 bp",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#53",
    summary:
      "HAR-Q versus HAR-RV mean-variance utility net of 1 bp one-way scored 0/6. Hitting a vol target is not a utility edge. Paper only.",
  },
  {
    id: "fx-ewma-nfci-mechanism",
    bookId: "fx-ewma-nfci-mechanism-v1",
    title: "EWMA mechanisms did not explain the sign flip",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#52",
    summary:
      "Holm-with-sign was 0/4. mechanism_explains_sign_flip=false. C11 stays FALSIFIED. Not a trading edge.",
  },
  {
    id: "fx-lmw-downside-capm",
    bookId: "fx-lmw-downside-capm-v1",
    title: "Downside-risk CAPM did not price HML_FX",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#52",
    summary:
      "Holm survivors were 4/6, but hml_priced_by_downside_risk=false. The priced-by-downside-risk claim did not survive. Not a trading edge.",
  },
  {
    id: "soglia-fx-gjr-fhs-msgarch",
    bookId: "soglia-fx-gjr-fhs-msgarch-v1",
    title: "GJR-FHS and MS-GARCH pinball missed every cell",
    lab: "SOGLIA FX",
    prLabel: "bfi-finance-agents#13",
    summary:
      "Holm/BH/Romano–Wolf 0/0/0. 18/18 genuine_null stays out of grand-joint. Tail models under-forecasted clustered exceedances. Not a trading book.",
  },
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
    id: "fx-phase159-c11-reconcile",
    bookId: "fx-phase159-c11-reconcile-v1",
    title: "C11 stayed FALSIFIED after the Phase 159 reconcile",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#48",
    summary:
      "Confirmation HAC p=0.147561. claim_upgraded=false. The Phase 154 miss is not overturned. Not a trading edge.",
  },
  {
    id: "fx-harx-tar-lstar",
    bookId: "fx-harx-tar-lstar-v1",
    title: "TAR/LSTAR HAR-X missed every pair",
    lab: "Finance Lab",
    prLabel: "bfi-finance-lab#46",
    summary:
      "A threshold HAR-X family scored Holm/BH/Romano–Wolf 0/6. The nonlinear HAR story did not survive. Not a trading edge.",
  },
  {
    id: "kalshi-quoting-immediate-cross-complete",
    bookId: "kalshi-quoting-immediate-cross-complete-v1",
    title: "Immediate-cross quoting lost money out of sample",
    lab: "Kalshi MM",
    prLabel: "bfi-kalshi-mm#16",
    summary:
      "On 2,016 paper windows the rule completed 27.8% of quotes, mean P&L was −$0.33 per $100, and DSR was 0.00. No live orders.",
  },
  {
    id: "soglia-fx-vol-targeted-basket",
    bookId: "soglia-fx-vol-targeted-basket-v1",
    title: "A paper vol-targeted basket did not beat 1/N",
    lab: "SOGLIA FX",
    prLabel: "bfi-finance-agents#11",
    summary:
      "Twelve Holm/Romano–Wolf tests against equal weight all missed. This is a size audit of a paper basket, not a trading book.",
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
    body: "Unrestricted Hodge remains open and is not claimed. Iteration 616 realises disc-4 MW rank 0; remaining W_K is not in ker N, so the associated normal function is not admissible. HC-616 stays open. Iteration 614 remaining Weil members have MT group SU(2,2). This is not a proof and not a counterexample.",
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
