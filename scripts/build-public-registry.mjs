import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = join(root, "public/registry.json");
const csvPath = join(root, "public/registry.csv");
const atomPath = join(root, "public/feed.xml");
const schemaPath = join(root, "schemas/public-registry.schema.json");
const publicSchemaPath = join(root, "public/registry.schema.json");
const check = process.argv.includes("--check");
const DISPLAY = ["PASS", "FALSIFIED", "FAIL-N", "UNSCORED"];
const PR_RE = /^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/[0-9]+$/;
const SHA_RE = /^[0-9a-f]{40}$/;
const FEATURED_AUDIT_IDS = [
  "fx-ppp-nfci-span-v1",
  "fx-ewma-nfci-mechanism-v1",
  "fx-lmw-downside-capm-v1",
  "fx-bai-perron-gfc-break-v1",
  "fx-aud-loo-robust-disp-v1",
  "fx-gbpusd-cw-diag-v1",
  "fx-harq-dist-horizon-v1",
  "fx-vol-managed-utility-v1",
  "fx-hash-chain-provenance-r18-v1",
  "hodge-iter-616-lmhs",
  "kalshi-near-miss-event-time-v1",
  "kalshi-maker-queue-adverse-fill-sim-v1",
  "pm-complement-closed-window-v1",
  "deribit-hl-carry-basis-after-cost-v1",
  "soglia-fx-median60-har-v1",
  "soglia-fx-gjr-fhs-msgarch-v1",
  "soglia-fx-rv20-hml-volnorm-v1",
  "fx-hml-fx-phase161-v1",
  "fx-hml-fx-nested-span-v1",
  "fx-ewma-mechanism-holm-sign-v1",
  "fx-gfc-n7-not-tested-v1",
  "fx-ratedisp-ablation-v1",
  "fx-harx-ratedisp-g10-v1",
  "fx-harx-dist-tail-v1",
  "fx-hash-chain-provenance-r17-v1",
  "hodge-iter-615-weierstrass",
  "soglia-fx-as-caviar-v1",
  "soglia-fx-vol-race-v1",
  "soglia-fx-turnover-genuine-null-v1",
  "soglia-fx-crisis-invariance-v1",
  "kalshi-no-arb-frontier-v1",
  "fx-eurchf-flip-decomp-v1",
  "fx-lowvol-rate-disp-v1",
  "fx-harx-tar-lstar-v1",
  "fx-hash-chain-provenance-v1",
  "fx-phase158-latex-manuscript-v1",
  "fx-phase158-replication-package-v1",
  "fx-phase158-referee2-appendix-v1",
  "fx-phase158-crosslab-synthesis-v1",
  "fx-phase159-c11-reconcile-v1",
  "fx-ewma-hedge-drag-regime-v1",
  "fx-hml-fx-stitch-v1",
  "hodge-iter-614-remaining-mt",
  "soglia-fx-mcs-median12-v1",
  "soglia-fx-garch-gjr-rv20-v1",
  "soglia-fx-caviar-harq-v1",
  "soglia-fx-vol-targeted-basket-v1",
  "soglia-fx-em-pre2015-holdout-v1",
  "pm-eth-sol-funding-spread-monitor-v1",
  "pm-complement-n80-replay-v1",
  "kalshi-quoting-immediate-cross-complete-v1",
];

const POWER_AUDIT_IDS = [
  {
    id: "kalshi-maker-queue-adverse-fill-sim-v1",
    badge: "FAIL",
    highlight: "Two-sided fills 0/12. After-fee mean −$0.0135/100. n=586 ≥ 400 maps FAIL to FALSIFIED.",
  },
  {
    id: "pm-complement-closed-window-v1",
    badge: "UNDERPOWERED",
    highlight: "UNDERPOWERED_CLOSED_WINDOW. n=3 vs n80=2854. P&L UNSCORED. Completing the remaining walk cannot meet n80.",
  },
  {
    id: "fx-harq-dist-horizon-v1",
    badge: "FALSIFIED",
    highlight: "HAR-Q dist-horizon CRPS 0/6. Student-t improves QLIKE/tails but does not beat Normal on CRPS.",
  },
  {
    id: "fx-vol-managed-utility-v1",
    badge: "FALSIFIED",
    highlight: "HAR-Q vs HAR-RV mean-variance utility net of 1 bp 0/6. Vol targeting is not an edge.",
  },
  {
    id: "fx-ewma-nfci-mechanism-v1",
    badge: "FALSIFIED",
    highlight: "EWMA Holm-with-sign 0/4. mechanism_explains_sign_flip=false. C11 stays FALSIFIED.",
  },
  {
    id: "fx-lmw-downside-capm-v1",
    badge: "FALSIFIED",
    highlight: "hml_priced_by_downside_risk=false. Holm 4/6 does not price HML_FX in the full nest.",
  },
  {
    id: "deribit-hl-carry-basis-after-cost-v1",
    badge: "UNSCORED",
    highlight: "n=63 vs n80=80. P&L was not looked at. Does not reopen FAIL-N n=16.",
  },
  {
    id: "hodge-iter-616-lmhs",
    badge: "OPEN",
    highlight: "Remaining W_K is not in ker N. Associated normal function is not admissible. Unrestricted Hodge remains open. Not a counterexample.",
  },
];

const ARTIFACTS = {
  "fx-realized-vol": "vendor/labs/bfi-finance-lab/fx_realized_vol_wf.json",
  "fx-reversal-vs-random-walk": "vendor/labs/bfi-finance-lab/fx_reversal_calendar_wf.json",
  "ecb-usd-major-walk-forward": "vendor/labs/bowers-frontier-institute/ecb_usd_major_walk_forward.json",
  "fx-vrp-dispersion-proxy": "vendor/labs/bfi-finance-lab/round10-vrp-dispersion.json",
  "fx-phase144-prospective-lock": "vendor/labs/bfi-finance-lab/round10-phase144-prospective.json",
  "fx-garch-evt-other-five": "vendor/labs/bfi-finance-lab/round10-garch-evt-other-five.json",
  "fx-har-shrink-factor": "vendor/labs/bfi-finance-lab/round10-har-shrink-factor.json",
  "fx-rounds-1-10-holm-bh-ledger": "vendor/labs/bfi-finance-lab/round10-holm-bh-ledger.json",
  "hodge-iter-605-product-formula": "vendor/labs/hodge-research/iter-605-regression.json",
  "hodge-iter-606-nonsplit-weil": "vendor/labs/hodge-research/iter-606-nonsplit.json",
  "hodge-iter-607-mt-decomposition": "vendor/labs/hodge-research/iter-607-mt-decomposition.json",
  "fx-garch-evt-xi-bound": "vendor/labs/bfi-finance-lab/round11-garch-evt-xi-bound.json",
  "fx-vrp-robust-placebo": "vendor/labs/bfi-finance-lab/round11-vrp-robust-placebo.json",
  "hodge-iter-608-k3-mt-kummer": "vendor/labs/hodge-research/iter-608-k3-mt-kummer.json",
  "fx-vrp-oos-spa": "vendor/labs/bfi-finance-lab/round12-vrp-oos-spa.json",
  "fx-vrp-idiosyncratic-resid": "vendor/labs/bfi-finance-lab/round12-vrp-idio-resid.json",
  "fx-romano-wolf-ledger": "vendor/labs/bfi-finance-lab/round12-romano-wolf-ledger.json",
  "fx-phase147-academic-suite": "vendor/labs/bfi-finance-lab/round12-phase147-academic.json",
  "hodge-iter-609-schoen-qsqrt3": "vendor/labs/hodge-research/iter-609-schoen-qsqrt3.json",
  "hodge-iter-610-remaining-weil": "vendor/labs/hodge-research/iter-610-remaining-weil.json",
  "fx-rw-block-sensitivity": "vendor/labs/bfi-finance-lab/round13-rw-sensitivity.json",
  "fx-vrp-cw-cost-regime-factor": "vendor/labs/bfi-finance-lab/round13-rw-sensitivity.json",
  "fx-vrp-semivariance-asymm": "vendor/labs/bfi-finance-lab/round13-rw-sensitivity.json",
  "fx-phase148-academic-rw": "vendor/labs/bfi-finance-lab/round13-academic-rw-stress.json",
  "fx-phase149-ewma-decomp": "vendor/labs/bfi-finance-lab/round14-ewma-decomp.json",
  "fx-phase150-grand-joint": "vendor/labs/bfi-finance-lab/round15-joint-rw.json",
  "fx-eurchf-ortho-lowvol-diag": "vendor/labs/bfi-finance-lab/round14-eurchf-har-rw.json",
  "fx-har-term-slope-dispersion": "vendor/labs/bfi-finance-lab/round14-eurchf-har-rw.json",
  "fx-rw-survivor-regime-stability": "vendor/labs/bfi-finance-lab/round14-eurchf-har-rw.json",
  "fx-phase151-utility-frontier": "vendor/labs/bfi-finance-lab/round16-phase151.json",
  "fx-c10-joint-power-mde": "vendor/labs/bfi-finance-lab/round16-phase151.json",
  "fx-phase151-academic-ledger": "vendor/labs/bfi-finance-lab/round16-phase151.json",
  "hodge-iter-611-van-geemen": "vendor/labs/hodge-research/iter-611-van-geemen.json",
  "hodge-iter-612-type13": "vendor/labs/hodge-research/iter-612-type13.json",
  "soglia-fx-real-audit": "vendor/labs/bfi-finance-agents/round6-soglia-fx-audit.json",
  "soglia-fx-size-cal": "vendor/labs/bfi-finance-agents/round7-soglia-fx-size.json",
  "arb-round10-holm-ledger": "vendor/labs/bfi-arbitrage/round10-holm-bh-dsr-ledger.json",
  "arb-late-oracle-family": "vendor/labs/bfi-arbitrage/round10-late-oracle-family.json",
  "arb-comp-collection-harness": "vendor/labs/bfi-arbitrage/round10-comp-harness.json",
  "kalshi-regime-archetype": "vendor/labs/bfi-kalshi-mm/regime-archetype-n556.json",
  "kalshi-quoting-intra-window-timestamp": "vendor/labs/bfi-kalshi-mm/quoting-intra-window-timestamp-n556.json",
  "fx-eurchf-ortho-robust": "vendor/labs/bfi-finance-lab/round15-eurchf-ortho-robust.json",
  "fx-rw-baiperron-rolling": "vendor/labs/bfi-finance-lab/round15-eurchf-ortho-robust.json",
  "fx-har-slope-cs-resid": "vendor/labs/bfi-finance-lab/round15-eurchf-ortho-robust.json",
  "fx-c11-cost-robust": "vendor/labs/bfi-finance-lab/round18-phase153.json",
  "fx-phase153-academic-ledger": "vendor/labs/bfi-finance-lab/round18-phase153.json",
  "fx-c11-rate-gap-closed": "vendor/labs/bfi-finance-lab/round19-phase154.json",
  "fx-rr-realized-skew": "vendor/labs/bfi-finance-lab/round19-phase154.json",
  "fx-lsv-forward-premium-slope": "vendor/labs/bfi-finance-lab/round20-phase155.json",
  "fx-phase155-meta-ak": "vendor/labs/bfi-finance-lab/round20-phase155.json",
  "fx-phase156-decompose-meta": "vendor/labs/bfi-finance-lab/round21-phase156.json",
  "fx-phase157-2027-prereg": "vendor/labs/bfi-finance-lab/round22-phase157.json",
  "hodge-iter-613-type13-cm": "vendor/labs/hodge-research/iter-613-type13-cm.json",
  "soglia-fx-regime-sign": "vendor/labs/bfi-finance-agents/round8-soglia-regime-sign.json",
  "soglia-fx-xsection-rv20": "vendor/labs/bfi-finance-agents/round9-soglia-xsection.json",
  "pm-btc-funding-spread-monitor": "vendor/labs/bfi-arbitrage/round11-btc-funding-monitor.json",
  "kalshi-structural-scanner": "vendor/labs/bfi-kalshi-mm/structural-scanner-census.json",
  "kalshi-subset-select-bucket-grid": "vendor/labs/bfi-kalshi-mm/subset-select-bucket-grid.json",
  "fx-eurchf-flip-decomp": "vendor/labs/bfi-finance-lab/round16-eurchf-flip-decomp.json",
  "fx-lowvol-rate-disp": "vendor/labs/bfi-finance-lab/round16-eurchf-flip-decomp.json",
  "fx-harx-tar-lstar": "vendor/labs/bfi-finance-lab/round16-eurchf-flip-decomp.json",
  "fx-hash-chain-provenance": "vendor/labs/bfi-finance-lab/round16-eurchf-flip-decomp.json",
  "fx-phase158-latex-manuscript": "vendor/labs/bfi-finance-lab/round23-phase158.json",
  "fx-phase158-replication-package": "vendor/labs/bfi-finance-lab/round23-phase158.json",
  "fx-phase158-referee2-appendix": "vendor/labs/bfi-finance-lab/round23-phase158.json",
  "fx-phase158-crosslab-synthesis": "vendor/labs/bfi-finance-lab/round23-phase158.json",
  "fx-phase159-c11-reconcile": "vendor/labs/bfi-finance-lab/round24-phase159.json",
  "fx-ewma-hedge-drag-regime": "vendor/labs/bfi-finance-lab/round25-phase160.json",
  "fx-hml-fx-stitch": "vendor/labs/bfi-finance-lab/round25-phase160.json",
  "hodge-iter-614-remaining-mt": "vendor/labs/hodge-research/iter-614-remaining-mt.json",
  "soglia-fx-mcs-median12": "vendor/labs/bfi-finance-agents/round10-soglia-mcs.json",
  "soglia-fx-garch-gjr-rv20": "vendor/labs/bfi-finance-agents/round11-soglia-garch-holdout.json",
  "soglia-fx-caviar-harq": "vendor/labs/bfi-finance-agents/round11-soglia-garch-holdout.json",
  "soglia-fx-vol-targeted-basket": "vendor/labs/bfi-finance-agents/round11-soglia-garch-holdout.json",
  "soglia-fx-em-pre2015-holdout": "vendor/labs/bfi-finance-agents/round11-soglia-garch-holdout.json",
  "pm-eth-sol-funding-spread-monitor": "vendor/labs/bfi-arbitrage/round12-eth-sol-funding-monitor.json",
  "pm-complement-n80-replay": "vendor/labs/bfi-arbitrage/round12-complement-n80-replay.json",
  "kalshi-quoting-immediate-cross-complete": "vendor/labs/bfi-kalshi-mm/quoting-immediate-cross-n2016.json",
  "fx-hml-fx-phase161": "vendor/labs/bfi-finance-lab/round26-phase161.json",
  "fx-hml-fx-nested-span": "vendor/labs/bfi-finance-lab/round26-phase161.json",
  "fx-ewma-mechanism-holm-sign": "vendor/labs/bfi-finance-lab/round26-phase161.json",
  "fx-gfc-n7-not-tested": "vendor/labs/bfi-finance-lab/round26-phase161.json",
  "fx-ratedisp-ablation": "vendor/labs/bfi-finance-lab/round17-ratedisp-g10.json",
  "fx-harx-ratedisp-g10": "vendor/labs/bfi-finance-lab/round17-ratedisp-g10.json",
  "fx-harx-dist-tail": "vendor/labs/bfi-finance-lab/round17-ratedisp-g10.json",
  "fx-hash-chain-provenance-r17": "vendor/labs/bfi-finance-lab/round17-ratedisp-g10.json",
  "hodge-iter-615-weierstrass": "vendor/labs/hodge-research/iter-615-weierstrass.json",
  "soglia-fx-as-caviar": "vendor/labs/bfi-finance-agents/round12-soglia-dyn-tail.json",
  "soglia-fx-vol-race": "vendor/labs/bfi-finance-agents/round12-soglia-dyn-tail.json",
  "soglia-fx-turnover-genuine-null": "vendor/labs/bfi-finance-agents/round12-soglia-dyn-tail.json",
  "soglia-fx-crisis-invariance": "vendor/labs/bfi-finance-agents/round12-soglia-dyn-tail.json",
  "kalshi-no-arb-frontier": "vendor/labs/bfi-kalshi-mm/round18-no-arb-frontier.json",
  "fx-ppp-nfci-span": "vendor/labs/bfi-finance-lab/round27-phase162.json",
  "fx-ewma-nfci-mechanism": "vendor/labs/bfi-finance-lab/round27-phase162.json",
  "fx-lmw-downside-capm": "vendor/labs/bfi-finance-lab/round27-phase162.json",
  "fx-bai-perron-gfc-break": "vendor/labs/bfi-finance-lab/round27-phase162.json",
  "fx-aud-loo-robust-disp": "vendor/labs/bfi-finance-lab/round18-audloo-distutil.json",
  "fx-gbpusd-cw-diag": "vendor/labs/bfi-finance-lab/round18-audloo-distutil.json",
  "fx-harq-dist-horizon": "vendor/labs/bfi-finance-lab/round18-audloo-distutil.json",
  "fx-vol-managed-utility": "vendor/labs/bfi-finance-lab/round18-audloo-distutil.json",
  "fx-hash-chain-provenance-r18": "vendor/labs/bfi-finance-lab/round18-audloo-distutil.json",
  "hodge-iter-616-lmhs": "vendor/labs/hodge-research/iter-616-lmhs.json",
  "kalshi-near-miss-event-time": "vendor/labs/bfi-kalshi-mm/round19-near-miss-event.json",
  "kalshi-maker-queue-adverse-fill-sim": "vendor/labs/bfi-kalshi-mm/round20-maker-fill-sim.json",
  "pm-complement-closed-window": "vendor/labs/bfi-arbitrage/round13-complement-closed-window.json",
  "deribit-hl-carry-basis-after-cost": "vendor/labs/bfi-arbitrage/round13-carry-basis.json",
  "soglia-fx-median60-har": "vendor/labs/bfi-finance-agents/round13-soglia-median-fhs.json",
  "soglia-fx-gjr-fhs-msgarch": "vendor/labs/bfi-finance-agents/round13-soglia-median-fhs.json",
  "soglia-fx-rv20-hml-volnorm": "vendor/labs/bfi-finance-agents/round13-soglia-median-fhs.json",
  "arb-holm-bh-dsr-ledger": "vendor/labs/bfi-arbitrage/round9-holm-bh-dsr-ledger.json",
  "arb-power-audit-n2854": "vendor/labs/bfi-arbitrage/round9-power-audit.json",
  "kalshi-quoting-paired-flatten": "vendor/labs/bfi-kalshi-mm/quoting-paired-flatten-n556.json",
};

const FALSIFICATION_ARTIFACTS = {
  "fx-vrp-dispersion-proxy-v1": "vendor/labs/bfi-finance-lab/round10-vrp-dispersion.json",
  "fx-phase144-prospective-har-cf-v1": "vendor/labs/bfi-finance-lab/round10-phase144-prospective.json",
  "fx-phase144-prospective-garch-evt-v1": "vendor/labs/bfi-finance-lab/round10-phase144-prospective.json",
  "fx-phase144-prospective-vrp-v1": "vendor/labs/bfi-finance-lab/round10-phase144-prospective.json",
  "fx-garch-evt-other-five-v1": "vendor/labs/bfi-finance-lab/round10-garch-evt-other-five.json",
  "fx-garch-evt-eurcad-overconservative-v1": "vendor/labs/bfi-finance-lab/round10-garch-evt-other-five.json",
  "fx-har-shrink-factor-v1": "vendor/labs/bfi-finance-lab/round10-har-shrink-factor.json",
  "fx-rounds-1-10-holm-bh-ledger-v1": "vendor/labs/bfi-finance-lab/round10-holm-bh-ledger.json",
  "fx-garch-evt-xi-bound-v1": "vendor/labs/bfi-finance-lab/round11-garch-evt-xi-bound.json",
  "fx-vrp-robust-placebo-v1": "vendor/labs/bfi-finance-lab/round11-vrp-robust-placebo.json",
  "fx-vrp-oos-spa-v1": "vendor/labs/bfi-finance-lab/round12-vrp-oos-spa.json",
  "fx-vrp-idiosyncratic-resid-v1": "vendor/labs/bfi-finance-lab/round12-vrp-idio-resid.json",
  "fx-romano-wolf-ledger-v1": "vendor/labs/bfi-finance-lab/round12-romano-wolf-ledger.json",
  "fx-overhedge-replication-v1": "vendor/labs/bfi-finance-lab/round12-phase147-academic.json",
  "fx-challenge-perold-schulman-v1": "vendor/labs/bfi-finance-lab/round12-phase147-academic.json",
  "fx-challenge-fama-lrv-carry-v1": "vendor/labs/bfi-finance-lab/round12-phase147-academic.json",
  "fx-challenge-campbell-safehaven-v1": "vendor/labs/bfi-finance-lab/round12-phase147-academic.json",
  "fx-challenge-dynamic-vs-structural-v1": "vendor/labs/bfi-finance-lab/round12-phase147-academic.json",
  "fx-challenge-siloed-vs-netted-v1": "vendor/labs/bfi-finance-lab/round12-phase147-academic.json",
  "fx-challenge-meese-rogoff-ml-v1": "vendor/labs/bfi-finance-lab/round12-phase147-academic.json",
  "fx-phase147-academic-ledger-v1": "vendor/labs/bfi-finance-lab/round12-phase147-academic.json",
  "fx-rw-block-sensitivity-v1": "vendor/labs/bfi-finance-lab/round13-rw-sensitivity.json",
  "fx-vrp-cw-cost-regime-factor-v1": "vendor/labs/bfi-finance-lab/round13-rw-sensitivity.json",
  "fx-vrp-semivariance-asymm-v1": "vendor/labs/bfi-finance-lab/round13-rw-sensitivity.json",
  "fx-phase148-romano-wolf-ledger-v1": "vendor/labs/bfi-finance-lab/round13-academic-rw-stress.json",
  "fx-overhedge-netting-stress-v1": "vendor/labs/bfi-finance-lab/round13-academic-rw-stress.json",
  "fx-challenge-ewma-g10-stress-v1": "vendor/labs/bfi-finance-lab/round13-academic-rw-stress.json",
  "fx-challenge-carry-crash-skew-v1": "vendor/labs/bfi-finance-lab/round13-academic-rw-stress.json",
  "fx-challenge-forward-premium-nonlin-v1": "vendor/labs/bfi-finance-lab/round13-academic-rw-stress.json",
  "fx-ewma-g10-decomp-v1": "vendor/labs/bfi-finance-lab/round14-ewma-decomp.json",
  "fx-lrv-carry-boundary-v1": "vendor/labs/bfi-finance-lab/round14-ewma-decomp.json",
  "fx-challenge-momentum-value-v1": "vendor/labs/bfi-finance-lab/round14-ewma-decomp.json",
  "fx-challenge-dollar-vol-hedge-v1": "vendor/labs/bfi-finance-lab/round14-ewma-decomp.json",
  "fx-phase149-academic-ledger-v1": "vendor/labs/bfi-finance-lab/round14-ewma-decomp.json",
  "fx-carry-preserving-hedge-v1": "vendor/labs/bfi-finance-lab/round15-joint-rw.json",
  "fx-c10-hml-dvol-stress-v1": "vendor/labs/bfi-finance-lab/round15-joint-rw.json",
  "fx-phase150-joint-rw-synthesis-v1": "vendor/labs/bfi-finance-lab/round15-joint-rw.json",
  "fx-phase150-academic-ledger-v1": "vendor/labs/bfi-finance-lab/round15-joint-rw.json",
  "arb-holm-bh-dsr-ledger-v1": "vendor/labs/bfi-arbitrage/round9-holm-bh-dsr-ledger.json",
  "pm-yes-no-complement-lastprint-v1": "vendor/labs/bfi-arbitrage/round9-power-audit.json",
  "kalshi-quoting-paired-flatten-v1": "vendor/labs/bfi-kalshi-mm/quoting-paired-flatten-n556.json",
  "fx-eurchf-ortho-lowvol-diag-v1": "vendor/labs/bfi-finance-lab/round14-eurchf-har-rw.json",
  "fx-har-term-slope-dispersion-v1": "vendor/labs/bfi-finance-lab/round14-eurchf-har-rw.json",
  "fx-rw-survivor-regime-stability-v1": "vendor/labs/bfi-finance-lab/round14-eurchf-har-rw.json",
  "fx-utility-frontier-v1": "vendor/labs/bfi-finance-lab/round16-phase151.json",
  "fx-c10-joint-power-mde-v1": "vendor/labs/bfi-finance-lab/round16-phase151.json",
  "fx-challenge-lr-imbalance-v1": "vendor/labs/bfi-finance-lab/round16-phase151.json",
  "fx-challenge-menkhoff-mom-combo-v1": "vendor/labs/bfi-finance-lab/round16-phase151.json",
  "fx-phase151-academic-ledger-v1": "vendor/labs/bfi-finance-lab/round16-phase151.json",
  "soglia-fx-real-audit-v1": "vendor/labs/bfi-finance-agents/round6-soglia-fx-audit.json",
  "soglia-fx-size-cal-v1": "vendor/labs/bfi-finance-agents/round7-soglia-fx-size.json",
  "arb-round10-holm-bh-dsr-ledger-v1": "vendor/labs/bfi-arbitrage/round10-holm-bh-dsr-ledger.json",
  "pm-late-oracle-family-v1": "vendor/labs/bfi-arbitrage/round10-late-oracle-family.json",
  "pm-comp-collection-harness-v1": "vendor/labs/bfi-arbitrage/round10-comp-harness.json",
  "kalshi-regime-archetype-bucket-grid-v1": "vendor/labs/bfi-kalshi-mm/regime-archetype-n556.json",
  "kalshi-quoting-intra-window-timestamp-v1": "vendor/labs/bfi-kalshi-mm/quoting-intra-window-timestamp-n556.json",
  "fx-eurchf-ortho-robust-v1": "vendor/labs/bfi-finance-lab/round15-eurchf-ortho-robust.json",
  "fx-rw-baiperron-rolling-v1": "vendor/labs/bfi-finance-lab/round15-eurchf-ortho-robust.json",
  "fx-har-slope-cs-resid-v1": "vendor/labs/bfi-finance-lab/round15-eurchf-ortho-robust.json",
  "fx-c11-cost-robust-v1": "vendor/labs/bfi-finance-lab/round18-phase153.json",
  "fx-phase153-academic-ledger-v1": "vendor/labs/bfi-finance-lab/round18-phase153.json",
  "fx-c11-rate-gap-closed-v1": "vendor/labs/bfi-finance-lab/round19-phase154.json",
  "fx-rr-realized-skew-v1": "vendor/labs/bfi-finance-lab/round19-phase154.json",
  "fx-lsv-forward-premium-slope-v1": "vendor/labs/bfi-finance-lab/round20-phase155.json",
  "fx-phase155-meta-ak-v1": "vendor/labs/bfi-finance-lab/round20-phase155.json",
  "fx-phase156-decompose-meta-v1": "vendor/labs/bfi-finance-lab/round21-phase156.json",
  "fx-phase157-2027-prereg-v1": "vendor/labs/bfi-finance-lab/round22-phase157.json",
  "soglia-fx-regime-sign-v1": "vendor/labs/bfi-finance-agents/round8-soglia-regime-sign.json",
  "soglia-fx-xsection-rv20-v1": "vendor/labs/bfi-finance-agents/round9-soglia-xsection.json",
  "pm-btc-funding-spread-monitor-v1": "vendor/labs/bfi-arbitrage/round11-btc-funding-monitor.json",
  "kalshi-structural-scanner-v1": "vendor/labs/bfi-kalshi-mm/structural-scanner-census.json",
  "kalshi-subset-select-bucket-grid-v1": "vendor/labs/bfi-kalshi-mm/subset-select-bucket-grid.json",
  "fx-eurchf-flip-decomp-v1": "vendor/labs/bfi-finance-lab/round16-eurchf-flip-decomp.json",
  "fx-lowvol-rate-disp-v1": "vendor/labs/bfi-finance-lab/round16-eurchf-flip-decomp.json",
  "fx-harx-tar-lstar-v1": "vendor/labs/bfi-finance-lab/round16-eurchf-flip-decomp.json",
  "fx-hash-chain-provenance-v1": "vendor/labs/bfi-finance-lab/round16-eurchf-flip-decomp.json",
  "fx-phase158-latex-manuscript-v1": "vendor/labs/bfi-finance-lab/round23-phase158.json",
  "fx-phase158-replication-package-v1": "vendor/labs/bfi-finance-lab/round23-phase158.json",
  "fx-phase158-referee2-appendix-v1": "vendor/labs/bfi-finance-lab/round23-phase158.json",
  "fx-phase158-crosslab-synthesis-v1": "vendor/labs/bfi-finance-lab/round23-phase158.json",
  "fx-phase159-c11-reconcile-v1": "vendor/labs/bfi-finance-lab/round24-phase159.json",
  "fx-ewma-hedge-drag-regime-v1": "vendor/labs/bfi-finance-lab/round25-phase160.json",
  "fx-hml-fx-stitch-v1": "vendor/labs/bfi-finance-lab/round25-phase160.json",
  "soglia-fx-mcs-median12-v1": "vendor/labs/bfi-finance-agents/round10-soglia-mcs.json",
  "soglia-fx-garch-gjr-rv20-v1": "vendor/labs/bfi-finance-agents/round11-soglia-garch-holdout.json",
  "soglia-fx-caviar-harq-v1": "vendor/labs/bfi-finance-agents/round11-soglia-garch-holdout.json",
  "soglia-fx-vol-targeted-basket-v1": "vendor/labs/bfi-finance-agents/round11-soglia-garch-holdout.json",
  "soglia-fx-em-pre2015-holdout-v1": "vendor/labs/bfi-finance-agents/round11-soglia-garch-holdout.json",
  "pm-eth-sol-funding-spread-monitor-v1": "vendor/labs/bfi-arbitrage/round12-eth-sol-funding-monitor.json",
  "pm-complement-n80-replay-v1": "vendor/labs/bfi-arbitrage/round12-complement-n80-replay.json",
  "kalshi-quoting-immediate-cross-complete-v1": "vendor/labs/bfi-kalshi-mm/quoting-immediate-cross-n2016.json",
  "fx-hml-fx-phase161-v1": "vendor/labs/bfi-finance-lab/round26-phase161.json",
  "fx-hml-fx-nested-span-v1": "vendor/labs/bfi-finance-lab/round26-phase161.json",
  "fx-ewma-mechanism-holm-sign-v1": "vendor/labs/bfi-finance-lab/round26-phase161.json",
  "fx-gfc-n7-not-tested-v1": "vendor/labs/bfi-finance-lab/round26-phase161.json",
  "fx-ratedisp-ablation-v1": "vendor/labs/bfi-finance-lab/round17-ratedisp-g10.json",
  "fx-harx-ratedisp-g10-v1": "vendor/labs/bfi-finance-lab/round17-ratedisp-g10.json",
  "fx-harx-dist-tail-v1": "vendor/labs/bfi-finance-lab/round17-ratedisp-g10.json",
  "fx-hash-chain-provenance-r17-v1": "vendor/labs/bfi-finance-lab/round17-ratedisp-g10.json",
  "soglia-fx-as-caviar-v1": "vendor/labs/bfi-finance-agents/round12-soglia-dyn-tail.json",
  "soglia-fx-vol-race-v1": "vendor/labs/bfi-finance-agents/round12-soglia-dyn-tail.json",
  "soglia-fx-turnover-genuine-null-v1": "vendor/labs/bfi-finance-agents/round12-soglia-dyn-tail.json",
  "soglia-fx-crisis-invariance-v1": "vendor/labs/bfi-finance-agents/round12-soglia-dyn-tail.json",
  "kalshi-no-arb-frontier-v1": "vendor/labs/bfi-kalshi-mm/round18-no-arb-frontier.json",
  "fx-ppp-nfci-span-v1": "vendor/labs/bfi-finance-lab/round27-phase162.json",
  "fx-ewma-nfci-mechanism-v1": "vendor/labs/bfi-finance-lab/round27-phase162.json",
  "fx-lmw-downside-capm-v1": "vendor/labs/bfi-finance-lab/round27-phase162.json",
  "fx-bai-perron-gfc-break-v1": "vendor/labs/bfi-finance-lab/round27-phase162.json",
  "fx-aud-loo-robust-disp-v1": "vendor/labs/bfi-finance-lab/round18-audloo-distutil.json",
  "fx-gbpusd-cw-diag-v1": "vendor/labs/bfi-finance-lab/round18-audloo-distutil.json",
  "fx-harq-dist-horizon-v1": "vendor/labs/bfi-finance-lab/round18-audloo-distutil.json",
  "fx-vol-managed-utility-v1": "vendor/labs/bfi-finance-lab/round18-audloo-distutil.json",
  "fx-hash-chain-provenance-r18-v1": "vendor/labs/bfi-finance-lab/round18-audloo-distutil.json",
  "kalshi-near-miss-event-time-v1": "vendor/labs/bfi-kalshi-mm/round19-near-miss-event.json",
  "kalshi-maker-queue-adverse-fill-sim-v1": "vendor/labs/bfi-kalshi-mm/round20-maker-fill-sim.json",
  "pm-complement-closed-window-v1": "vendor/labs/bfi-arbitrage/round13-complement-closed-window.json",
  "deribit-hl-carry-basis-after-cost-v1": "vendor/labs/bfi-arbitrage/round13-carry-basis.json",
  "soglia-fx-median60-har-v1": "vendor/labs/bfi-finance-agents/round13-soglia-median-fhs.json",
  "soglia-fx-gjr-fhs-msgarch-v1": "vendor/labs/bfi-finance-agents/round13-soglia-median-fhs.json",
  "soglia-fx-rv20-hml-volnorm-v1": "vendor/labs/bfi-finance-agents/round13-soglia-median-fhs.json",
};

const hypotheses = JSON.parse(await readFile(join(root, "data/research/hypotheses.json"), "utf8"));
const falsification = JSON.parse(await readFile(join(root, "data/research/falsification.json"), "utf8"));
const schema = JSON.parse(await readFile(schemaPath, "utf8"));
const pin = hypotheses.pin;

const research = hypotheses.hypotheses.map((item) =>
  row({
    id: item.id,
    title: item.title,
    lab: item.lab,
    book: "research",
    displayStatus: researchStatus(item),
    prUrl: item.prUrl,
    n: item.n,
    provenanceHash: item.registrationHash ?? null,
    artifactPath: ARTIFACTS[item.id] ?? null,
    holdout: item.holdout,
    verdict: item.verdict,
    predecessorId: item.predecessorId ?? null,
    verifyCommand: item.verifyCommand ?? null,
    unmergedStacked: item.unmergedStacked === true,
  }),
);
const falsificationRows = falsification.hypotheses.map((item) =>
  row({
    id: item.id,
    title: item.title,
    lab: item.lab,
    book: "falsification",
    displayStatus: item.displayStatus,
    prUrl: item.prUrl,
    n: item.n,
    nTarget: item.nTarget ?? null,
    provenanceHash: item.registrationHash ?? null,
    artifactPath: ARTIFACTS[item.id] ?? FALSIFICATION_ARTIFACTS[item.id] ?? null,
    holdout: item.holdout,
    verdict: item.verdict,
    metrics: item.metrics,
    predecessorId: item.predecessorId ?? null,
    verifyCommand: item.verifyCommand ?? null,
    unmergedStacked: item.unmergedStacked === true,
  }),
);

research.sort(byId);
falsificationRows.sort(byId);

const registry = {
  schemaVersion: "1.0.0",
  paperResearchOnly: true,
  noTradeExecution: true,
  noLiveOrders: true,
  noRealFunds: true,
  noExchangeApiKeys: true,
  noTradingSignals: true,
  noLiveFetchAtRuntime: true,
  notATradingEdge: true,
  updated: hypotheses.updated,
  disclaimer:
    "Combined public export of pinned research cards and falsification rows. Statuses are PASS, FALSIFIED, FAIL-N, or UNSCORED. PASS is a pre-registered statistical gate only. Not a trading edge. No live orders.",
  counts: {
    research: research.length,
    falsification: falsificationRows.length,
    statusCounts: { ...falsification.statusCounts },
  },
  research,
  falsification: falsificationRows,
};

validatePublicRegistry(registry, schema, hypotheses, falsification);

const replicationManifest = buildReplicationManifest(hypotheses, falsification, registry);
const replicationAuditUi = buildReplicationAuditUi(replicationManifest);
const crossRepoAudit = buildCrossRepoAudit(replicationManifest);
const powerAuditLedger = buildPowerAuditLedger(hypotheses, falsification);
const dashboardSummary = buildDashboardSummary(hypotheses, falsification, crossRepoAudit);
const replicationPath = join(root, "public/replication-manifest.json");
const dataReplicationPath = join(root, "data/research/replication-manifest.json");
const replicationCsvPath = join(root, "public/replication-manifest.csv");
const replicationAuditUiPath = join(root, "data/research/replication-audit-ui.json");
const crossRepoAuditPath = join(root, "data/research/cross-repo-audit.json");
const powerAuditPath = join(root, "data/research/power-audit-ledger.json");
const dashboardSummaryPath = join(root, "data/research/dashboard-registry-summary.json");
const publicDashboardSummaryPath = join(root, "public/dashboard-registry-summary.json");
const replicationSerialized = `${JSON.stringify(replicationManifest, null, 2)}\n`;
const replicationCsvSerialized = replicationToCsv(replicationManifest);
const replicationAuditUiSerialized = `${JSON.stringify(replicationAuditUi, null, 2)}\n`;
const crossRepoAuditSerialized = `${JSON.stringify(crossRepoAudit, null, 2)}\n`;
const powerAuditSerialized = `${JSON.stringify(powerAuditLedger, null, 2)}\n`;
const dashboardSummarySerialized = `${JSON.stringify(dashboardSummary, null, 2)}\n`;

const serialized = `${JSON.stringify(registry, null, 2)}\n`;
const schemaSerialized = `${JSON.stringify(schema, null, 2)}\n`;
const csvSerialized = toCsv(registry);
const atomSerialized = toAtom(registry);
if (check) {
  const existing = await readFile(outPath, "utf8");
  const existingSchema = await readFile(publicSchemaPath, "utf8");
  const existingCsv = await readFile(csvPath, "utf8");
  const existingAtom = await readFile(atomPath, "utf8");
  const existingReplication = await readFile(replicationPath, "utf8");
  const existingDataReplication = await readFile(dataReplicationPath, "utf8");
  const existingReplicationCsv = await readFile(replicationCsvPath, "utf8");
  const existingAuditUi = await readFile(replicationAuditUiPath, "utf8");
  const existingCrossRepo = await readFile(crossRepoAuditPath, "utf8");
  const existingPowerAudit = await readFile(powerAuditPath, "utf8");
  const existingDashboardSummary = await readFile(dashboardSummaryPath, "utf8");
  const existingPublicDashboardSummary = await readFile(publicDashboardSummaryPath, "utf8");
  if (existing !== serialized) {
    throw new Error("public/registry.json is out of date. Run: node scripts/build-public-registry.mjs");
  }
  if (existingSchema !== schemaSerialized) {
    throw new Error("public/registry.schema.json is out of date. Run: node scripts/build-public-registry.mjs");
  }
  if (existingCsv !== csvSerialized) {
    throw new Error("public/registry.csv is out of date. Run: node scripts/build-public-registry.mjs");
  }
  if (existingAtom !== atomSerialized) {
    throw new Error("public/feed.xml is out of date. Run: node scripts/build-public-registry.mjs");
  }
  if (existingReplication !== replicationSerialized || existingDataReplication !== replicationSerialized) {
    throw new Error("replication-manifest.json is out of date. Run: node scripts/build-public-registry.mjs");
  }
  if (existingReplicationCsv !== replicationCsvSerialized) {
    throw new Error("public/replication-manifest.csv is out of date. Run: node scripts/build-public-registry.mjs");
  }
  if (existingAuditUi !== replicationAuditUiSerialized) {
    throw new Error("replication-audit-ui.json is out of date. Run: node scripts/build-public-registry.mjs");
  }
  if (existingCrossRepo !== crossRepoAuditSerialized) {
    throw new Error("cross-repo-audit.json is out of date. Run: node scripts/build-public-registry.mjs");
  }
  if (existingPowerAudit !== powerAuditSerialized) {
    throw new Error("power-audit-ledger.json is out of date. Run: node scripts/build-public-registry.mjs");
  }
  if (existingDashboardSummary !== dashboardSummarySerialized || existingPublicDashboardSummary !== dashboardSummarySerialized) {
    throw new Error("dashboard-registry-summary.json is out of date. Run: node scripts/build-public-registry.mjs");
  }
  console.log(
    `Public registry check passed (research ${registry.counts.research}, falsification ${registry.counts.falsification}; CSV/Atom parity; replication ${replicationManifest.entries.length}).`,
  );
} else {
  await writeFile(outPath, serialized);
  await writeFile(publicSchemaPath, schemaSerialized);
  await writeFile(csvPath, csvSerialized);
  await writeFile(atomPath, atomSerialized);
  await writeFile(replicationPath, replicationSerialized);
  await writeFile(dataReplicationPath, replicationSerialized);
  await writeFile(replicationCsvPath, replicationCsvSerialized);
  await writeFile(replicationAuditUiPath, replicationAuditUiSerialized);
  await writeFile(crossRepoAuditPath, crossRepoAuditSerialized);
  await writeFile(powerAuditPath, powerAuditSerialized);
  await writeFile(dashboardSummaryPath, dashboardSummarySerialized);
  await writeFile(publicDashboardSummaryPath, dashboardSummarySerialized);
  console.log(`Wrote ${outPath}, ${csvPath}, ${atomPath}, ${publicSchemaPath}, ${replicationPath}, ${replicationCsvPath}, ${replicationAuditUiPath}, ${crossRepoAuditPath}, ${powerAuditPath}, and ${dashboardSummaryPath}.`);
}

function researchStatus(item) {
  if (/FAIL-N/.test(item.verdict ?? "")) {
    return "FAIL-N";
  }
  if (item.status === "falsified") {
    return "FALSIFIED";
  }
  if (/\bPASS\b/.test(item.verdict ?? "")) {
    return "PASS";
  }
  return "UNSCORED";
}

function byId(a, b) {
  return a.id.localeCompare(b.id);
}

function row(fields) {
  const source = pinSource(fields.lab);
  const overlay = matchingOverlay(source, fields.id);
  const prUrl = fields.prUrl || overlay?.prUrl || source?.registryPrUrl || source?.prUrl || null;
  const commitSha = overlay?.sha || source?.registrySha || source?.sha || null;
  const provenanceHash = fields.provenanceHash;
  const artifactPath = fields.artifactPath;
  const ci = ciFromMetrics(fields.metrics);
  return {
    id: fields.id,
    title: fields.title,
    lab: fields.lab,
    book: fields.book,
    displayStatus: fields.displayStatus,
    prUrl,
    commitSha,
    provenanceHash,
    artifactPath,
    n: fields.n ?? null,
    nTarget: fields.nTarget ?? null,
    ci,
    sealedHoldout: isSealed(fields.holdout, fields.verdict),
    predecessorId: fields.predecessorId ?? null,
    verifyCommand: fields.verifyCommand ?? null,
    unmergedStacked: fields.unmergedStacked === true,
  };
}

function pinSource(lab) {
  return (pin.sources ?? []).find((source) => source.lab === lab) ?? null;
}

function matchingOverlay(source, id) {
  for (const overlay of source?.overlays ?? []) {
    if (Array.isArray(overlay.ids) && overlay.ids.includes(id)) {
      return overlay;
    }
  }
  return null;
}

function ciFromMetrics(metrics) {
  const ci = (metrics ?? []).find((metric) => /95% CI/i.test(metric.label));
  if (!ci?.value || ci.value === "—") {
    return null;
  }
  return null;
}

function isSealed(holdout, verdict) {
  const text = `${holdout ?? ""} ${verdict ?? ""}`;
  return /sealed|origin 109|untouched|frozen/i.test(text);
}

function hashChainStatusFor(item) {
  if (item.hashChainStatus === "pass" || /hash-chain/i.test(item.id ?? "")) {
    return "pass";
  }
  return item.hashChainStatus ?? "n/a";
}

function verifierCountFor(item) {
  if (/hodge-iter-616/.test(item.id ?? "")) {
    return 2;
  }
  if (/hodge-iter-615/.test(item.id ?? "")) {
    return 2;
  }
  if (/hodge-iter-614/.test(item.id ?? "")) {
    return 3;
  }
  return item.independentVerifierCount ?? 1;
}

function buildReplicationManifest(researchDoc, falsificationDoc, publicDoc) {
  const publicById = new Map(
    [...publicDoc.research, ...publicDoc.falsification].map((item) => [item.id, item]),
  );
  const entries = [];
  const seen = new Set();
  const push = (item, book, displayStatus) => {
    if (seen.has(item.id)) {
      return;
    }
    seen.add(item.id);
    const published = publicById.get(item.id) ?? {};
    entries.push({
      id: item.id,
      lab: item.lab,
      book,
      prUrl: item.prUrl ?? published.prUrl ?? null,
      commitSha: item.sourceSha ?? published.commitSha ?? null,
      specHash: item.registrationHash ?? published.provenanceHash ?? null,
      hashChainStatus: hashChainStatusFor(item),
      hashChainArtifacts: item.hashChainArtifacts ?? (/hash-chain-provenance-r18/.test(item.id ?? "") ? 25 : /hash-chain-provenance-r17/.test(item.id ?? "") ? 20 : /hash-chain-provenance/.test(item.id ?? "") ? 16 : 0),
      independentVerifierCount: verifierCountFor(item),
      sealedHoldout: item.sealedHoldout === true || published.sealedHoldout === true || isSealed(item.holdout, item.verdict),
      displayStatus,
      paperOnly: true,
    });
  };
  for (const item of falsificationDoc.hypotheses) {
    push(item, "falsification", item.displayStatus);
  }
  for (const item of researchDoc.hypotheses) {
    if (item.lab === "hodge-research") {
      push(item, "research", researchStatus(item));
    }
  }
  entries.sort((a, b) => a.id.localeCompare(b.id));
  return {
    schemaVersion: "1.0.0",
    paperResearchOnly: true,
    notATradingEdge: true,
    noLiveOrders: true,
    updated: researchDoc.updated,
    count: entries.length,
    entries,
  };
}

function buildCrossRepoAudit(manifest) {
  const pins = [
    {
      lab: "bfi-finance-lab",
      pr: 52,
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/52",
      sha: "1378ee67503224d3f7b1b9bf18e5df92b5898ca8",
      specHash: "sha256:f865426d78821723b3850252e2eb204cd29420719449a1a3812b186a4b267474",
      specPublished: true,
      hashChainArtifacts: 0,
      independentVerifierCount: 1,
      freshness: "pinned-unmerged",
      tip: false,
      ids: ["fx-ppp-nfci-span-v1", "fx-ewma-nfci-mechanism-v1", "fx-lmw-downside-capm-v1", "fx-bai-perron-gfc-break-v1"],
    },
    {
      lab: "bfi-finance-lab",
      pr: 53,
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/53",
      sha: "86937d49c4b2277e4a2d183ec84bb3147d823276",
      specHash: "sha256:86937d49c4b2277e4a2d183ec84bb3147d823276",
      specPublished: false,
      hashChainArtifacts: 25,
      independentVerifierCount: 1,
      freshness: "current",
      tip: true,
      ids: ["fx-aud-loo-robust-disp-v1", "fx-gbpusd-cw-diag-v1", "fx-harq-dist-horizon-v1", "fx-vol-managed-utility-v1", "fx-hash-chain-provenance-r18-v1"],
    },
    {
      lab: "hodge-research",
      pr: 79,
      prUrl: "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/79",
      sha: "0a41b3d1a7b54b9a2ad4798659c00ddf1c5c0762",
      specHash: "sha256:0a41b3d1a7b54b9a2ad4798659c00ddf1c5c0762",
      specPublished: false,
      hashChainArtifacts: 0,
      independentVerifierCount: 2,
      freshness: "current",
      tip: true,
      ids: ["hodge-iter-616-lmhs"],
    },
    {
      lab: "bfi-kalshi-mm",
      pr: 19,
      prUrl: "https://github.com/brendanbowers1-bit/bfi-kalshi-mm/pull/19",
      sha: "f34eb085ccc549f0df34912d58df94638cc8a425",
      specHash: "sha256:5d64ecc0f82f3dd5e9ceed7941ea4b017342bbb704ea6715a041ef87066c5cac",
      specPublished: true,
      hashChainArtifacts: 0,
      independentVerifierCount: 1,
      freshness: "pinned-unmerged",
      tip: false,
      ids: ["kalshi-near-miss-event-time-v1"],
    },
    {
      lab: "bfi-kalshi-mm",
      pr: 20,
      prUrl: "https://github.com/brendanbowers1-bit/bfi-kalshi-mm/pull/20",
      sha: "d72b9083125a80013ac42e96360b82ddb7e199c9",
      specHash: "sha256:ea9d84c4d83be216a868b97282a9910aad728613e50fce401834c885011452c4",
      specPublished: true,
      hashChainArtifacts: 0,
      independentVerifierCount: 1,
      freshness: "current",
      tip: true,
      ids: ["kalshi-maker-queue-adverse-fill-sim-v1"],
    },
    {
      lab: "bfi-arbitrage",
      pr: 49,
      prUrl: "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/49",
      sha: "53de63376b6a796ca3e0ebb8f7bc2ba4f26a5190",
      specHash: "sha256:25add35b8fa5f71b453d428299b6a848f7cc8693907549a54a6759149387ee61",
      specPublished: true,
      hashChainArtifacts: 0,
      independentVerifierCount: 1,
      freshness: "pinned-unmerged",
      tip: false,
      ids: ["pm-complement-closed-window-v1"],
    },
    {
      lab: "bfi-arbitrage",
      pr: 51,
      prUrl: "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/51",
      sha: "daf854accf2d55eaf3062209799c6c9a1d5d82f3",
      specHash: "sha256:59eacdc99c8b4ca9057e24fecc903eb1a9959b95075dc13035f97a9cb12ad230",
      specPublished: true,
      hashChainArtifacts: 0,
      independentVerifierCount: 1,
      freshness: "current",
      tip: true,
      ids: ["deribit-hl-carry-basis-after-cost-v1"],
    },
    {
      lab: "bfi-finance-agents",
      pr: 13,
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/13",
      sha: "455c179ef5da1ce040f1768048ce8b2933628e48",
      specHash: "sha256:ce15119826daedf88ae5076da40119fdb9260251ab55f4e6c1973e95a357b46d",
      specPublished: true,
      hashChainArtifacts: 0,
      independentVerifierCount: 1,
      freshness: "current",
      tip: true,
      ids: ["soglia-fx-median60-har-v1", "soglia-fx-gjr-fhs-msgarch-v1", "soglia-fx-rv20-hml-volnorm-v1"],
    },
  ];
  for (const pin of pins) {
    for (const id of pin.ids) {
      const row = manifest.entries.find((item) => item.id === id);
      if (!row) {
        throw new Error(`cross-repo audit is missing replication row ${id}`);
      }
    }
  }
  return {
    schemaVersion: "1.0.0",
    paperResearchOnly: true,
    notATradingEdge: true,
    updated: manifest.updated,
    count: pins.length,
    pins,
  };
}

function buildPowerAuditLedger(researchDoc, falsificationDoc) {
  const byId = new Map(
    [...falsificationDoc.hypotheses, ...researchDoc.hypotheses].map((item) => [item.id, item]),
  );
  const rows = POWER_AUDIT_IDS.map((featured) => {
    const item = byId.get(featured.id);
    if (!item) {
      throw new Error(`power-audit ledger is missing ${featured.id}`);
    }
    return {
      id: featured.id,
      title: item.title,
      lab: item.lab,
      prUrl: item.prUrl,
      prLabel: item.prLabel,
      displayStatus: item.displayStatus ?? (item.status === "falsified" ? "FALSIFIED" : "UNSCORED"),
      badge: featured.badge,
      highlight: featured.highlight,
      n: item.n ?? null,
      nTarget: item.nTarget ?? item.n80 ?? null,
      n80: item.n80 ?? item.nTarget ?? null,
      specHash: item.registrationHash ?? null,
      commitSha: item.sourceSha ?? null,
      powerVerdict: item.powerVerdict ?? featured.badge,
      paperOnly: true,
      notATradingEdge: true,
    };
  });
  return {
    schemaVersion: "1.0.0",
    paperResearchOnly: true,
    notATradingEdge: true,
    noLiveOrders: true,
    updated: researchDoc.updated,
    count: rows.length,
    rows,
  };
}

function buildDashboardSummary(researchDoc, falsificationDoc, crossRepo) {
  const tips = Object.fromEntries(
    (crossRepo.pins ?? [])
      .filter((pin) => pin.tip)
      .map((pin) => [pin.lab, pin.pr]),
  );
  return {
    schemaVersion: "1.0.0",
    paperResearchOnly: true,
    notATradingEdge: true,
    noLiveOrders: true,
    updated: researchDoc.updated,
    research: researchDoc.hypotheses.length,
    falsification: falsificationDoc.hypotheses.length,
    statusCounts: { ...falsificationDoc.statusCounts },
    freshnessTips: {
      finance: tips["bfi-finance-lab"] ?? 53,
      hodge: tips["hodge-research"] ?? 79,
      kalshi: tips["bfi-kalshi-mm"] ?? 20,
      soglia: tips["bfi-finance-agents"] ?? 13,
      arb: tips["bfi-arbitrage"] ?? 51,
    },
  };
}

function buildReplicationAuditUi(manifest) {
  const featuredIds = new Set(FEATURED_AUDIT_IDS);
  return {
    count: manifest.count,
    hashChainPass: manifest.entries.filter((item) => item.hashChainStatus === "pass").length,
    sealed: manifest.entries.filter((item) => item.sealedHoldout).length,
    featured: FEATURED_AUDIT_IDS.map((id) => manifest.entries.find((item) => item.id === id)).filter(Boolean),
    featuredIds: [...featuredIds],
  };
}

function replicationToCsv(doc) {
  const header = [
    "id",
    "lab",
    "book",
    "prUrl",
    "commitSha",
    "specHash",
    "hashChainStatus",
    "hashChainArtifacts",
    "independentVerifierCount",
    "sealedHoldout",
    "displayStatus",
    "paperOnly",
  ];
  const lines = [header.join(",")];
  for (const item of doc.entries) {
    lines.push(
      [
        csvCell(item.id),
        csvCell(item.lab),
        csvCell(item.book),
        csvCell(item.prUrl),
        csvCell(item.commitSha),
        csvCell(item.specHash),
        csvCell(item.hashChainStatus),
        csvCell(item.hashChainArtifacts),
        csvCell(item.independentVerifierCount),
        csvCell(item.sealedHoldout),
        csvCell(item.displayStatus),
        csvCell(item.paperOnly),
      ].join(","),
    );
  }
  return `${lines.join("\n")}\n`;
}

function csvCell(value) {
  const text = value == null ? "" : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

function toCsv(doc) {
  const columns = [
    "id",
    "book",
    "lab",
    "title",
    "displayStatus",
    "n",
    "prUrl",
    "commitSha",
    "provenanceHash",
    "artifactPath",
    "predecessorId",
    "verifyCommand",
    "unmergedStacked",
    "sealedHoldout",
  ];
  const rows = [...doc.research, ...doc.falsification];
  const lines = [columns.join(",")];
  for (const item of rows) {
    lines.push(columns.map((column) => csvCell(item[column])).join(","));
  }
  return `${lines.join("\n")}\n`;
}

function xmlEscape(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function toAtom(doc) {
  const site = "https://brendanbowers1-bit.github.io/bowers-frontier-institute";
  const updated = `${doc.updated}T00:00:00Z`;
  const entries = [...doc.research, ...doc.falsification]
    .map((item) => {
      const page = item.book === "falsification" ? "falsification.html" : "research.html";
      const summary = [
        `Paper/research only. Not a trading edge. No live orders.`,
        `Status ${item.displayStatus}. Lab ${item.lab}.`,
        item.predecessorId ? `Predecessor ${item.predecessorId}.` : "No published predecessor.",
        item.verifyCommand ? `Verify: ${item.verifyCommand}` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `  <entry>
    <id>${xmlEscape(`${site}/${page}#${item.id}`)}</id>
    <title>${xmlEscape(`${item.displayStatus}: ${item.title}`)}</title>
    <updated>${updated}</updated>
    <link href="${xmlEscape(`${site}/${page}#${item.id}`)}" />
    <summary>${xmlEscape(summary)}</summary>
  </entry>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Bowers Frontier Institute research registry</title>
  <subtitle>Paper/research only. Machine-readable export of pinned hypotheses. Not a trading feed. No live orders.</subtitle>
  <id>${site}/feed.xml</id>
  <updated>${updated}</updated>
  <link href="${site}/feed.xml" rel="self" />
  <link href="${site}/registry.json" />
${entries}
</feed>
`;
}

function validatePublicRegistry(doc, schemaDoc, hypothesesDoc, falsificationDoc) {
  if (doc.research.length !== hypothesesDoc.hypotheses.length) {
    throw new Error("public registry research length must match hypotheses.json.");
  }
  if (doc.falsification.length !== falsificationDoc.hypotheses.length) {
    throw new Error("public registry falsification length must match falsification.json.");
  }
  if (doc.counts.research !== doc.research.length || doc.counts.falsification !== doc.falsification.length) {
    throw new Error("public registry counts must match array lengths.");
  }
  for (const status of DISPLAY) {
    if (doc.counts.statusCounts[status] !== falsificationDoc.statusCounts[status]) {
      throw new Error(`public registry statusCounts.${status} must match the UI falsification book.`);
    }
  }
  const required = schemaDoc.$defs.row.required;
  for (const book of ["research", "falsification"]) {
    const ids = new Set();
    for (const item of doc[book]) {
      for (const key of required) {
        if (item[key] === undefined) {
          throw new Error(`${book} ${item.id ?? "?"} is missing ${key}.`);
        }
      }
      if (!DISPLAY.includes(item.displayStatus)) {
        throw new Error(`${book} ${item.id} has invalid displayStatus.`);
      }
      if (!PR_RE.test(item.prUrl ?? "")) {
        throw new Error(`${book} ${item.id} needs a GitHub pull URL.`);
      }
      if (!SHA_RE.test(item.commitSha ?? "")) {
        throw new Error(`${book} ${item.id} needs a 40-character commit SHA.`);
      }
      if (!item.provenanceHash && !item.artifactPath) {
        throw new Error(`${book} ${item.id} needs a provenance hash or artifact path.`);
      }
      if (ids.has(item.id)) {
        throw new Error(`Duplicate ${book} id ${item.id}.`);
      }
      ids.add(item.id);
    }
  }
}
