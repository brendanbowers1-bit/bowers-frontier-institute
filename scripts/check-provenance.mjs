import { createHash } from "node:crypto";
import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join } from "node:path";

const DISPLAY = ["PASS", "FALSIFIED", "FAIL-N", "UNSCORED"];
const PR_RE = /^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/[0-9]+$/;
const SHA_RE = /^[0-9a-f]{40}$/;
const HASH_RE = /^sha256:[0-9a-f]{40,64}$/;
const failures = [];
const fail = (message) => failures.push(message);

const pin = JSON.parse(await readFile("vendor/labs/PIN.json", "utf8"));
const hypotheses = JSON.parse(await readFile("data/research/hypotheses.json", "utf8"));
const falsification = JSON.parse(await readFile("data/research/falsification.json", "utf8"));
const health = JSON.parse(await readFile("public/health.json", "utf8"));
const registry = JSON.parse(await readFile("public/registry.json", "utf8"));
const schema = JSON.parse(await readFile("schemas/public-registry.schema.json", "utf8"));
const holmBh = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round10-holm-bh-ledger.json", "utf8"));
const regression605 = JSON.parse(
  await readFile("vendor/labs/hodge-research/certificates/iteration_605_regression.json", "utf8"),
);
const mt607 = JSON.parse(
  await readFile("vendor/labs/hodge-research/certificates/iteration_607_mt_decomposition.json", "utf8"),
);
const mt608 = JSON.parse(
  await readFile("vendor/labs/hodge-research/certificates/iteration_608_k3_mt_kummer.json", "utf8"),
);
const schoen609 = JSON.parse(
  await readFile("vendor/labs/hodge-research/certificates/iteration_609_schoen_qsqrt3.json", "utf8"),
);
const remaining610 = JSON.parse(
  await readFile("vendor/labs/hodge-research/certificates/iteration_610_remaining_weil.json", "utf8"),
);
const vanGeemen611 = JSON.parse(
  await readFile("vendor/labs/hodge-research/certificates/iteration_611_van_geemen.json", "utf8"),
);
const rwSensitivity = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round13-rw-sensitivity.json", "utf8"));
const phase148 = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round13-academic-rw-stress.json", "utf8"));
const phase149 = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round14-ewma-decomp.json", "utf8"));
const phase150 = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round15-joint-rw.json", "utf8"));
const arbPower = JSON.parse(await readFile("vendor/labs/bfi-arbitrage/round9-power-audit.json", "utf8"));
const kalshiPaired = JSON.parse(await readFile("vendor/labs/bfi-kalshi-mm/quoting-paired-flatten-n556.json", "utf8"));
const xiBound = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round11-garch-evt-xi-bound.json", "utf8"));
const vrpPlacebo = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round11-vrp-robust-placebo.json", "utf8"));
const vrpOos = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round12-vrp-oos-spa.json", "utf8"));
const vrpIdio = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round12-vrp-idio-resid.json", "utf8"));
const romanoWolf = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round12-romano-wolf-ledger.json", "utf8"));
const academic = JSON.parse(await readFile("vendor/labs/bfi-finance-lab/round12-phase147-academic.json", "utf8"));

if (JSON.stringify(hypotheses.pin) !== JSON.stringify(pin)) {
  fail("hypotheses.json pin must match vendor/labs/PIN.json exactly.");
}
if (JSON.stringify(falsification.pin) !== JSON.stringify(pin)) {
  fail("falsification.json pin must match vendor/labs/PIN.json exactly.");
}

const researchCount = hypotheses.hypotheses.length;
const falsificationCount = falsification.hypotheses.length;
if (researchCount < 63) {
  fail(`research count ${researchCount} is below the Round 14 pin of 63.`);
}
if (falsificationCount < 84) {
  fail(`falsification count ${falsificationCount} is below the Round 14 pin of 84.`);
}
if (registry.counts.research !== researchCount || registry.research.length !== researchCount) {
  fail("public registry research count drifted from hypotheses.json.");
}
if (registry.counts.falsification !== falsificationCount || registry.falsification.length !== falsificationCount) {
  fail("public registry falsification count drifted from falsification.json.");
}
if (health.registry.hypothesisCount !== falsificationCount) {
  fail("health.json hypothesisCount drifted from the falsification book.");
}
if (JSON.stringify(health.registry.statusCounts) !== JSON.stringify(falsification.statusCounts)) {
  fail("health.json statusCounts drifted from the falsification book.");
}
if (JSON.stringify(registry.counts.statusCounts) !== JSON.stringify(falsification.statusCounts)) {
  fail("public registry statusCounts drifted from the falsification book.");
}
if (schema.properties.counts.properties.research.minimum > researchCount) {
  fail("public registry schema minimum research count exceeds the pin.");
}

const statusCounts = { FALSIFIED: 0, "FAIL-N": 0, UNSCORED: 0, PASS: 0 };
for (const item of falsification.hypotheses) {
  if (!DISPLAY.includes(item.displayStatus)) {
    fail(`${item.id} has invalid displayStatus ${item.displayStatus}.`);
  }
  statusCounts[item.displayStatus] += 1;
  if (item.prUrl != null && item.prUrl !== "" && !PR_RE.test(item.prUrl)) {
    fail(`${item.id} has a malformed GitHub pull URL.`);
  }
  if (item.registrationHash && !HASH_RE.test(item.registrationHash) && !SHA_RE.test(item.registrationHash.replace(/^sha256:/, ""))) {
    fail(`${item.id} has an invalid registration hash.`);
  }
  if (/trading edge/i.test(item.verdict) && !/not a trading edge/i.test(item.verdict)) {
    fail(`${item.id} must not claim a trading edge.`);
  }
}
for (const status of DISPLAY) {
  if (falsification.statusCounts[status] !== statusCounts[status]) {
    fail(`statusCounts.${status} does not match falsification rows.`);
  }
}

const byResearch = Object.fromEntries(hypotheses.hypotheses.map((item) => [item.id, item]));
const byFalsification = Object.fromEntries(falsification.hypotheses.map((item) => [item.id, item]));

assertPin("fx-vrp-dispersion-proxy", byResearch["fx-vrp-dispersion-proxy"], {
  n: 40824,
  metric: "6/6 pairs",
  pr: "/pull/19",
  unmerged: true,
});
assertPin("fx-phase144-prospective-lock", byResearch["fx-phase144-prospective-lock"], {
  n: 30,
  metric: "0.115281",
  pr: "/pull/20",
  unmerged: true,
});
assertPin("fx-garch-evt-other-five", byResearch["fx-garch-evt-other-five"], {
  n: 34020,
  metric: "0.001067",
  pr: "/pull/21",
  unmerged: true,
});
assertPin("fx-har-shrink-factor", byResearch["fx-har-shrink-factor"], {
  n: 40824,
  metric: "0.430542",
  pr: "/pull/22",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-rounds-1-10-holm-bh-ledger", byResearch["fx-rounds-1-10-holm-bh-ledger"], {
  n: 48,
  metric: "9 / 12",
  pr: "/pull/23",
  unmerged: true,
});
assertPin("hodge-iter-605-product-formula", byResearch["hodge-iter-605-product-formula"], {
  n: 3,
  metric: "103",
  pr: "/pull/57",
  unmerged: true,
});
assertPin("hodge-iter-606-nonsplit-weil", byResearch["hodge-iter-606-nonsplit-weil"], {
  n: 16,
  metric: "16",
  pr: "/pull/58",
  unmerged: true,
});
assertPin("hodge-iter-607-mt-decomposition", byResearch["hodge-iter-607-mt-decomposition"], {
  n: 70,
  metric: "70 / 36",
  pr: "/pull/61",
  unmerged: true,
});
assertPin("fx-garch-evt-xi-bound", byResearch["fx-garch-evt-xi-bound"], {
  n: 40824,
  metric: "92",
  pr: "/pull/24",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-vrp-robust-placebo", byResearch["fx-vrp-robust-placebo"], {
  n: 40824,
  metric: "0.097152",
  pr: "/pull/25",
  unmerged: true,
});
assertPin("hodge-iter-608-k3-mt-kummer", byResearch["hodge-iter-608-k3-mt-kummer"], {
  n: 202,
  metric: "202",
  pr: "/pull/64",
  unmerged: true,
});
assertPin("fx-vrp-oos-spa", byResearch["fx-vrp-oos-spa"], {
  n: 13608,
  metric: "0.19933",
  pr: "/pull/27",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-vrp-idiosyncratic-resid", byResearch["fx-vrp-idiosyncratic-resid"], {
  n: 13608,
  metric: "0.175879",
  pr: "/pull/28",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-romano-wolf-ledger", byResearch["fx-romano-wolf-ledger"], {
  n: 90,
  metric: "16/44",
  pr: "/pull/29",
  unmerged: true,
});
assertPin("fx-phase147-academic-suite", byResearch["fx-phase147-academic-suite"], {
  n: 55,
  metric: "55 / 6",
  pr: "/pull/30",
  unmerged: true,
});
assertPin("hodge-iter-609-schoen-qsqrt3", byResearch["hodge-iter-609-schoen-qsqrt3"], {
  n: 3,
  metric: "Q(sqrt(-3))",
  pr: "/pull/66",
  unmerged: true,
});
assertPin("hodge-iter-610-remaining-weil", byResearch["hodge-iter-610-remaining-weil"], {
  n: 3,
  metric: "5 / 3 / 2",
  pr: "/pull/67",
  unmerged: true,
});
assertPin("fx-rw-block-sensitivity", byResearch["fx-rw-block-sensitivity"], {
  n: 16,
  metric: "16/16",
  pr: "/pull/31",
  unmerged: true,
});
assertPin("fx-vrp-semivariance-asymm", byResearch["fx-vrp-semivariance-asymm"], {
  n: 13608,
  metric: "6/6",
  pr: "/pull/31",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-phase148-academic-rw", byResearch["fx-phase148-academic-rw"], {
  n: 28,
  metric: "0/6",
  pr: "/pull/32",
  unmerged: true,
});
assertPin("fx-phase149-ewma-decomp", byResearch["fx-phase149-ewma-decomp"], {
  n: 13,
  metric: "7/7",
  pr: "/pull/34",
  unmerged: true,
});
assertPin("fx-phase150-grand-joint", byResearch["fx-phase150-grand-joint"], {
  n: 41,
  metric: "6/41",
  pr: "/pull/35",
  unmerged: true,
});
assertPin("hodge-iter-611-van-geemen", byResearch["hodge-iter-611-van-geemen"], {
  n: 8,
  metric: "(2, 4, 2)",
  pr: "/pull/69",
  unmerged: true,
});
assertPin("arb-power-audit-n2854", byResearch["arb-power-audit-n2854"], {
  n: 2854,
  metric: "2,854",
  pr: "/pull/40",
  unmerged: true,
});
assertPin("kalshi-quoting-paired-flatten", byResearch["kalshi-quoting-paired-flatten"], {
  n: 556,
  metric: "−$1.52",
  pr: "/pull/11",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-eurchf-ortho-lowvol-diag", byResearch["fx-eurchf-ortho-lowvol-diag"], {
  n: 2268,
  metric: "0.473549",
  pr: "/pull/36",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-phase151-utility-frontier", byResearch["fx-phase151-utility-frontier"], {
  n: 309,
  metric: "0/20",
  pr: "/pull/37",
  unmerged: true,
});
assertPin("hodge-iter-612-type13", byResearch["hodge-iter-612-type13"], {
  n: 8,
  metric: "(1, 6, 1)",
  pr: "/pull/71",
  unmerged: true,
});
assertPin("soglia-fx-size-cal", byResearch["soglia-fx-size-cal"], {
  n: 2816,
  metric: "0.08 / 0.16",
  pr: "/pull/7",
  unmerged: true,
});
assertPin("arb-late-oracle-family", byResearch["arb-late-oracle-family"], {
  n: 22,
  metric: "22 / 200",
  pr: "/pull/42",
  unmerged: true,
});
assertPin("kalshi-regime-archetype", byResearch["kalshi-regime-archetype"], {
  n: 556,
  metric: "0 / 24",
  pr: "/pull/12",
  unmerged: true,
});
assertPin("fx-eurchf-ortho-robust", byResearch["fx-eurchf-ortho-robust"], {
  n: 2268,
  metric: "4/6",
  pr: "/pull/38",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-c11-rate-gap-closed", byResearch["fx-c11-rate-gap-closed"], {
  n: 2268,
  metric: "2/8",
  pr: "/pull/42",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-phase157-2027-prereg", byResearch["fx-phase157-2027-prereg"], {
  n: 3,
  metric: "PRE-REG",
  pr: "/pull/45",
  unmerged: true,
});
assertPin("hodge-iter-613-type13-cm", byResearch["hodge-iter-613-type13-cm"], {
  n: 3,
  metric: "64 / 4 / 2500",
  pr: "/pull/73",
  unmerged: true,
});
assertPin("soglia-fx-regime-sign", byResearch["soglia-fx-regime-sign"], {
  n: 2816,
  metric: "24/24",
  pr: "/pull/8",
  unmerged: true,
});
assertPin("soglia-fx-xsection-rv20", byResearch["soglia-fx-xsection-rv20"], {
  n: 2816,
  metric: "+27.24 bp",
  pr: "/pull/9",
  unmerged: true,
});
assertPin("pm-btc-funding-spread-monitor", byResearch["pm-btc-funding-spread-monitor"], {
  n: 169,
  metric: "0 / 169",
  pr: "/pull/45",
  unmerged: true,
});
assertPin("fx-eurchf-flip-decomp", byResearch["fx-eurchf-flip-decomp"], {
  n: 2268,
  metric: "2/6",
  pr: "/pull/46",
  unmerged: true,
});
assertPin("fx-phase159-c11-reconcile", byResearch["fx-phase159-c11-reconcile"], {
  n: 2268,
  metric: "FALSIFIED",
  pr: "/pull/48",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-hml-fx-stitch", byResearch["fx-hml-fx-stitch"], {
  n: 313,
  metric: "5.51%/yr",
  pr: "/pull/49",
  unmerged: true,
});
assertPin("hodge-iter-614-remaining-mt", byResearch["hodge-iter-614-remaining-mt"], {
  n: 3,
  metric: "SU(2,2)",
  pr: "/pull/75",
  unmerged: true,
});
assertPin("soglia-fx-mcs-median12", byResearch["soglia-fx-mcs-median12"], {
  n: 2816,
  metric: "{median-12}",
  pr: "/pull/10",
  unmerged: true,
});
assertPin("pm-eth-sol-funding-spread-monitor", byResearch["pm-eth-sol-funding-spread-monitor"], {
  n: 169,
  metric: "0 / 169",
  pr: "/pull/47",
  unmerged: true,
});
assertPin("kalshi-quoting-immediate-cross-complete", byResearch["kalshi-quoting-immediate-cross-complete"], {
  n: 2016,
  metric: "27.8%",
  pr: "/pull/16",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-hml-fx-phase161", byResearch["fx-hml-fx-phase161"], {
  n: 337,
  metric: "4.85%/yr",
  pr: "/pull/50",
  unmerged: true,
});
assertPin("fx-hml-fx-nested-span", byResearch["fx-hml-fx-nested-span"], {
  n: 4,
  metric: "full_nest_spanned_at_05",
  pr: "/pull/50",
  unmerged: true,
});
assertPin("fx-hash-chain-provenance-r17", byResearch["fx-hash-chain-provenance-r17"], {
  n: 20,
  metric: "20/20",
  pr: "/pull/51",
  unmerged: true,
});
assertPin("hodge-iter-615-weierstrass", byResearch["hodge-iter-615-weierstrass"], {
  n: 2,
  metric: "II*+I0*+8I1",
  pr: "/pull/77",
  unmerged: true,
});
assertPin("soglia-fx-crisis-invariance", byResearch["soglia-fx-crisis-invariance"], {
  n: 2816,
  metric: "6/6",
  pr: "/pull/12",
  unmerged: true,
});
assertPin("kalshi-no-arb-frontier", byResearch["kalshi-no-arb-frontier"], {
  n: 3,
  metric: "0 after-fee",
  pr: "/pull/18",
  unmerged: true,
});
assertPin("fx-ppp-nfci-span", byResearch["fx-ppp-nfci-span"], {
  n: 5,
  metric: "ppp_nest_spanned_at_05",
  pr: "/pull/52",
  unmerged: true,
});
assertPin("fx-hash-chain-provenance-r18", byResearch["fx-hash-chain-provenance-r18"], {
  n: 25,
  metric: "25/25",
  pr: "/pull/53",
  unmerged: true,
});
assertPin("hodge-iter-616-lmhs", byResearch["hodge-iter-616-lmhs"], {
  n: 2,
  metric: "not admissible",
  pr: "/pull/79",
  unmerged: true,
});
assertPin("hodge-iter-617-lefschetz", byResearch["hodge-iter-617-lefschetz"], {
  n: 3,
  metric: "Disc-64 MW=0 is not claimed",
  pr: "/pull/81",
  unmerged: true,
});
assertPin("fx-lmw-fm-gmm", byResearch["fx-lmw-fm-gmm"], {
  n: 6,
  metric: "FALSIFIED",
  pr: "/pull/54",
  unmerged: true,
  status: "falsified",
});
assertPin("fx-hash-chain-provenance-r19", byResearch["fx-hash-chain-provenance-r19"], {
  n: 31,
  metric: "31/31",
  pr: "/pull/55",
  unmerged: true,
});
assertPin("kalshi-poly-matched-binary-cross-venue", byResearch["kalshi-poly-matched-binary-cross-venue"], {
  n: 1,
  metric: "FAIL-N",
  pr: "/pull/22",
  unmerged: true,
});
assertPin("pm-structural-identity-rate10x", byResearch["pm-structural-identity-rate10x"], {
  n: 265,
  metric: "RETIRED",
  pr: "/pull/53",
  unmerged: true,
});
assertPin("deribit-hl-carry-basis-lookback-2024", byResearch["deribit-hl-carry-basis-lookback-2024"], {
  n: 166,
  metric: "−5.56",
  pr: "/pull/52",
  unmerged: true,
  status: "falsified",
});
assertPin("soglia-fx-hml-vol-persistence", byResearch["soglia-fx-hml-vol-persistence"], {
  n: 14,
  metric: "VOL_PERSISTENCE_ONLY",
  pr: "/pull/14",
  unmerged: true,
});
assertPin("kalshi-near-miss-event-time", byResearch["kalshi-near-miss-event-time"], {
  n: 63,
  metric: "NO_ARB",
  pr: "/pull/19",
  unmerged: true,
});
assertPin("kalshi-maker-queue-adverse-fill-sim", byResearch["kalshi-maker-queue-adverse-fill-sim"], {
  n: 586,
  metric: "0/12",
  pr: "/pull/20",
  unmerged: true,
  status: "falsified",
});
assertPin("pm-complement-closed-window", byResearch["pm-complement-closed-window"], {
  n: 3,
  metric: "UNDERPOWERED_CLOSED_WINDOW",
  pr: "/pull/49",
  unmerged: true,
});
assertPin("deribit-hl-carry-basis-after-cost", byResearch["deribit-hl-carry-basis-after-cost"], {
  n: 63,
  metric: "63 / 80",
  pr: "/pull/51",
  unmerged: true,
});
assertPin("soglia-fx-gjr-fhs-msgarch", byResearch["soglia-fx-gjr-fhs-msgarch"], {
  n: 6,
  metric: "18/18",
  pr: "/pull/13",
  unmerged: true,
  status: "falsified",
});
assertPin("kalshi-structural-scanner", byResearch["kalshi-structural-scanner"], {
  n: 136536,
  metric: "136,536",
  pr: "/pull/13",
  unmerged: true,
});
assertPin("kalshi-subset-select-bucket-grid", byResearch["kalshi-subset-select-bucket-grid"], {
  n: 556,
  metric: "0 / 24",
  pr: "/pull/14",
  unmerged: true,
});

if (byFalsification["fx-vrp-dispersion-proxy-v1"]?.displayStatus !== "PASS") {
  fail("VRP overlay must be a PASS badge.");
}
if (byFalsification["fx-har-shrink-factor-v1"]?.displayStatus !== "FALSIFIED") {
  fail("HAR-shrink overlay must be a FALSIFIED badge.");
}
if (byFalsification["fx-garch-evt-eurcad-overconservative-v1"]?.displayStatus !== "FALSIFIED") {
  fail("EURCAD overlay must be a FALSIFIED badge.");
}
if (byFalsification["fx-rounds-1-10-holm-bh-ledger-v1"]?.displayStatus !== "UNSCORED") {
  fail("Holm/BH ledger overlay must stay UNSCORED.");
}
if (byFalsification["fx-garch-evt-xi-bound-v1"]?.displayStatus !== "FALSIFIED") {
  fail("ξ-bound overlay must be a FALSIFIED badge.");
}
if (byFalsification["fx-vrp-robust-placebo-v1"]?.displayStatus !== "PASS") {
  fail("VRP placebo overlay must be a PASS badge.");
}
if (!byFalsification["fx-vrp-robust-placebo-v1"]?.note?.includes("116/1194")) {
  fail("VRP placebo overlay must pin 116/1194.");
}
if (byFalsification["fx-vrp-oos-spa-v1"]?.displayStatus !== "FALSIFIED") {
  fail("VRP OOS SPA overlay must be a FALSIFIED badge.");
}
if (byFalsification["fx-vrp-idiosyncratic-resid-v1"]?.displayStatus !== "FALSIFIED") {
  fail("Idiosyncratic VRP overlay must be a FALSIFIED badge.");
}
if (byFalsification["fx-romano-wolf-ledger-v1"]?.displayStatus !== "PASS") {
  fail("Romano–Wolf ledger overlay must pin the published PASS badge.");
}
if (byFalsification["fx-overhedge-replication-v1"]?.displayStatus !== "PASS") {
  fail("Over-hedging replication overlay must be a PASS badge.");
}
if (byFalsification["fx-phase147-academic-ledger-v1"]?.displayStatus !== "PASS") {
  fail("Academic ledger overlay must be a PASS badge.");
}
if (byFalsification["fx-rw-block-sensitivity-v1"]?.displayStatus !== "PASS") {
  fail("RW block-sensitivity overlay must pin the published PASS badge.");
}
if (byFalsification["fx-vrp-semivariance-asymm-v1"]?.displayStatus !== "FALSIFIED") {
  fail("Asymmetric VRP overlay must be a FALSIFIED badge.");
}
if (byFalsification["fx-phase150-joint-rw-synthesis-v1"]?.displayStatus !== "PASS") {
  fail("Grand-joint overlay must pin the published PASS badge.");
}
if (byFalsification["pm-yes-no-complement-lastprint-v1"]?.displayStatus !== "UNSCORED") {
  fail("Arb power-audit complement overlay must stay UNSCORED.");
}
if (byFalsification["kalshi-quoting-paired-flatten-v1"]?.displayStatus !== "FALSIFIED") {
  fail("Kalshi paired-flatten overlay must be a FALSIFIED badge.");
}
if (byFalsification["fx-eurchf-ortho-lowvol-diag-v1"]?.displayStatus !== "FALSIFIED") {
  fail("EURCHF ortho overlay must be a FALSIFIED badge.");
}
if (byFalsification["fx-utility-frontier-v1"]?.displayStatus !== "PASS") {
  fail("Utility-frontier overlay must pin the published PASS badge.");
}
if (byFalsification["soglia-fx-real-audit-v1"]?.displayStatus !== "FALSIFIED") {
  fail("SOGLIA #6 size-control overlay must be a FALSIFIED badge.");
}
if (byFalsification["soglia-fx-size-cal-v1"]?.displayStatus !== "PASS") {
  fail("SOGLIA #7 size-cal overlay must pin the published PASS badge.");
}
if (byFalsification["pm-late-oracle-family-v1"]?.displayStatus !== "FAIL-N") {
  fail("Arb late-oracle overlay must be FAIL-N.");
}
if (byFalsification["kalshi-regime-archetype-bucket-grid-v1"]?.displayStatus !== "UNSCORED") {
  fail("Kalshi regime-archetype overlay must stay UNSCORED.");
}

const ledger = falsification.multipleTesting?.publishedLedgers?.[0];
if (
  ledger?.m !== 48 ||
  ledger.families?.[0]?.holm5 !== 9 ||
  ledger.families?.[0]?.bh5 !== 12 ||
  ledger.families?.[1]?.holm5 !== 4 ||
  ledger.families?.[1]?.bh5 !== 6 ||
  holmBh.publishedLedger.m !== 48
) {
  fail("Finance #23 Holm/BH ledger drifted from the published 9/12 and 4/6 counts.");
}

if (regression605.S3xS3 !== 103 || regression605.S3xS3xP1 !== 123 || regression605.FxF !== 404) {
  fail("Hodge iteration 605 certificate drifted from 103/123/404.");
}
if (mt607.b4 !== 70 || mt607.h22 !== 36 || mt607.unrestricted_HC !== "open") {
  fail("Hodge iteration 607 certificate drifted from b4=70 / h22=36 / unrestricted open.");
}
if (mt608.s3xf !== 202 || mt608.k3hilb2_disc !== 2 || mt608.kummer2_disc !== 6) {
  fail("Hodge iteration 608 certificate drifted from S₃×F=202 and BBF discs 2 & 6.");
}
if (
  schoen609.field !== "Q(sqrt(-3))" ||
  schoen609.hom_cups_succeed_on_Q_i !== true ||
  schoen609.hom_cups_fail_on_schoen_field !== true ||
  schoen609.lab_cycle !== false ||
  schoen609.unrestricted_HC !== "open"
) {
  fail("Hodge iteration 609 certificate drifted from Q(sqrt(-3)) Hom-cups miss / unrestricted open.");
}
if (
  remaining610.remaining_fields?.length !== 3 ||
  remaining610.hermitian_dets?.[0] !== 5 ||
  remaining610.lab_cycle !== false ||
  remaining610.negative?.that_numerical_match_is_a_cycle !== false ||
  remaining610.unrestricted_HC !== "open"
) {
  fail("Hodge iteration 610 certificate drifted from remaining discs 5/3/2 with no lab cycle.");
}
if (
  vanGeemen611.h20 !== 2 ||
  vanGeemen611.h11 !== 4 ||
  vanGeemen611.k3_type !== false ||
  vanGeemen611.lab_cycle !== false ||
  vanGeemen611.unrestricted_HC !== "open"
) {
  fail("Hodge iteration 611 certificate drifted from Hodge numbers (2,4,2) / not K3 type / unrestricted open.");
}
if (
  rwSensitivity.hypotheses?.[0]?.result?.n_invariant_survivors !== 16 ||
  rwSensitivity.hypotheses?.[2]?.result?.verdict !== "FALSIFIED"
) {
  fail("Finance #31 overlay drifted from RW 16/16 PASS and asymmetric VRP FALSIFIED.");
}
if (
  phase148.publishedLedger?.families?.[0]?.rw5 !== 0 ||
  phase148.publishedLedger?.families?.[1]?.rw5 !== 1 ||
  phase148.publishedLedger?.families?.[2]?.rw5 !== 0
) {
  fail("Finance #32 overlay drifted from Family A RW 0/6, B RW 1/16, C RW 0/6.");
}
if (phase149.publishedLedger?.families?.[0]?.rw5 !== 7 || phase149.publishedLedger?.families?.[1]?.rw5 !== 1) {
  fail("Finance #34 overlay drifted from Family D RW 7/7 and Family E RW 1/6.");
}
if (phase150.publishedLedger?.grandJoint?.rw5?.[10] !== 6 || phase150.publishedLedger?.grandJoint?.m !== 41) {
  fail("Finance #35 overlay drifted from grand joint RW 6/41 at b=10.");
}
if (arbPower.n_target !== 2854 || arbPower.power_badge !== "underpowered") {
  fail("Arb #40 overlay drifted from n80=2854 underpowered.");
}
if (kalshiPaired.verdict !== "FAIL" || kalshiPaired.n !== 556 || kalshiPaired.effect !== -1.52) {
  fail("Kalshi #11 overlay drifted from FAIL n=556 after-fee −$1.52.");
}
const oosResult = vrpOos.hypotheses?.[0]?.result;
if (
  oosResult?.verdict !== "FALSIFIED" ||
  oosResult?.n !== 13608 ||
  oosResult?.cross_asset_rejection_rate_10pct !== 0.19933 ||
  oosResult?.spa_p_value !== 0.0
) {
  fail("Finance #27 overlay drifted from FALSIFIED n=13608, SPA p=0.0, cross-asset 0.19933.");
}
const idioResult = vrpIdio.hypotheses?.[0]?.result;
if (
  idioResult?.verdict !== "FALSIFIED" ||
  idioResult?.mean_cross_asset_rejection_rate_10pct !== 0.175879 ||
  idioResult?.pc1_cross_asset_rejection_rate_10pct !== 0.252094 ||
  idioResult?.holm_rejections_0p05 !== 23
) {
  fail("Finance #28 overlay drifted from mean cross-asset 0.175879, PC1 0.252094, Holm 23.");
}
if (
  romanoWolf.publishedLedger?.families?.[0]?.rw5 !== 16 ||
  romanoWolf.publishedLedger?.families?.[0]?.rwScored !== 44 ||
  romanoWolf.publishedLedger?.families?.[1]?.rw5 !== 1 ||
  romanoWolf.publishedLedger?.families?.[1]?.rwScored !== 15
) {
  fail("Finance #29 overlay drifted from Discovery RW 16/44 and Calibration Kupiec RW 1/15.");
}
if (
  academic.publishedLedger?.nPapers !== 55 ||
  academic.publishedLedger?.nChallenges !== 6 ||
  academic.publishedLedger?.families?.[0]?.holm5 !== 0 ||
  academic.publishedLedger?.families?.[1]?.holm5 !== 1 ||
  academic.hypotheses?.find((item) => item.id === "fx-overhedge-replication-v1")?.result?.max_abs_diff !== 0.0
) {
  fail("Finance #30 overlay drifted from 55 papers, 6 challenges, Family A Holm 0, Family B Holm 1, exact overhedge.");
}
const xiResult = xiBound.hypotheses?.[0]?.result;
if (
  xiResult?.pairs_pass !== 4 ||
  xiResult?.cad_xi_raw !== 0 ||
  xiResult?.eurchf_exceptions !== 92 ||
  xiResult?.eurchf_kupiec_p !== 0.005594
) {
  fail("Finance #24 overlay drifted from FALSIFIED 4/6, CAD ξ=0, EURCHF 92, Kupiec 0.005594.");
}
const vrpResult = vrpPlacebo.hypotheses?.[0]?.result;
if (
  vrpResult?.pairs_pass !== 6 ||
  vrpResult?.n !== 40824 ||
  vrpResult?.placebo_rejections !== 116 ||
  vrpResult?.placebo_draws !== 1194 ||
  vrpResult?.placebo_rejection_rate_10pct !== 0.097152
) {
  fail("Finance #25 overlay drifted from PASS 6/6, n=40824, placebo 116/1194 = 0.097152.");
}

const finance = pin.sources.find((source) => source.lab === "bfi-finance-lab");
const hodge = pin.sources.find((source) => source.lab === "hodge-research");
if (finance?.registryPrUrl !== "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/23") {
  fail("Finance pin must name unmerged lab PR #23 as the registry tip.");
}
if (finance?.registrySha !== "0f794810fd1c63bd7e6403e96f311acb673e47be") {
  fail("Finance registrySha must be the published #23 head commit.");
}
if (hodge?.freshness?.requireMerged !== true) {
  fail("Hodge freshness must keep requireMerged so unmerged Python PRs do not fail site CI.");
}
if (!hodge?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/61"))) {
  fail("Hodge pin must overlay unmerged PR #61.");
}
if (!hodge?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/64"))) {
  fail("Hodge pin must overlay unmerged PR #64.");
}
if (!hodge?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/66") && overlay.sha === "46a3287b57792771dfee584fedcc91ef4d9be720")) {
  fail("Hodge pin must overlay unmerged PR #66 at SHA 46a3287b.");
}
if (!hodge?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/67") && overlay.sha === "35c3f0565b1c4e16f7af7806be152060e606796b")) {
  fail("Hodge pin must overlay unmerged PR #67 at SHA 35c3f056.");
}
if (!hodge?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/69") && overlay.sha === "a59540eaba855a634a538f1590e71f73b55f443c")) {
  fail("Hodge pin must overlay unmerged PR #69 at SHA a59540ea.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/24") && overlay.sha === "6e1b0a10d89a30ba770ba6f63cef61112dbc73b8")) {
  fail("Finance pin must overlay unmerged PR #24 at SHA 6e1b0a10.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/25") && overlay.sha === "647b7c8a080e1b9c9e8e0501af699681d74a986b")) {
  fail("Finance pin must overlay unmerged PR #25 at SHA 647b7c8a.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/27") && overlay.sha === "596bb9ea570c69af08b33901ac13f9e10a69f64d")) {
  fail("Finance pin must overlay unmerged PR #27 at SHA 596bb9ea.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/28") && overlay.sha === "13ba97f0a58e31af21b4d9a2d8f3b90de949efe4")) {
  fail("Finance pin must overlay unmerged PR #28 at SHA 13ba97f0.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/29") && overlay.sha === "45e982224355815638bbe6d919fcd31698d74dc0")) {
  fail("Finance pin must overlay unmerged PR #29 at SHA 45e98222.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/30") && overlay.sha === "3efd3ed0923f9a633ae0039eb30390f3beb09ec8")) {
  fail("Finance pin must overlay unmerged PR #30 at SHA 3efd3ed0.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/31") && overlay.sha === "486af1663a7735c1525f856a0174e84dbe9e2030")) {
  fail("Finance pin must overlay unmerged PR #31 at SHA 486af166.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/32") && overlay.sha === "fb1a1c31658ee72f89f61c332902ddc3877a4441")) {
  fail("Finance pin must overlay unmerged PR #32 at SHA fb1a1c31.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/34") && overlay.sha === "bf373926e20e4a4461df028b52a5bc189b1c1c1c")) {
  fail("Finance pin must overlay unmerged PR #34 at SHA bf373926.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/35") && overlay.sha === "ea699a75bee08cce204a0f1689b54760cd1133f8")) {
  fail("Finance pin must overlay unmerged PR #35 at SHA ea699a75.");
}
const arb = pin.sources.find((source) => source.lab === "bfi-arbitrage");
const kalshiPin = pin.sources.find((source) => source.lab === "bfi-kalshi-mm");
if (!arb?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/39") && overlay.sha === "fb9677bc2e9e43c4feeab04066be574906326cf2")) {
  fail("Arb pin must overlay unmerged PR #39 at SHA fb9677bc.");
}
if (!arb?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/40") && overlay.sha === "078767532025b82e865d3c631e8e60481e107cd6")) {
  fail("Arb pin must overlay unmerged PR #40 at SHA 07876753.");
}
if (!kalshiPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/11") && overlay.sha === "0753bbe4ebc718658f04cd288671a9ca7df9e467")) {
  fail("Kalshi pin must overlay unmerged PR #11 at SHA 0753bbe4.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/38") && overlay.sha === "881be6a5283fcf1158675595759c4da7fdbebd83")) {
  fail("Finance pin must overlay unmerged PR #38 at SHA 881be6a5.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/40") && overlay.sha === "150d74465f1aed5b61b3ab42c69e0ca1c52cbbc2")) {
  fail("Finance pin must overlay unmerged PR #40 at SHA 150d7446.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/42") && overlay.sha === "eff3abb3f64f4415c5861c10f3157ef7b0dcd522")) {
  fail("Finance pin must overlay unmerged PR #42 at SHA eff3abb3.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/43") && overlay.sha === "b3b961c3beab832c0ac85bd1ccedb212b2a45e38")) {
  fail("Finance pin must overlay unmerged PR #43 at SHA b3b961c3.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/44") && overlay.sha === "6baadc08ae93a183b0fb66ef0414b60451fb1b57")) {
  fail("Finance pin must overlay unmerged PR #44 at SHA 6baadc08.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/45") && overlay.sha === "12750cce713854665aa46e4ade4d4887d95446ec")) {
  fail("Finance pin must overlay unmerged PR #45 at SHA 12750cce.");
}
if (!hodge?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/73") && overlay.sha === "eb4bc13c1ad92162eb7cd0420584bf9066c2c35f")) {
  fail("Hodge pin must overlay unmerged PR #73 at SHA eb4bc13c.");
}
if (!arb?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/45") && overlay.sha === "8a7ecc294fa8e6844434af0a8b62f47a3d75a4a6")) {
  fail("Arb pin must overlay unmerged PR #45 at SHA 8a7ecc29.");
}
if (!kalshiPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/13") && overlay.sha === "fd7d5b22373a6dc6b82d2059ebb9d8bf8e3e73c9")) {
  fail("Kalshi pin must overlay unmerged PR #13 at SHA fd7d5b22.");
}
if (!kalshiPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/14") && overlay.sha === "9404742ec747371dd54a3fb68ce70fa9ffd75d97")) {
  fail("Kalshi pin must overlay unmerged PR #14 at SHA 9404742e.");
}
const sogliaPin = pin.sources.find((source) => source.lab === "bfi-finance-agents");
if (!sogliaPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/8") && overlay.sha === "e855997da058b202c03301d3320928ecac997631")) {
  fail("SOGLIA pin must overlay unmerged PR #8 at SHA e855997d.");
}
if (!sogliaPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/9") && overlay.sha === "c2d204864dd8758224e083bb10fa01a1a160d609")) {
  fail("SOGLIA pin must overlay unmerged PR #9 at SHA c2d20486.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/46") && overlay.sha === "e510a37e30ba8d2a62cb08eb5ce5a277dc9acb28")) {
  fail("Finance pin must overlay unmerged PR #46 at SHA e510a37e.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/47") && overlay.sha === "eca8482143e81c3bf02eb892b25f8a0866d5567a")) {
  fail("Finance pin must overlay unmerged PR #47 at SHA eca84821.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/48") && overlay.sha === "6b0961704efe8b5a71316ae35a1df15878e2a9a1")) {
  fail("Finance pin must overlay unmerged PR #48 at SHA 6b096170.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/49") && overlay.sha === "c0b35dd9276295d34b195421b76de61871e546e5")) {
  fail("Finance pin must overlay unmerged PR #49 at SHA c0b35dd9.");
}
if (!hodge?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/75") && overlay.sha === "a5d9710c1b6c5da52508259d66010abb27995aac")) {
  fail("Hodge pin must overlay unmerged PR #75 at SHA a5d9710c.");
}
if (!arb?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/47") && overlay.sha === "1dd5920386d5cc0eafbd70e4c5cc4dd48a7b835b")) {
  fail("Arb pin must overlay unmerged PR #47 at SHA 1dd59203.");
}
if (!arb?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/48") && overlay.sha === "15eb0a04f2b940dca0673c5be9224f12055cf37b")) {
  fail("Arb pin must overlay unmerged PR #48 at SHA 15eb0a04.");
}
if (!kalshiPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/16") && overlay.sha === "8acea4d1e3b0c4b756a8135c654e5a1785b21564")) {
  fail("Kalshi pin must overlay unmerged PR #16 at SHA 8acea4d1.");
}
if (!sogliaPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/10") && overlay.sha === "5dd282fffb86e84c42fb5617fcca71baf3ee05ed")) {
  fail("SOGLIA pin must overlay unmerged PR #10 at SHA 5dd282ff.");
}
if (!sogliaPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/11") && overlay.sha === "50a2472133a05098b4c4b12de6efe0a747e14158")) {
  fail("SOGLIA pin must overlay unmerged PR #11 at SHA 50a24721.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/50") && overlay.sha === "3557bfaf4c568b63b549d18600b636b39cc61f07")) {
  fail("Finance pin must overlay unmerged PR #50 at SHA 3557bfaf.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/51") && overlay.sha === "a86c967b5e1ebd222e8c7eb85b108a52f920111e")) {
  fail("Finance pin must overlay unmerged PR #51 at SHA a86c967b.");
}
if (!hodge?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/77") && overlay.sha === "26ddb101b74d4f2044ebb2988d4f421be589a5b3")) {
  fail("Hodge pin must overlay unmerged PR #77 at SHA 26ddb101.");
}
if (!kalshiPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/18") && overlay.sha === "530d0e5707d2219c7bf7ed846f7b56458eca3d35")) {
  fail("Kalshi pin must overlay unmerged PR #18 at SHA 530d0e57.");
}
if (!sogliaPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/12") && overlay.sha === "a21a868fda39809b1654b1f2db89cc6d9a7af807")) {
  fail("SOGLIA pin must overlay unmerged PR #12 at SHA a21a868f.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/52") && overlay.sha === "1378ee67503224d3f7b1b9bf18e5df92b5898ca8")) {
  fail("Finance pin must overlay unmerged PR #52 at SHA 1378ee67.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/53") && overlay.sha === "86937d49c4b2277e4a2d183ec84bb3147d823276")) {
  fail("Finance pin must overlay unmerged PR #53 at SHA 86937d49.");
}
if (!hodge?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/79") && overlay.sha === "0a41b3d1a7b54b9a2ad4798659c00ddf1c5c0762")) {
  fail("Hodge pin must overlay unmerged PR #79 at SHA 0a41b3d1.");
}
if (!kalshiPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/19") && overlay.sha === "f34eb085ccc549f0df34912d58df94638cc8a425")) {
  fail("Kalshi pin must overlay unmerged PR #19 at SHA f34eb085.");
}
if (!kalshiPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/20") && overlay.sha === "d72b9083125a80013ac42e96360b82ddb7e199c9")) {
  fail("Kalshi pin must overlay unmerged PR #20 at SHA d72b9083.");
}
if (!arb?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/49") && overlay.sha === "53de63376b6a796ca3e0ebb8f7bc2ba4f26a5190")) {
  fail("Arb pin must overlay unmerged PR #49 at SHA 53de6337.");
}
if (!arb?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/51") && overlay.sha === "daf854accf2d55eaf3062209799c6c9a1d5d82f3")) {
  fail("Arb pin must overlay unmerged PR #51 at SHA daf854ac.");
}
if (!sogliaPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/13") && overlay.sha === "455c179ef5da1ce040f1768048ce8b2933628e48")) {
  fail("SOGLIA pin must overlay unmerged PR #13 at SHA 455c179e.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/54") && overlay.sha === "c83b32fa5789e6b38e17da3caabab69005163648")) {
  fail("Finance pin must overlay unmerged PR #54 at SHA c83b32fa.");
}
if (!finance?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/55") && overlay.sha === "19fa888c66c580558dca2c6ddb89d495e73f2d03")) {
  fail("Finance pin must overlay unmerged PR #55 at SHA 19fa888c.");
}
if (!hodge?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/81") && overlay.sha === "335f60a5b2103eee055217c9c22fc9a5abea0f32")) {
  fail("Hodge pin must overlay unmerged PR #81 at SHA 335f60a5.");
}
if (!arb?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/52") && overlay.sha === "6614d3899f21a6a6ce82427b337c58c9bd88e693")) {
  fail("Arb pin must overlay unmerged PR #52 at SHA 6614d389.");
}
if (!arb?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/53") && overlay.sha === "97db89f73661a0e755c9f4cf7bfd70bc49177299")) {
  fail("Arb pin must overlay unmerged PR #53 at SHA 97db89f7.");
}
if (!kalshiPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/22") && overlay.sha === "7e23e292ea86f31ec11ae7bd66bd0fbebe1915e2")) {
  fail("Kalshi pin must overlay unmerged PR #22 at SHA 7e23e292.");
}
if (!sogliaPin?.overlays?.some((overlay) => overlay.prUrl?.endsWith("/pull/14") && overlay.sha === "598e3fc7eb0bbdf4346648dfa4706da0007ac589")) {
  fail("SOGLIA pin must overlay unmerged PR #14 at SHA 598e3fc7.");
}

for (const source of pin.sources) {
  for (const file of source.files ?? []) {
    const relative = source.lab === "hodge-research" || source.lab === "bowers-frontier-institute"
      ? join("vendor/labs", source.lab === "bowers-frontier-institute" ? "bowers-frontier-institute" : "hodge-research", file.replace(/^hodge-research\//, ""))
      : join("vendor/labs", source.lab, file);
    try {
      const bytes = await readFile(relative);
      if (bytes.length === 0) {
        fail(`${relative} is empty.`);
      }
      const digest = createHash("sha256").update(bytes).digest("hex");
      if (digest.length !== 64) {
        fail(`${relative} produced an invalid sha256.`);
      }
    } catch {
      fail(`PIN file ${relative} is missing.`);
    }
  }
}

for (const row of [...registry.research, ...registry.falsification]) {
  if (!DISPLAY.includes(row.displayStatus)) {
    fail(`public ${row.id} has invalid status badge ${row.displayStatus}.`);
  }
  if (!PR_RE.test(row.prUrl ?? "")) {
    fail(`public ${row.id} is missing a GitHub pull URL.`);
  }
  if (!SHA_RE.test(row.commitSha ?? "")) {
    fail(`public ${row.id} is missing a 40-hex commit SHA.`);
  }
  if (!row.provenanceHash && !row.artifactPath) {
    fail(`public ${row.id} is missing provenance.`);
  }
  if (!row.verifyCommand) {
    fail(`public ${row.id} is missing a verification command.`);
  }
}

try {
  const csv = await readFile("public/registry.csv", "utf8");
  const atom = await readFile("public/feed.xml", "utf8");
  const csvRows = csv.trim().split("\n");
  if (csvRows[0] !== "id,book,lab,title,displayStatus,n,prUrl,commitSha,provenanceHash,artifactPath,predecessorId,verifyCommand,unmergedStacked,sealedHoldout") {
    fail("registry.csv header drifted from the public export schema.");
  }
  if (csvRows.length !== 1 + researchCount + falsificationCount) {
    fail(`registry.csv row count ${csvRows.length - 1} drifted from the public registry.`);
  }
  if (
    !csv.includes("fx-vrp-oos-spa") ||
    !csv.includes("fx-romano-wolf-ledger") ||
    !csv.includes("hodge-iter-610-remaining-weil") ||
    !csv.includes("fx-overhedge-replication-v1") ||
    !csv.includes("fx-phase150-grand-joint") ||
    !csv.includes("hodge-iter-611-van-geemen") ||
    !csv.includes("kalshi-quoting-paired-flatten") ||
    !csv.includes("fx-phase151-utility-frontier") ||
    !csv.includes("hodge-iter-612-type13") ||
    !csv.includes("soglia-fx-size-cal") ||
    !csv.includes("hodge-iter-614-remaining-mt") ||
    !csv.includes("fx-phase159-c11-reconcile") ||
    !csv.includes("kalshi-quoting-immediate-cross-complete")
  ) {
    fail("registry.csv is missing Round 13/14/15/17 pin ids.");
  }
  if (!atom.includes("http://www.w3.org/2005/Atom") || !atom.includes("Not a trading feed")) {
    fail("feed.xml must be a paper-only Atom feed.");
  }
  if (
    !atom.includes("fx-vrp-oos-spa-v1") ||
    !atom.includes("fx-romano-wolf-ledger-v1") ||
    !atom.includes("hodge-iter-609-schoen-qsqrt3") ||
    !atom.includes("fx-phase150-joint-rw-synthesis-v1") ||
    !atom.includes("hodge-iter-611-van-geemen") ||
    !atom.includes("fx-phase151-academic-ledger-v1") ||
    !atom.includes("soglia-fx-size-cal-v1") ||
    !atom.includes("hodge-iter-614-remaining-mt") ||
    !atom.includes("fx-harx-tar-lstar-v1")
  ) {
    fail("feed.xml is missing Round 13/14/15/17 pin ids.");
  }
} catch (error) {
  fail(`CSV/Atom export is missing or unreadable: ${error.message}`);
}

const htmlFiles = ["index.html", "research.html", "falsification.html", "methods.html", "falsified.html", "public/research-status.html"];
for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  if (!html.includes('rel="canonical"')) {
    fail(`${file} is missing a canonical URL.`);
  }
  if (!html.includes("og:image:alt") || !html.includes("twitter:image:alt")) {
    fail(`${file} is missing Open Graph / Twitter image alt text.`);
  }
  for (const href of extractHrefs(html)) {
    if (href.startsWith("/") && !href.startsWith("//") && href.includes("..")) {
      fail(`${file} has a parent-path href ${href}.`);
    }
  }
}

const robots = await readFile("public/robots.txt", "utf8");
if (!robots.includes("Sitemap:")) {
  fail("robots.txt must declare a sitemap.");
}
try {
  const sitemap = await readFile("public/sitemap.xml", "utf8");
  for (const path of ["research.html", "falsification.html", "methods.html", "falsified.html", "research-status.html", "research-status.json", "registry.json", "registry.csv", "feed.xml", "replication-manifest.json", "replication-manifest.csv", "survival-summary.json"]) {
    if (!sitemap.includes(path)) {
      fail(`sitemap.xml is missing ${path}.`);
    }
  }
} catch {
  fail("public/sitemap.xml is missing.");
}

try {
  await stat("dist");
  const distHtml = await walkHtml("dist");
  const internal = new Set();
  for (const file of distHtml) {
    const html = await readFile(file, "utf8");
    for (const href of extractHrefs(html)) {
      if (href.startsWith("/") || href.startsWith("./") || href.startsWith("research.html") || href.startsWith("falsification.html")) {
        internal.add(href.split("#")[0].split("?")[0]);
      }
    }
  }
  for (const href of internal) {
    if (!href || href === "/" || href.startsWith("http")) {
      continue;
    }
    const local = href.replace(/^\/bowers-frontier-institute\//, "/").replace(/^\//, "");
    try {
      await stat(join("dist", local || "index.html"));
    } catch {
      try {
        await stat(join("dist", `${local}.html`));
      } catch {
        fail(`internal link ${href} is missing from dist/.`);
      }
    }
  }
} catch {
  // Source-tree check is enough when dist has not been built yet.
}

if (failures.length > 0) {
  console.error("Provenance integrity check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(
  `Provenance integrity passed (research ${researchCount}, falsification ${falsificationCount}: ${JSON.stringify(statusCounts)}; Holm/BH Discovery 9/12 Calibration 4/6).`,
);

function assertPin(id, item, expected) {
  if (!item) {
    fail(`Missing pin ${id}.`);
    return;
  }
  if (item.n !== expected.n) {
    fail(`${id} n drifted: ${item.n} !== ${expected.n}.`);
  }
  const blob = `${item.metrics?.map((metric) => `${metric.value} ${metric.detail ?? ""}`).join(" ") ?? ""} ${item.verdict ?? ""}`;
  if (!blob.includes(expected.metric)) {
    fail(`${id} is missing published metric ${expected.metric}.`);
  }
  if (!item.prUrl?.includes(expected.pr)) {
    fail(`${id} source PR drifted from ${expected.pr}.`);
  }
  if (expected.unmerged && item.unmergedStacked !== true) {
    fail(`${id} must be labeled unmergedStacked.`);
  }
  if (expected.status && item.status !== expected.status) {
    fail(`${id} status drifted from ${expected.status}.`);
  }
}

function extractHrefs(html) {
  return [...html.matchAll(/\b(?:href|src)="([^"]+)"/gi)].map((match) => match[1]);
}

async function walkHtml(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkHtml(full)));
    } else if (extname(entry.name) === ".html") {
      files.push(full);
    }
  }
  return files;
}
