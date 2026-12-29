export const featuredWork = [
  {
    id: "finance",
    title: "Finance Lab: G10 hedges and FX variance",
    domain: "Finance Lab",
    description:
      "Pre-registered FX variance, VRP, and G10 hedge tests on ECB fixtures. Family G: 0/20 cells beat a static 100% hedge. Grand joint Romano–Wolf A–E is 6/41; A–F is 10/53. No live trading and no after-fee edge.",
    status: "paper only",
    href: "falsification.html",
    accent: true,
  },
  {
    id: "soglia",
    title: "SOGLIA FX: public-fixture audit",
    domain: "SOGLIA FX",
    description:
      "Ridge forecasts on a public FX fixture. The 512-day size-control gate failed. The 2,816-day expansion puts placebo FPR inside band and labels GBPUSD/USDMXN at 2 bp genuine_null. Zero rejections is not a trading edge.",
    status: "paper only",
    href: "falsified.html",
  },
  {
    id: "hodge",
    title: "Hodge: remaining Weil members",
    domain: "Hodge research",
    description:
      "Unrestricted Hodge conjecture is not claimed. Iteration 612 is a type-(1,3) K3-type embedding (1,6,1). Remaining Weil half-twists stay (2,4,2) and are not IHS. Locks 103/123/404/202 still hold. Not a proof.",
    status: "open",
    href: "methods.html#weil-obstruction",
  },
  {
    id: "arb",
    title: "Prediction-market paper tape",
    domain: "Arb lab",
    description:
      "Holm ∩ PASS-bar is none. n80 to clear 170.5 bps is 2,854. The late-oracle family is FAIL-N at n=22. The complement collection harness does not score P&L. No live orders.",
    status: "paper only",
    href: "research.html",
  },
  {
    id: "kalshi",
    title: "Kalshi quoting on a sealed tape",
    domain: "Kalshi MM",
    description:
      "Paired-flatten quoting is FALSIFIED: after-fee mean −$1.52 / 100, CI entirely below zero. The regime/archetype grid is UNSCORED (0/24 cells clear 55% completion). Second holdout sealed.",
    status: "falsified",
    href: "falsified.html",
    accent: true,
  },
  {
    id: "methods",
    title: "How a result gets on this site",
    domain: "Methods",
    description:
      "Hypotheses are frozen before the holdout opens. Statuses are FALSIFIED, FAIL-N, UNSCORED, or PASS. PASS is a statistical gate, not permission to trade. Conservative Holm/BH on this site stay 0 unless a published ledger says otherwise.",
    status: "methods",
    href: "methods.html",
  },
];
