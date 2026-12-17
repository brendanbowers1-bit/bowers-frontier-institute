import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const vendorRoot = join(root, "vendor/labs");
const outPath = join(root, "data/research/hypotheses.json");
const check = process.argv.includes("--check");

const pin = JSON.parse(await readFile(join(vendorRoot, "PIN.json"), "utf8"));
const schema = JSON.parse(await readFile(join(root, "schemas/research-hypotheses.schema.json"), "utf8"));
assertPin(pin);

const makerSpec = await readJson("bfi-arbitrage/pm_maker/frozen_spec.json");
const makerSnap = await readJson("bfi-arbitrage/pm_maker/snapshot.summary.json");
const calibSpec = await readJson("bfi-arbitrage/pm_calib/frozen_spec.json");
const calibSnap = await readJson("bfi-arbitrage/pm_calib/snapshot.summary.json");
const leadSpec = await readJson("bfi-arbitrage/pm_leadlag/frozen_spec.json");
const leadSnap = await readJson("bfi-arbitrage/pm_leadlag/snapshot.summary.json");
const fxRv = await readJson("bfi-finance-lab/fx_realized_vol_wf.json");
const fxRev = await readJson("bfi-finance-lab/fx_reversal_calendar_wf.json");
const ecb = await readJson("bowers-frontier-institute/ecb_usd_major_walk_forward.json");
const financeRegistry = await readJson("bfi-finance-lab/research/falsification/registry.json");
const arbRegistry = await readJson("bfi-arbitrage/research/falsification/registry.v1.json");
const hodge = await readJson("hodge-research/picard-bound.json");
const kalshiN556 = await readJson("bfi-kalshi-mm/maker-spread-n556.json");
const heavyTail = financeRegistry.hypotheses.find((item) => item.id === "fx-heavy-tail-var-99-v1");
const harX = financeRegistry.hypotheses.find((item) => item.id === "fx-har-x-usd-spillover-v1");
const regimeVar = financeRegistry.hypotheses.find((item) => item.id === "fx-regime-conditional-var-99-v1");
const snbGarch = financeRegistry.hypotheses.find((item) => item.id === "fx-eurchf-snb-dummy-garch-var-99-v1");
const harRs = financeRegistry.hypotheses.find((item) => item.id === "fx-har-rs-semivariance-v1");
const fundingCarry = arbRegistry.hypotheses.find((item) => item.id === "hl-funding-carry-after-fee-v1");
const shockReversal = arbRegistry.hypotheses.find((item) => item.id === "kalshi-shock-reversal-volume-v1");
const momentumCategory = arbRegistry.hypotheses.find((item) => item.id === "kalshi-momentum-category-v1");
const overreaction = arbRegistry.hypotheses.find((item) => item.id === "pm-btc15m-overreaction-volregime-v1");
if (!heavyTail || heavyTail.result?.verdict !== "FALSIFIED") {
  throw new Error("Finance Round 5 heavy-tail VaR must be pinned as FALSIFIED.");
}
if (!harX || harX.result?.verdict !== "PASS") {
  throw new Error("Finance Round 5 HAR-X must be pinned as a statistical PASS.");
}
if (!regimeVar || regimeVar.result?.verdict !== "PASS" || regimeVar.result.student_t_ewma_99_high_vol_adequate_pairs !== 4) {
  throw new Error("Finance Round 6 regime VaR must be pinned PASS on 4/6 pairs.");
}
if (!snbGarch || snbGarch.result?.verdict !== "FALSIFIED") {
  throw new Error("Finance Round 6 EURCHF SNB GARCH must be pinned FALSIFIED.");
}
if (!harRs || harRs.result?.verdict !== "PASS" || harRs.result.har_rs_qlike <= harRs.result.har_rv_qlike) {
  throw new Error("Finance Round 6 HAR-RS must PASS MCS-inclusion without beating HAR-RV QLIKE.");
}
if (!fundingCarry || fundingCarry.n !== 16 || fundingCarry.n_target !== 200) {
  throw new Error("Crypto-lab funding-carry must be pinned FAIL-N at n=16 / n_target=200.");
}
if (!shockReversal || shockReversal.n !== 169 || shockReversal.verdict !== "FAIL-N") {
  throw new Error("Arb #26 shock-reversal must be pinned FAIL-N at n=169.");
}
if (!momentumCategory || momentumCategory.n !== 6 || momentumCategory.verdict !== "FAIL-N") {
  throw new Error("Arb #26 momentum-category must be pinned FAIL-N at n=6.");
}
if (!overreaction || overreaction.n !== 473 || overreaction.verdict !== "FALSIFIED") {
  throw new Error("Arb #26 BTC 15m overreaction must be pinned FALSIFIED at n=473.");
}
if (!Array.isArray(hodge.bound) || hodge.bound[0] !== 10 || hodge.bound[1] !== 13 || hodge.pr !== 35) {
  throw new Error("Hodge Picard bound must be pinned as [10, 13] from PR #35.");
}
if (kalshiN556.n !== 556 || kalshiN556.verdict !== "UNSCORED") {
  throw new Error("Kalshi #7 confirmatory tape must be pinned UNSCORED at n=556.");
}

for (const doc of [makerSpec, makerSnap, calibSpec, calibSnap, leadSpec, leadSnap]) {
  assertPaper(doc);
}
for (const doc of [fxRv, fxRev]) {
  if (doc.quality_gate?.trading_signal_allowed !== false || doc.metadata?.mode !== "research_only") {
    throw new Error("Finance registry file is not marked research-only.");
  }
}
if (makerSnap.n_holdout !== 327) {
  throw new Error(`Maker snapshot n_holdout must be 327, got ${makerSnap.n_holdout}.`);
}
if (Math.round(makerSnap.holdout.holdout_mean_net_bps) !== -111) {
  throw new Error("Maker snapshot mean EV must round to −111 bps.");
}
if (fxRv.quality_gate?.robust_finding_supported !== false || fxRv.run_summary?.robust_finding_supported !== false) {
  throw new Error("FX realized-vol registry must remain a non-robust finding.");
}

const registry = {
  schemaVersion: "1.0.0",
  paperResearchOnly: true,
  noTradeExecution: true,
  noLiveOrders: true,
  noRealFunds: true,
  noExchangeApiKeys: true,
  noTradingSignals: true,
  noLiveFetchAtRuntime: true,
  updated: "2026-12-17",
  pin,
  disclaimer:
    "Pre-registered lab hypotheses and holdout verdicts from pinned vendored registry files. Falsified results stay published. Nothing here is a live order, a trading signal, or advice.",
  hypotheses: [
    hypothesis({
      id: "hodge-picard-bound",
      title: hodge.title,
      lab: "hodge-research",
      prUrl: hodge.prUrl,
      prLabel: hodge.prLabel,
      status: "open",
      hypothesis: hodge.hypothesis,
      holdout: hodge.holdout,
      n: hodge.n,
      registrationHash: `sha256:${hodge.sha}`,
      metrics: [
        { label: "Picard bound", value: "[10, 13]", detail: hodge.statement },
        {
          label: "Good primes",
          value: hodge.primes.join(", "),
          detail: "geometric Picard number 14 at 7, 11, 17; extra traces 19–41",
        },
        { label: "Integer", value: "unidentified", detail: "Van Luijk excludes 14" },
      ],
      verdict: hodge.verdict,
    }),
    hypothesis({
      id: "fx-regime-conditional-var",
      title: regimeVar.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/13",
      prLabel: "bfi-finance-lab#13",
      status: "open",
      hypothesis: regimeVar.hypothesis,
      holdout: "High-vol days on origins 1–108; origin 109 frozen. Source: ECB statistics.",
      n: regimeVar.result.n,
      registrationHash: `sha256:${regimeVar.spec_hash}`,
      metrics: [
        {
          label: "Student-t EWMA 99% high-vol",
          value: `${regimeVar.result.student_t_ewma_99_high_vol_adequate_pairs}/6 pairs`,
          detail: "pre-registered ≥4/6 gate",
        },
        { label: "Pooled n", value: "5,953", detail: "EURGBP and EURAUD fail Kupiec" },
        { label: "Origin 109", value: "untouched", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of regime VaR on 4/6 pairs. EURGBP and EURAUD fail. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-eurchf-snb-garch",
      title: snbGarch.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/13",
      prLabel: "bfi-finance-lab#13",
      status: "falsified",
      hypothesis: snbGarch.hypothesis,
      holdout: "EURCHF origins 1–108; origin 109 frozen. Source: ECB statistics.",
      n: snbGarch.result.n,
      registrationHash: `sha256:${snbGarch.spec_hash}`,
      metrics: [
        { label: "Exceptions", value: String(snbGarch.result.exceptions), detail: "68 expected at 99%" },
        { label: "Kupiec / CC", value: "p=0 / p=0", detail: "Z2 p=0.000918" },
        { label: "Dummy scale", value: "δ=0", detail: "collapsed to plain GARCH Student-t" },
      ],
      verdict:
        "FALSIFIED. EURCHF SNB-dummy GARCH over-rejects (122 exceptions). Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-rs",
      title: harRs.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/13",
      prLabel: "bfi-finance-lab#13",
      status: "open",
      hypothesis: harRs.hypothesis,
      holdout: "Six ECB euro pairs, pooled n=40,824; origin 109 frozen. Source: ECB statistics.",
      n: harRs.result.n,
      registrationHash: `sha256:${harRs.spec_hash}`,
      metrics: [
        { label: "HAR-RS MCS inclusion", value: "4/6 pairs", detail: "pre-registered MCS-inclusion gate" },
        { label: "HAR-RS QLIKE", value: String(harRs.result.har_rs_qlike), detail: "worse than HAR-RV" },
        { label: "HAR-RV QLIKE", value: String(harRs.result.har_rv_qlike), detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of MCS-inclusion only. HAR-RS did not beat HAR-RV (QLIKE 71.26 vs −9.51). Evidence advancement denied. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-maker-spread-n556",
      title: kalshiN556.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiN556.pr_url,
      prLabel: "bfi-kalshi-mm#7",
      status: "open",
      hypothesis: kalshiN556.hypothesis,
      holdout: "Primary n_holdout=328 plus next-open 228; second holdout Nov 10–24 UTC sealed",
      n: kalshiN556.n,
      registrationHash: `sha256:${kalshiN556.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−$1.44 / $100", detail: "confirmatory tape" },
        { label: "n / n_target", value: "556 / 400", detail: "n_holdout 328; next-open 228" },
        { label: "95% CI after fees", value: "[−$2.04, −$0.94]", detail: "per $100 notional" },
      ],
      verdict:
        "UNSCORED. n=556 confirmatory tape. After-fee 95% CI [−$2.04, −$0.94] per $100. Second holdout sealed. Not a confirmatory claim. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-shock-reversal",
      title: shockReversal.name,
      lab: "bfi-arbitrage",
      prUrl: shockReversal.pr_url,
      prLabel: "bfi-arbitrage#26",
      status: "falsified",
      hypothesis: shockReversal.name,
      holdout: "2026-11-24 → 2026-12-10 UTC; second holdout sealed",
      n: shockReversal.n,
      registrationHash: `sha256:${shockReversal.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: signedUsd(shockReversal.effect), detail: "per 100 contracts" },
        { label: "n / n_target", value: "169 / 200", detail: "FAIL-N; below frozen n_target" },
        { label: "95% CI", value: formatUsdCi(shockReversal.ci), detail: "crosses zero" },
      ],
      verdict:
        "FAIL-N. n=169 missed the frozen n_target=200. Mean +$3.06 / 100. CI [−$3.28, +$10.29]. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-momentum-category",
      title: momentumCategory.name,
      lab: "bfi-arbitrage",
      prUrl: momentumCategory.pr_url,
      prLabel: "bfi-arbitrage#26",
      status: "falsified",
      hypothesis: momentumCategory.name,
      holdout: "2026-11-24 → 2026-12-10 UTC; second holdout sealed",
      n: momentumCategory.n,
      registrationHash: `sha256:${momentumCategory.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: signedUsd(momentumCategory.effect), detail: "per 100 contracts" },
        { label: "n / n_target", value: "6 / 200", detail: "FAIL-N; below frozen n_target" },
        { label: "95% CI", value: formatUsdCi(momentumCategory.ci), detail: "n too small to score" },
      ],
      verdict:
        "FAIL-N. n=6 missed the frozen n_target=200. Mean +$14.68 / 100. Not a trading edge.",
    }),
    hypothesis({
      id: "pm-btc15m-overreaction",
      title: overreaction.name,
      lab: "bfi-arbitrage",
      prUrl: overreaction.pr_url,
      prLabel: "bfi-arbitrage#26",
      status: "falsified",
      hypothesis: overreaction.name,
      holdout: "Primary 2026-11-24 → 2026-12-10 UTC; second holdout unsealed",
      n: overreaction.n,
      registrationHash: `sha256:${overreaction.freeze_hash}`,
      metrics: [
        { label: "Primary after-fee EV", value: signedUsd(overreaction.effect), detail: `n=${overreaction.n}` },
        { label: "Primary 95% CI", value: formatUsdCi(overreaction.ci), detail: "entirely positive" },
        {
          label: "Second holdout",
          value: signedUsd(overreaction.effect_second),
          detail: `n=${overreaction.n_second}; CI ${formatUsdCi(overreaction.ci_second)}`,
        },
      ],
      verdict:
        "FALSIFIED. Primary CI was entirely positive; second holdout mean −$5.87 / 100, CI [−$11.55, −$0.16]. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-heavy-tail-var",
      title: heavyTail.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/12",
      prLabel: "bfi-finance-lab#12",
      status: "falsified",
      hypothesis: heavyTail.hypothesis,
      holdout: "Pooled outer-fold n=40,824; origin 109 of each pair remained closed. Source: ECB statistics.",
      n: heavyTail.result.n,
      registrationHash: `sha256:${heavyTail.spec_hash}`,
      metrics: [
        {
          label: "Student-t EWMA 99%",
          value: `${heavyTail.result.student_t_ewma_99_adequate_pairs}/6 pairs`,
          detail: "adequate pairs; gate was ≥4/6",
        },
        {
          label: "FHS EWMA 99%",
          value: `${heavyTail.result.fhs_ewma_99_adequate_pairs}/6 pairs`,
          detail: "filtered historical simulation",
        },
        {
          label: "Gaussian EWMA 99%",
          value: `${heavyTail.result.gaussian_ewma_99_adequate_pairs}/6 pairs`,
          detail: "Round 5 falsification",
        },
      ],
      verdict:
        "FALSIFIED. Student-t 3/6, FHS 1/6, Gaussian 0/6. Neither candidate reaches ≥4/6. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-x-usd-spillover",
      title: harX.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/12",
      prLabel: "bfi-finance-lab#12",
      status: "open",
      hypothesis: harX.hypothesis,
      holdout: "Five non-USD ECB euro pairs, pooled n=34,020; origin 109 frozen. EURUSD is the spillover leg. Source: ECB statistics.",
      n: harX.result.n,
      registrationHash: `sha256:${harX.spec_hash}`,
      metrics: [
        { label: "HAR-X MCS inclusion", value: "4/5 pairs", detail: "pre-registered MCS-inclusion gate" },
        { label: "HAR-X QLIKE", value: String(harX.result.har_x_qlike), detail: "worse than own HAR" },
        { label: "Own HAR QLIKE", value: String(harX.result.har_rv_qlike), detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of MCS-inclusion only. HAR-X pooled QLIKE is worse than own HAR. Evidence advancement denied. Not a trading edge.",
    }),
    hypothesis({
      id: "hl-funding-carry",
      title: fundingCarry.name,
      lab: "bfi-arbitrage",
      prUrl: fundingCarry.pr_url,
      prLabel: "bfi-arbitrage#24",
      status: "falsified",
      hypothesis:
        "A paper delta-neutral Hyperliquid funding-carry that pays published taker+taker plus Binance.US spot-hedge fees has strictly positive mean after-fee EV in bps of notional on the frozen primary holdout.",
      holdout: "2026-09-01 → 2026-11-10 UTC; paper-only public fundingHistory; second holdout sealed",
      n: fundingCarry.n,
      registrationHash: `sha256:${fundingCarry.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−12.50 bps", detail: "bps of notional" },
        { label: "n / n_target", value: "16 / 200", detail: "FAIL-N; below frozen n_target" },
        { label: "95% CI", value: "[−12.76, −12.09] bps", detail: "0/16 episodes positive" },
      ],
      verdict:
        "FAIL-N. n=16 missed the frozen n_target=200. Mean −12.50 bps. Not a rerun of AVAX/LINK. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-maker-spread",
      title: "Kalshi maker spread capture",
      lab: "bfi-arbitrage",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/16",
      prLabel: "bfi-arbitrage#16",
      status: "falsified",
      hypothesis: makerSpec.hypothesis,
      holdout: "15-minute windows ending in [2026-10-01, 2026-11-10) UTC; second holdout sealed",
      n: makerSnap.n_holdout,
      registrationHash: `sha256:${makerSnap.spec_hash}`,
      metrics: [
        {
          label: "Mean after-fee EV",
          value: signedBps(makerSnap.holdout.holdout_mean_net_bps),
          detail: `${signedUsd(makerSnap.holdout.holdout_mean_net_usd)} / 100 contracts`,
        },
        {
          label: "Bootstrap 95% CI",
          value: `[${signedUsd(makerSnap.holdout.holdout_mean_net_usd_ci_low)}, ${signedUsd(makerSnap.holdout.holdout_mean_net_usd_ci_high)}]`,
          detail: "primary CI lo < 0",
        },
        {
          label: "Two-sided locks",
          value: pct(makerSnap.holdout.holdout_two_sided_share),
          detail: `one-sided pickoffs ${pct(makerSnap.holdout.holdout_one_sided_share, 1)}`,
        },
      ],
      verdict:
        "FALSIFIED. n=327 missed the frozen 400 gate. Mean after-fee EV −111 bps. Second holdout was not opened. Do not promote.",
    }),
    hypothesis({
      id: "fx-realized-vol",
      title: "FX realized-vol walk-forward",
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/10",
      prLabel: "bfi-finance-lab#10",
      status: "falsified",
      hypothesis:
        "HAR-RV has lower QLIKE than GARCH(1,1), EWMA λ=0.94, and naive last RV on a leakage-safe ECB daily realized-variance walk-forward, with a robust pair-level Model Confidence Set.",
      holdout: "Pooled outer-fold n=40,824; origin 109 of each pair remained closed",
      n: fxRv.run_summary.pooled_n_obs,
      registrationHash: null,
      metrics: [
        { label: "HAR-RV QLIKE", value: String(fxRv.run_summary.pooled_har_rv_qlike), detail: "primary candidate" },
        { label: "EWMA QLIKE", value: String(fxRv.run_summary.pooled_ewma_qlike), detail: "only model in pair-count MCS" },
        { label: "Naive last RV QLIKE", value: String(fxRv.run_summary.pooled_naive_qlike), detail: "Source: ECB statistics" },
      ],
      verdict:
        "FALSIFIED as a robust finding. Pair-count QLIKE MCS (α=0.10) includes EWMA only. HAR-RV’s pooled lead is a EURCHF composition effect. No robust winner. Not a trading signal.",
    }),
    hypothesis({
      id: "fade-the-favorite",
      title: "Fade-the-favorite calibration",
      lab: "bfi-arbitrage",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/10",
      prLabel: "bfi-arbitrage#10",
      status: "falsified",
      hypothesis: calibSpec.hypothesis,
      holdout: "Settled binaries with close_time in [2026-09-01, 2026-11-24) UTC",
      n: calibSnap.n_holdout,
      registrationHash: `sha256:${calibSnap.spec_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−706 bps", detail: "−$7.06 / 100 contracts" },
        { label: "ECE", value: "0.089", detail: "exceeds 0.03 miscalibration gate" },
        { label: "Bootstrap 95% CI", value: "entirely below zero", detail: "do not promote" },
      ],
      verdict: "FALSIFIED. Miscalibration exists, but fade-the-favorite loses after fees. Do not promote.",
    }),
    hypothesis({
      id: "pm-spot-lead-lag",
      title: "Polymarket → BTC spot lead/lag",
      lab: "bfi-arbitrage",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/13",
      prLabel: "bfi-arbitrage#13",
      status: "falsified",
      hypothesis: leadSpec.hypothesis,
      holdout: "Polymarket BTC 15m windows ending in [2026-10-01, 2026-11-24) UTC",
      n: leadSnap.n_holdout,
      registrationHash: `sha256:${leadSnap.spec_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−20.01 bps", detail: "bootstrap 95% CI [−20.88, −19.16]" },
        { label: "Gross mean", value: "−0.01 bps", detail: "before taker fees" },
        { label: "Walk-forward halves", value: "both lose", detail: "do not revive fade-the-favorite" },
      ],
      verdict: "FALSIFIED. Prediction-market lead/lag does not beat costs on this holdout. Do not promote.",
    }),
    hypothesis({
      id: "fx-reversal-vs-random-walk",
      title: "5-day FX reversal vs random walk",
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/9",
      prLabel: "bfi-finance-lab#9",
      status: "falsified",
      hypothesis:
        "A 5-day reversal of trailing ECB close returns (with a turn-of-month overlay) has lower after-cost MAE than a zero random walk on frozen-holdout FX majors.",
      holdout: "Pooled outer-fold n=40,824; origin 109 of each pair remained closed",
      n: fxRev.run_summary.pooled_n_obs,
      registrationHash: null,
      metrics: [
        {
          label: "5-day reversal cost-adj MAE",
          value: String(fxRev.run_summary.pooled_reversal_5d_cost_adjusted_mae),
          detail: "1 bp charge",
        },
        {
          label: "Random walk MAE",
          value: String(fxRev.run_summary.pooled_random_walk_mae),
          detail: "lower is better",
        },
        {
          label: "Turn-of-month cost-adj MAE",
          value: String(fxRev.run_summary.pooled_turn_of_month_cost_adjusted_mae),
          detail: "still worse than random walk",
        },
      ],
      verdict:
        "FALSIFIED. After a 1 bp charge, every candidate is worse than random walk on every pair. Not a trading signal.",
    }),
    hypothesis({
      id: "ecb-usd-major-walk-forward",
      title: "ECB USD-major next-day return walk-forward",
      lab: "bowers-frontier-institute",
      prUrl: "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/6",
      prLabel: "bowers-frontier-institute#6",
      status: "falsified",
      hypothesis:
        "A leakage-safe expanding-window RandomForest on ECB-derived USD majors forecasts next-day returns with usable directional skill.",
      holdout: "Frozen last 2 years 2024-11-04 to 2026-11-03; OOS 2002-02-01 to 2024-11-01",
      n: ecb.run_summary.pooled_n_obs,
      registrationHash: null,
      metrics: [
        { label: "Walk-forward OOS direction", value: "50.2%", detail: "MAE 0.00477, R² −0.05, 40,796 rows" },
        { label: "Frozen holdout direction", value: "48.8%", detail: "MAE 0.00368, R² −0.05, 3,570 rows" },
        { label: "Pairs / window", value: "7 pairs, 1999–2026", detail: "Source: ECB statistics" },
      ],
      verdict:
        "FALSIFIED as a directional edge. Near-50% direction and negative R² mean this baseline has no usable daily skill. Paper/research only; not P&L.",
    }),
  ],
};

validateRegistry(registry, schema);

const serialized = `${JSON.stringify(registry, null, 2)}\n`;
if (check) {
  const existing = await readFile(outPath, "utf8");
  if (existing !== serialized) {
    throw new Error("data/research/hypotheses.json is out of date. Run: node scripts/build-research-registry.mjs");
  }
  console.log(`Research registry check passed (${registry.hypotheses.length} hypotheses).`);
} else {
  await writeFile(outPath, serialized);
  console.log(`Wrote ${outPath} (${registry.hypotheses.length} hypotheses).`);
}

async function readJson(relativePath) {
  return JSON.parse(await readFile(join(vendorRoot, relativePath), "utf8"));
}

function hypothesis(fields) {
  return fields;
}

function assertPin(doc) {
  if (!doc.noLiveFetchAtRuntime || !doc.paperResearchOnly) {
    throw new Error("PIN.json must forbid live fetch and stay paper-only.");
  }
  const labs = new Set((doc.sources ?? []).map((source) => source.lab));
  if (
    !labs.has("bfi-arbitrage") ||
    !labs.has("bfi-finance-lab") ||
    !labs.has("hodge-research") ||
    !labs.has("bfi-kalshi-mm")
  ) {
    throw new Error("PIN.json must name pinned arb, finance, Hodge, and Kalshi lab SHAs.");
  }
}

function assertPaper(doc) {
  if (doc.paper_only !== true || doc.live_orders !== false) {
    throw new Error("Arb registry file must be paper-only with live_orders false.");
  }
}

function signedUsd(n) {
  const sign = n < 0 ? "−" : "";
  return `${sign}$${Math.abs(n).toFixed(2)}`;
}

function formatUsdCi(ci) {
  if (!Array.isArray(ci) || ci.length !== 2 || ci[0] == null || ci[1] == null) {
    return "—";
  }
  return `[${signedUsd(ci[0])}, ${signedUsd(ci[1])}]`;
}

function signedBps(n) {
  const rounded = Math.round(n);
  const sign = rounded < 0 ? "−" : "";
  return `${sign}${Math.abs(rounded)} bps`;
}

function pct(n, digits = 2) {
  return `${(n * 100).toFixed(digits)}%`;
}

function validateRegistry(doc, schemaDoc) {
  for (const key of schemaDoc.required) {
    if (!(key in doc)) {
      throw new Error(`Registry is missing required schema field ${key}.`);
    }
  }
  for (const [key, spec] of Object.entries(schemaDoc.properties)) {
    if (spec.const !== undefined && doc[key] !== spec.const) {
      throw new Error(`Registry ${key} must equal ${spec.const}.`);
    }
  }
  const required = schemaDoc.properties.hypotheses.items.required;
  if (!doc.paperResearchOnly || !doc.noLiveFetchAtRuntime) {
    throw new Error("Canonical registry must be paper-only with no live fetch.");
  }
  if (!Array.isArray(doc.hypotheses) || doc.hypotheses.length < 17) {
    throw new Error("Canonical registry must include Hodge #35, finance Round 6, Arb #26, and Kalshi #7.");
  }
  const ids = new Set();
  for (const item of doc.hypotheses) {
    for (const key of required) {
      if (item[key] == null || item[key] === "") {
        throw new Error(`Hypothesis ${item.id ?? "?"} is missing ${key}.`);
      }
    }
    if (!["falsified", "open"].includes(item.status)) {
      throw new Error(`Hypothesis ${item.id} has invalid status.`);
    }
    if (!Number.isFinite(item.n) || item.n <= 0) {
      throw new Error(`Hypothesis ${item.id} has invalid n.`);
    }
    if (!Array.isArray(item.metrics) || item.metrics.length < 1) {
      throw new Error(`Hypothesis ${item.id} has no metrics.`);
    }
    if (ids.has(item.id)) {
      throw new Error(`Duplicate hypothesis id ${item.id}.`);
    }
    ids.add(item.id);
  }
  if (!ids.has("kalshi-maker-spread") || !ids.has("fx-realized-vol")) {
    throw new Error("Canonical registry is missing the latest maker-spread or FX RV holdout.");
  }
  if (!ids.has("hodge-picard-bound") || !ids.has("fx-heavy-tail-var") || !ids.has("hl-funding-carry")) {
    throw new Error("Canonical registry is missing Hodge Picard, Round 5 heavy-tail, or funding-carry.");
  }
  if (
    !ids.has("fx-regime-conditional-var") ||
    !ids.has("fx-eurchf-snb-garch") ||
    !ids.has("fx-har-rs") ||
    !ids.has("kalshi-maker-spread-n556")
  ) {
    throw new Error("Canonical registry is missing Round 6 regime VaR, SNB GARCH, HAR-RS, or Kalshi n=556.");
  }
}
