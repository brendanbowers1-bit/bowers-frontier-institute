import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ADJUSTMENT_NOTE,
  bhRejectCount,
  conservativeTests,
  holmRejectCount,
  rate,
} from "../src/lib/multipleTesting.js";
import { attachLineage } from "../src/lib/lineage.js";
import { GRAND_JOINT_RW } from "../src/lib/grandJointRw.js";

const DISPLAY_STATUSES = ["FALSIFIED", "FAIL-N", "UNSCORED", "PASS"];
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const vendorRoot = join(root, "vendor/labs");
const outPath = join(root, "data/research/falsification.json");
const healthPath = join(root, "public/health.json");
const check = process.argv.includes("--check");

const pin = JSON.parse(await readFile(join(vendorRoot, "PIN.json"), "utf8"));
const schema = JSON.parse(await readFile(join(root, "schemas/falsification-registry.schema.json"), "utf8"));
assertPin(pin);

const arb = await readJson("bfi-arbitrage/research/falsification/registry.v1.json");
const finance = await readJson("bfi-finance-lab/research/falsification/registry.json");
const kalshi = await readJson("bfi-kalshi-mm/maker-spread-n556.json");
const kalshiInventory = await readJson("bfi-kalshi-mm/inventory-quoting-n556.json");
const kalshiToxicity = await readJson("bfi-kalshi-mm/quoting-toxicity-n556.json");
const kalshiLowvol = await readJson("bfi-kalshi-mm/quoting-lowvol-n556.json");
const kalshiOnesided = await readJson("bfi-kalshi-mm/quoting-onesided-lag-idle-n556.json");
const kalshiPairedFlatten = await readJson("bfi-kalshi-mm/quoting-paired-flatten-n556.json");
const kalshiRegime = await readJson("bfi-kalshi-mm/regime-archetype-n556.json");
const kalshiTimestamp = await readJson("bfi-kalshi-mm/quoting-intra-window-timestamp-n556.json");
const kalshiScanner = await readJson("bfi-kalshi-mm/structural-scanner-census.json");
const kalshiSubset = await readJson("bfi-kalshi-mm/subset-select-bucket-grid.json");
const kalshiImmediateCross = await readJson("bfi-kalshi-mm/quoting-immediate-cross-n2016.json");
const kalshiNoArbFrontier = await readJson("bfi-kalshi-mm/round18-no-arb-frontier.json");
const kalshiNearMissEvent = await readJson("bfi-kalshi-mm/round19-near-miss-event.json");
const kalshiMakerFillSim = await readJson("bfi-kalshi-mm/round20-maker-fill-sim.json");
const kalshiMatchedBinary = await readJson("bfi-kalshi-mm/round22-matched-binary.json");
const arbHolmDsr = await readJson("bfi-arbitrage/round9-holm-bh-dsr-ledger.json");
const arbPowerAudit = await readJson("bfi-arbitrage/round9-power-audit.json");
const arbRound10Holm = await readJson("bfi-arbitrage/round10-holm-bh-dsr-ledger.json");
const arbLateOracle = await readJson("bfi-arbitrage/round10-late-oracle-family.json");
const arbCompHarness = await readJson("bfi-arbitrage/round10-comp-harness.json");
const arbFundingMonitor = await readJson("bfi-arbitrage/round11-btc-funding-monitor.json");
const arbEthSolMonitor = await readJson("bfi-arbitrage/round12-eth-sol-funding-monitor.json");
const arbComplementReplay = await readJson("bfi-arbitrage/round12-complement-n80-replay.json");
const arbClosedWindow = await readJson("bfi-arbitrage/round13-complement-closed-window.json");
const arbCarryBasis = await readJson("bfi-arbitrage/round13-carry-basis.json");
const arbCarryLookback = await readJson("bfi-arbitrage/round14-carry-lookback.json");
const arbRate10x = await readJson("bfi-arbitrage/round14-rate10x-retired.json");
const financeOverlays = [
  await readJson("bfi-finance-lab/round10-vrp-dispersion.json"),
  await readJson("bfi-finance-lab/round10-phase144-prospective.json"),
  await readJson("bfi-finance-lab/round10-garch-evt-other-five.json"),
  await readJson("bfi-finance-lab/round10-har-shrink-factor.json"),
  await readJson("bfi-finance-lab/round10-holm-bh-ledger.json"),
  await readJson("bfi-finance-lab/round11-garch-evt-xi-bound.json"),
  await readJson("bfi-finance-lab/round11-vrp-robust-placebo.json"),
  await readJson("bfi-finance-lab/round12-vrp-oos-spa.json"),
  await readJson("bfi-finance-lab/round12-vrp-idio-resid.json"),
  await readJson("bfi-finance-lab/round12-romano-wolf-ledger.json"),
  await readJson("bfi-finance-lab/round12-phase147-academic.json"),
  await readJson("bfi-finance-lab/round13-rw-sensitivity.json"),
  await readJson("bfi-finance-lab/round13-academic-rw-stress.json"),
  await readJson("bfi-finance-lab/round14-ewma-decomp.json"),
  await readJson("bfi-finance-lab/round15-joint-rw.json"),
  await readJson("bfi-finance-lab/round14-eurchf-har-rw.json"),
  await readJson("bfi-finance-lab/round16-phase151.json"),
  await readJson("bfi-finance-lab/round15-eurchf-ortho-robust.json"),
  await readJson("bfi-finance-lab/round18-phase153.json"),
  await readJson("bfi-finance-lab/round19-phase154.json"),
  await readJson("bfi-finance-lab/round20-phase155.json"),
  await readJson("bfi-finance-lab/round21-phase156.json"),
  await readJson("bfi-finance-lab/round22-phase157.json"),
  await readJson("bfi-finance-lab/round16-eurchf-flip-decomp.json"),
  await readJson("bfi-finance-lab/round23-phase158.json"),
  await readJson("bfi-finance-lab/round24-phase159.json"),
  await readJson("bfi-finance-lab/round25-phase160.json"),
  await readJson("bfi-finance-lab/round26-phase161.json"),
  await readJson("bfi-finance-lab/round17-ratedisp-g10.json"),
  await readJson("bfi-finance-lab/round27-phase162.json"),
  await readJson("bfi-finance-lab/round18-audloo-distutil.json"),
  await readJson("bfi-finance-lab/round28-phase163.json"),
  await readJson("bfi-finance-lab/round19-crps-mad-sov.json"),
];
const sogliaOverlays = [
  await readJson("bfi-finance-agents/round6-soglia-fx-audit.json"),
  await readJson("bfi-finance-agents/round7-soglia-fx-size.json"),
  await readJson("bfi-finance-agents/round8-soglia-regime-sign.json"),
  await readJson("bfi-finance-agents/round9-soglia-xsection.json"),
  await readJson("bfi-finance-agents/round10-soglia-mcs.json"),
  await readJson("bfi-finance-agents/round11-soglia-garch-holdout.json"),
  await readJson("bfi-finance-agents/round12-soglia-dyn-tail.json"),
  await readJson("bfi-finance-agents/round13-soglia-median-fhs.json"),
  await readJson("bfi-finance-agents/round14-soglia-loc-cc.json"),
];
const sogliaHypotheses = sogliaOverlays.flatMap((doc) => doc.hypotheses ?? []);
const overlayHypotheses = financeOverlays.flatMap((doc) => doc.hypotheses ?? []);
const publishedLedgers = financeOverlays.map((doc) => doc.publishedLedger).filter(Boolean);
const holmBhLedger = publishedLedgers.find((item) => item.sourcePr === 23);
const romanoWolfLedger = publishedLedgers.find((item) => item.sourcePr === 29);
const academicLedger = publishedLedgers.find((item) => item.sourcePr === 30);
const phase148Ledger = publishedLedgers.find((item) => item.sourcePr === 32);
const phase149Ledger = publishedLedgers.find((item) => item.sourcePr === 34);
const phase150Ledger = publishedLedgers.find((item) => item.sourcePr === 35);
const phase151Ledger = publishedLedgers.find((item) => item.sourcePr === 37);

if (arb.version !== "v1" || arb.paper_only !== true || arb.live_orders !== false) {
  throw new Error("Arb registry.v1.json must be paper-only v1 with live_orders false.");
}
if (finance.paper_only !== true || finance.live_orders !== false || finance.schema_version !== 1) {
  throw new Error("Finance registry.json must be paper-only schema_version 1 with live_orders false.");
}
if (kalshi.paper_only !== true || kalshi.live_orders !== false || kalshi.n !== 556) {
  throw new Error("Kalshi confirmatory tape must be paper-only with n=556.");
}
if (kalshiInventory.paper_only !== true || kalshiInventory.live_orders !== false || kalshiInventory.verdict !== "FAIL") {
  throw new Error("Kalshi inventory quoting must be paper-only with lab verdict FAIL.");
}
if (kalshiToxicity.paper_only !== true || kalshiToxicity.live_orders !== false || kalshiToxicity.verdict !== "FAIL") {
  throw new Error("Kalshi toxicity-filter quoting must be paper-only with lab verdict FAIL.");
}
if (kalshiLowvol.paper_only !== true || kalshiLowvol.live_orders !== false || kalshiLowvol.verdict !== "FAIL") {
  throw new Error("Kalshi low-vol-regime quoting must be paper-only with lab verdict FAIL.");
}
if (kalshiOnesided.paper_only !== true || kalshiOnesided.live_orders !== false || kalshiOnesided.verdict !== "FAIL") {
  throw new Error("Kalshi onesided-lag-idle quoting must be paper-only with lab verdict FAIL.");
}
if (
  kalshiPairedFlatten.paper_only !== true ||
  kalshiPairedFlatten.live_orders !== false ||
  kalshiPairedFlatten.verdict !== "FAIL" ||
  kalshiPairedFlatten.n !== 556
) {
  throw new Error("Kalshi paired-flatten quoting must be paper-only with lab verdict FAIL at n=556.");
}
if (arbHolmDsr.verdict !== "UNSCORED" || arbHolmDsr.n !== 14 || arbPowerAudit.n_target !== 2854) {
  throw new Error("Arb #39/#40 overlays must pin Holm/DSR ledger n=14 UNSCORED and power-audit n80=2854.");
}
if (overlayHypotheses.length !== 93) {
  throw new Error("Finance #19–#55 overlays must contribute exactly 93 falsification rows.");
}
if (sogliaHypotheses.length !== 19) {
  throw new Error("SOGLIA FX #6–#14 overlays must contribute exactly 19 falsification rows.");
}
if (
  !holmBhLedger ||
  holmBhLedger.m !== 48 ||
  holmBhLedger.families?.[0]?.holm5 !== 9 ||
  holmBhLedger.families?.[0]?.bh5 !== 12 ||
  holmBhLedger.families?.[1]?.holm5 !== 4 ||
  holmBhLedger.families?.[1]?.bh5 !== 6 ||
  holmBhLedger.romanoWolfComputed !== false
) {
  throw new Error("Finance #23 published Holm/BH ledger must pin Discovery 9/12, Calibration 4/6, m=48, no Romano–Wolf.");
}
if (
  !romanoWolfLedger ||
  romanoWolfLedger.families?.[0]?.rw5 !== 16 ||
  romanoWolfLedger.families?.[0]?.rwScored !== 44 ||
  romanoWolfLedger.families?.[1]?.rw5 !== 1 ||
  romanoWolfLedger.families?.[1]?.rwScored !== 15 ||
  romanoWolfLedger.romanoWolfComputed !== true
) {
  throw new Error("Finance #29 published Romano–Wolf ledger must pin Discovery RW 16/44 and Calibration Kupiec RW 1/15.");
}
if (
  !academicLedger ||
  academicLedger.nPapers !== 55 ||
  academicLedger.nChallenges !== 6 ||
  academicLedger.families?.[0]?.holm5 !== 0 ||
  academicLedger.families?.[1]?.holm5 !== 1 ||
  academicLedger.romanoWolfComputed !== false
) {
  throw new Error("Finance #30 academic ledger must pin 55 papers, 6 challenges, Family A Holm 0, Family B Holm 1, no Romano–Wolf.");
}
if (
  !phase148Ledger ||
  phase148Ledger.families?.[0]?.rw5 !== 0 ||
  phase148Ledger.families?.[1]?.rw5 !== 1 ||
  phase148Ledger.families?.[2]?.rw5 !== 0 ||
  phase148Ledger.romanoWolfComputed !== true
) {
  throw new Error("Finance #32 Phase 148 ledger must pin Family A RW 0/6, B RW 1/16, C RW 0/6.");
}
if (
  !phase149Ledger ||
  phase149Ledger.families?.[0]?.rw5 !== 7 ||
  phase149Ledger.families?.[1]?.rw5 !== 1 ||
  phase149Ledger.romanoWolfComputed !== true
) {
  throw new Error("Finance #34 Phase 149 ledger must pin Family D RW 7/7 and Family E RW 1/6.");
}
if (
  !phase150Ledger ||
  phase150Ledger.grandJoint?.rw5?.[10] !== 6 ||
  phase150Ledger.grandJoint?.m !== 41 ||
  phase150Ledger.families?.[0]?.rw5 !== 12 ||
  phase150Ledger.romanoWolfComputed !== true
) {
  throw new Error("Finance #35 Phase 150 ledger must pin Family F RW 12/12 and grand joint 6/41 at b=10.");
}
if (
  !phase151Ledger ||
  phase151Ledger.families?.[0]?.rw5 !== 27 ||
  phase151Ledger.families?.[1]?.rw5 !== 1 ||
  phase151Ledger.grandJointAF?.rw5?.[10] !== 10 ||
  phase151Ledger.romanoWolfComputed !== true
) {
  throw new Error("Finance #37 Phase 151 ledger must pin Family G RW 27/27, Family H RW 1/6, and A–F joint 10/53.");
}
if (arbRound10Holm.verdict !== "UNSCORED" || arbRound10Holm.n !== 18 || arbLateOracle.verdict !== "FAIL-N") {
  throw new Error("Arb #41/#42 overlays must pin Holm ledger n=18 UNSCORED and late-oracle FAIL-N.");
}
if (kalshiRegime.verdict !== "UNSCORED" || kalshiTimestamp.verdict !== "UNSCORED") {
  throw new Error("Kalshi #12 overlays must stay UNSCORED.");
}
if (arbFundingMonitor.verdict !== "UNSCORED" || arbFundingMonitor.n !== 169) {
  throw new Error("Arb #45 funding monitor must stay UNSCORED at n=169.");
}
if (kalshiScanner.verdict !== "UNSCORED" || kalshiScanner.n !== 136536) {
  throw new Error("Kalshi #13 structural scanner must stay UNSCORED at n=136536.");
}
if (kalshiSubset.verdict !== "UNSCORED" || kalshiSubset.n !== 556) {
  throw new Error("Kalshi #14 subset grid must stay UNSCORED at n=556.");
}
if (arbEthSolMonitor.verdict !== "UNSCORED" || arbEthSolMonitor.n !== 169) {
  throw new Error("Arb #47 ETH/SOL monitor must stay UNSCORED at n=169.");
}
if (arbComplementReplay.verdict !== "UNSCORED" || arbComplementReplay.n !== 3 || arbComplementReplay.n_target !== 2854) {
  throw new Error("Arb #48 complement n80 replay must stay UNSCORED at n=3/2854.");
}
if (kalshiImmediateCross.verdict !== "FAIL" || kalshiImmediateCross.n !== 2016) {
  throw new Error("Kalshi #16 immediate-cross must be paper-only FAIL at n=2016.");
}
if (kalshiNoArbFrontier.verdict !== "PASS" || kalshiNoArbFrontier.n !== 3) {
  throw new Error("Kalshi #18 NO_ARB frontier must be paper-only PASS at n=3 snapshots.");
}
if (kalshiNearMissEvent.verdict !== "PASS" || kalshiNearMissEvent.n !== 63 || kalshiNearMissEvent.n_target !== 63) {
  throw new Error("Kalshi #19 near-miss event-time must be paper-only PASS at n=63 (path census, not FAIL-N on 80).");
}
if (kalshiMakerFillSim.verdict !== "FAIL" || kalshiMakerFillSim.n !== 586 || kalshiMakerFillSim.n_target !== 400) {
  throw new Error("Kalshi #20 maker fill-sim must be paper-only FAIL at n=586 ≥ 400.");
}
if (kalshiMatchedBinary.verdict !== "FAIL-N" || kalshiMatchedBinary.n !== 0 || kalshiMatchedBinary.n_target !== 1) {
  throw new Error("Kalshi #22 matched-binary must be paper-only FAIL-N at n=0 / n_target=1.");
}
if (
  arbClosedWindow.verdict !== "UNSCORED" ||
  arbClosedWindow.power_verdict !== "UNDERPOWERED_CLOSED_WINDOW" ||
  arbClosedWindow.n !== 3 ||
  arbClosedWindow.n_target !== 2854
) {
  throw new Error("Arb #49 closed window must stay UNSCORED UNDERPOWERED_CLOSED_WINDOW at n=3/2854.");
}
if (arbCarryBasis.verdict !== "UNSCORED" || arbCarryBasis.n !== 63 || arbCarryBasis.n_target !== 80) {
  throw new Error("Arb #51 carry/basis must stay UNSCORED at n=63/80.");
}
if (arbCarryLookback.verdict !== "FALSIFIED" || arbCarryLookback.n !== 166 || arbCarryLookback.n_target !== 80) {
  throw new Error("Arb #52 carry lookback must be FALSIFIED at n=166 ≥ 80.");
}
if (
  arbRate10x.verdict !== "FAIL-N" ||
  arbRate10x.retired !== true ||
  arbRate10x.n !== 265 ||
  arbRate10x.n_target !== 2854
) {
  throw new Error("Arb #53 10× rate look must be FAIL-N RETIRED at n=265/2854.");
}

const hypotheses = [
  ...arb.hypotheses.map(fromArb),
  fromArb(arbHolmDsr),
  fromArb(arbPowerAudit),
  fromArb(arbRound10Holm),
  fromArb(arbLateOracle),
  fromArb(arbCompHarness),
  fromArb(arbFundingMonitor),
  fromArb(arbEthSolMonitor),
  fromArb(arbComplementReplay),
  fromArb(arbClosedWindow),
  fromArb(arbCarryBasis),
  fromArb(arbCarryLookback),
  fromArb(arbRate10x),
  ...finance.hypotheses.map(fromFinance),
  ...overlayHypotheses.map(fromFinance),
  ...sogliaHypotheses.map(fromSoglia),
  fromKalshi(kalshi),
  fromKalshi(kalshiInventory),
  fromKalshi(kalshiToxicity),
  fromKalshi(kalshiLowvol),
  fromKalshi(kalshiOnesided),
  fromKalshi(kalshiPairedFlatten),
  fromKalshi(kalshiRegime),
  fromKalshi(kalshiTimestamp),
  fromKalshi(kalshiScanner),
  fromKalshi(kalshiSubset),
  fromKalshi(kalshiImmediateCross),
  fromKalshi(kalshiNoArbFrontier),
  fromKalshi(kalshiNearMissEvent),
  fromKalshi(kalshiMakerFillSim),
  fromKalshi(kalshiMatchedBinary),
].map(attachLineage);
const ids = new Set();
for (const item of hypotheses) {
  if (ids.has(item.id)) {
    throw new Error(`Duplicate falsification id ${item.id}.`);
  }
  ids.add(item.id);
}

const statusCounts = Object.fromEntries(DISPLAY_STATUSES.map((status) => [status, 0]));
for (const item of hypotheses) {
  statusCounts[item.displayStatus] += 1;
}

const ALPHA = 0.05;
const multipleTesting = {
  alpha: ALPHA,
  note: ADJUSTMENT_NOTE,
  labs: buildMultipleTesting(hypotheses, ALPHA),
  publishedLedgers: [holmBhLedger, romanoWolfLedger, academicLedger, phase148Ledger, phase149Ledger, phase150Ledger, phase151Ledger],
};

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
  updated: "2026-12-29",
  pin,
  disclaimer:
    "Pinned falsification book from Arb registry.v1.json, the finance lab registry, and the Kalshi confirmatory tape. Statuses are FALSIFIED, FAIL-N (n below the frozen n_target), UNSCORED, or PASS. PASS is a pre-registered statistical gate only. Not a trading edge. Nothing here is a live order, fund transfer, or advice.",
  statusCounts,
  multipleTesting,
  hypotheses,
};

validateRegistry(registry, schema);

const health = {
  status: "ok",
  service: "br3n-web",
  mode: "static",
  researchOnly: true,
  noTradeExecution: true,
  noLiveOrders: true,
  noLiveFetchAtRuntime: true,
  errorTrackerDsnConfigured: false,
  updated: registry.updated,
  checks: {
    staticArtifact: true,
    falsificationRegistry: true,
    paperOnly: true,
    syntheticUptime: true,
  },
  monitoring: {
    errorTrackerDsnConfigured: false,
    noSecretRequired: true,
    fallback: "session-ring+runtime-log+synthetic-uptime",
  },
  registry: {
    route: "/research/falsification.json",
    page: "/falsification.html",
    hypothesisCount: hypotheses.length,
    statusCounts,
  },
};

const survivalPath = join(root, "data/research/survival-summary.json");
const publicSurvivalPath = join(root, "public/survival-summary.json");
const survival = {
  schemaVersion: "1.0.0",
  paperResearchOnly: true,
  notATradingEdge: true,
  updated: registry.updated,
  tested: hypotheses.length,
  scored: hypotheses.length - statusCounts.UNSCORED,
  statusCounts: { ...statusCounts },
  conservativeHolm: 0,
  conservativeBh: 0,
  publishedRwGrandJointAE: {
    survivors: GRAND_JOINT_RW.grandJoint.rw5[10],
    m: GRAND_JOINT_RW.grandJoint.m,
  },
  publishedRwGrandJointAF: {
    survivors: GRAND_JOINT_RW.grandJointAF.rw5[10],
    m: GRAND_JOINT_RW.grandJointAF.m,
  },
  genuineNullPublished: GRAND_JOINT_RW.power.genuineNullPublished,
  genuineNullNote:
    "SOGLIA FX #7 only (2 cells). Family C 24/24, 36/36, and 72/72 genuine_null labels stay out of grand-joint.",
};

const serialized = `${JSON.stringify(registry, null, 2)}\n`;
const healthSerialized = `${JSON.stringify(health, null, 2)}\n`;
const survivalSerialized = `${JSON.stringify(survival, null, 2)}\n`;

if (check) {
  const existing = await readFile(outPath, "utf8");
  const existingHealth = await readFile(healthPath, "utf8");
  const existingSurvival = await readFile(survivalPath, "utf8");
  const existingPublicSurvival = await readFile(publicSurvivalPath, "utf8");
  if (existing !== serialized) {
    throw new Error("data/research/falsification.json is out of date. Run: node scripts/build-falsification-registry.mjs");
  }
  if (existingHealth !== healthSerialized) {
    throw new Error("public/health.json is out of date. Run: node scripts/build-falsification-registry.mjs");
  }
  if (existingSurvival !== survivalSerialized || existingPublicSurvival !== survivalSerialized) {
    throw new Error("survival-summary.json is out of date. Run: node scripts/build-falsification-registry.mjs");
  }
  console.log(
    `Falsification registry check passed (${hypotheses.length} hypotheses: ${formatCounts(statusCounts)}).`,
  );
} else {
  await writeFile(outPath, serialized);
  await writeFile(healthPath, healthSerialized);
  await writeFile(survivalPath, survivalSerialized);
  await writeFile(publicSurvivalPath, survivalSerialized);
  console.log(`Wrote ${outPath} (${hypotheses.length} hypotheses: ${formatCounts(statusCounts)}).`);
  console.log(`Wrote ${healthPath} (DSN-free registry health).`);
  console.log(`Wrote ${survivalPath} (cross-lab survival counts).`);
}

async function readJson(relativePath) {
  return JSON.parse(await readFile(join(vendorRoot, relativePath), "utf8"));
}

function fromKalshi(item) {
  const displayStatus = displayStatusFromSample(item.verdict, item.n, item.n_target);
  return {
    id: item.id,
    title: item.title ?? item.name,
    lab: "bfi-kalshi-mm",
    prUrl: item.pr_url ?? null,
    prLabel: item.pr ? `bfi-kalshi-mm#${item.pr}` : null,
    displayStatus,
    labVerdict: item.verdict,
    hypothesis: item.hypothesis ?? item.name,
    holdout: formatHoldout(item.holdout),
    n: item.n,
    nTarget: item.n_target,
    registrationHash: item.freeze_hash
      ? `sha256:${item.freeze_hash}`
      : item.spec_hash
        ? `sha256:${item.spec_hash}`
        : item.sha
          ? `sha256:${item.sha}`
          : null,
    sourceSha: item.sha ?? null,
    methods: item.methods ?? [],
    metrics: [
      {
        label: "Effect",
        value: formatEffect(item.effect, item.effect_unit),
        detail: item.effect_unit ?? "",
      },
      {
        label: "n / n_target",
        value: formatSample(item.n, item.n_target),
        detail: "confirmatory tape; second holdout sealed",
      },
      {
        label: "95% CI",
        value: formatCi(item.ci, item.effect_unit),
        detail: "after fees per $100 notional",
      },
    ],
    verdict: kalshiVerdictCopy(item, displayStatus),
    note: item.holdout?.note ?? "",
    ...(item.unmergedStacked === true ? { unmergedStacked: true } : {}),
    ...auditFields(item),
  };
}

function fromArb(item) {
  const displayStatus = displayStatusFromSample(item.verdict, item.n, item.n_target);
  const holdout = formatHoldout(item.holdout);
  const metrics = [
    {
      label: "Effect",
      value: formatEffect(item.effect, item.effect_unit),
      detail: item.effect_unit ?? "",
    },
    {
      label: "n / n_target",
      value: formatSample(item.n, item.n_target),
      detail: displayStatus === "FAIL-N" ? "below frozen n_target" : "frozen sample gate",
    },
    {
      label: "95% CI",
      value: formatCi(item.ci, item.effect_unit),
      detail: item.mde == null ? "no MDE" : `MDE ${formatNumber(item.mde)}`,
    },
  ];
  return {
    id: item.id,
    title: item.name,
    lab: "bfi-arbitrage",
    prUrl: item.pr_url ?? null,
    prLabel: item.pr ? `bfi-arbitrage#${item.pr}` : null,
    displayStatus,
    labVerdict: item.verdict,
    hypothesis: item.name,
    holdout,
    n: item.n,
    nTarget: item.n_target,
    registrationHash: item.freeze_hash
      ? `sha256:${item.freeze_hash}`
      : item.spec_hash
        ? `sha256:${item.spec_hash}`
        : item.sha
          ? `sha256:${item.sha}`
          : null,
    sourceSha: item.sha ?? null,
    methods: item.methods ?? [],
    metrics,
    verdict: arbVerdictCopy(item, displayStatus),
    note: item.holdout?.note ?? "",
    ...(item.unmergedStacked === true ? { unmergedStacked: true } : {}),
    ...auditFields(item),
  };
}

function fromSoglia(item) {
  const mapped = fromFinance(item);
  return {
    ...mapped,
    lab: "bfi-finance-agents",
    prUrl: item.pr ? `https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/${item.pr}` : null,
    prLabel: item.pr ? `bfi-finance-agents#${item.pr}` : null,
  };
}

function fromFinance(item) {
  const result = item.result ?? {};
  const n = result.n ?? item.n ?? null;
  const displayStatus = displayStatusFromSample(result.verdict, n, item.n_target ?? null);
  const specHash = item.spec_hash ?? null;
  const sourceSha = item.sha ?? null;
  const registrationHash = specHash ? `sha256:${specHash}` : sourceSha ? `sha256:${sourceSha}` : null;
  const metrics = [
    {
      label: "Effect",
      value: formatEffect(result.effect, result.effect_unit),
      detail: result.effect_unit ?? "",
    },
    {
      label: "n",
      value: n == null ? "—" : Number(n).toLocaleString("en-US"),
      detail: "Source: ECB statistics",
    },
    {
      label: "Registration",
      value: item.registration ?? "unspecified",
      detail: specHash ? `sha256:${specHash.slice(0, 12)}…` : sourceSha ? `commit ${sourceSha.slice(0, 12)}` : "no spec hash",
    },
  ];
  return {
    id: item.id,
    title: item.title,
    lab: "bfi-finance-lab",
    prUrl: item.pr ? `https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/${item.pr}` : null,
    prLabel: item.pr ? `bfi-finance-lab#${item.pr}` : null,
    displayStatus,
    labVerdict: result.labVerdict ?? result.verdict,
    hypothesis: item.hypothesis,
    holdout: item.holdout ?? "Development origins 1–108; origin 109 frozen. Source: ECB statistics.",
    n,
    nTarget: item.n_target ?? null,
    registrationHash,
    sourceSha,
    methods: item.methods ?? [],
    registration: item.registration ?? null,
    ...(item.unmergedStacked === true ? { unmergedStacked: true } : {}),
    metrics,
    verdict: financeVerdictCopy(item, displayStatus),
    note: result.note ?? "",
    predecessorId: item.predecessorId ?? null,
    verifyCommand: item.verifyCommand ?? null,
    ...auditFields(item),
  };
}

function auditFields(item) {
  return {
    hashChainStatus: item.hash_chain ?? "n/a",
    hashChainArtifacts: item.hash_chain_artifacts ?? null,
    independentVerifierCount: item.independent_verifier_count ?? 1,
    sealedHoldout: item.sealed_holdout === true,
    ...(item.power_verdict ? { powerVerdict: item.power_verdict } : {}),
    ...(item.n80 != null ? { n80: item.n80 } : {}),
    ...(item.retired === true ? { retired: true } : {}),
    ...(item.spec_commit ? { specCommit: item.spec_commit } : {}),
    ...(item.scoring_commit ? { scoringCommit: item.scoring_commit } : {}),
    ...(item.spec_hash_fallback ? { specHashFallback: item.spec_hash_fallback } : {}),
    ...(item.amendment_hash ? { amendmentHash: `sha256:${item.amendment_hash}` } : {}),
  };
}

function displayStatusFromSample(verdict, n, nTarget) {
  if (verdict === "UNSCORED" || verdict === "PRE-REG" || verdict === "pre_registered_unscored") {
    return "UNSCORED";
  }
  if (n != null && nTarget != null && n < nTarget) {
    return "FAIL-N";
  }
  if (verdict === "FAIL") {
    return "FALSIFIED";
  }
  if (DISPLAY_STATUSES.includes(verdict)) {
    return verdict;
  }
  throw new Error(`Unsupported lab verdict ${verdict}.`);
}

function kalshiVerdictCopy(item, displayStatus) {
  const ci = formatCi(item.ci, item.effect_unit);
  if (displayStatus === "UNSCORED") {
    return `UNSCORED. n=${item.n} confirmatory tape; after-fee 95% CI ${ci} / $100. Second holdout sealed. Not a confirmatory claim. Not a trading edge.`;
  }
  if (displayStatus === "FAIL-N") {
    return arbVerdictCopy(item, displayStatus);
  }
  if (displayStatus === "PASS") {
    return arbVerdictCopy(item, displayStatus);
  }
  return `FALSIFIED. Lab verdict ${item.verdict}. After-fee 95% CI ${ci}. Not a trading edge.`;
}

function arbVerdictCopy(item, displayStatus) {
  if (displayStatus === "FAIL-N") {
    const retired = item.retired === true ? " Complement-arb RETIRED." : "";
    return `FAIL-N.${retired} n=${item.n} missed the frozen n_target=${item.n_target}. Lab verdict ${item.verdict} is not promoted. Not a trading edge.`;
  }
  if (displayStatus === "UNSCORED") {
    const power = item.power_verdict ? ` Power verdict ${item.power_verdict}.` : "";
    return `UNSCORED.${power} n=${item.n}/${item.n_target ?? "—"}. Not a trading edge.`;
  }
  if (displayStatus === "PASS") {
    return "PASS of a pre-registered statistical gate only. Evidence advancement is not a trading edge.";
  }
  return `FALSIFIED. Holdout did not clear the frozen gates. Effect ${formatEffect(item.effect, item.effect_unit)}. Not a trading edge.`;
}

function financeVerdictCopy(item, displayStatus) {
  const note = item.result?.note ? ` ${item.result.note}` : "";
  if (displayStatus === "PASS") {
    return `PASS of a pre-registered statistical gate only.${note} Evidence advancement denied. Not a trading edge.`;
  }
  if (displayStatus === "UNSCORED") {
    if (item.registration === "pre_registered_unscored" || item.result?.labVerdict === "pre_registered_unscored") {
      return `PRE-REG. Sealed future window; not scored.${note} Not a trading edge.`;
    }
    return "UNSCORED. No holdout score has been published yet. Not a trading edge.";
  }
  if (displayStatus === "FAIL-N") {
    return `FAIL-N. Sample is below the frozen n_target.${note} Not a trading edge.`;
  }
  return `FALSIFIED.${note} Not a trading edge.`;
}

function formatHoldout(holdout) {
  if (!holdout) {
    return "No holdout window published.";
  }
  if (typeof holdout === "string") {
    return holdout;
  }
  if (!holdout.start && !holdout.end && holdout.note) {
    return holdout.note;
  }
  const start = holdout.start ?? "unspecified";
  const end = holdout.end ?? "unspecified";
  const note = holdout.note ? `; ${holdout.note}` : "";
  return `${start} → ${end} (${holdout.timezone ?? "UTC"})${note}`;
}

function formatSample(n, nTarget) {
  if (n == null && nTarget == null) {
    return "—";
  }
  if (n == null) {
    return `— / ${nTarget}`;
  }
  if (nTarget == null) {
    return Number(n).toLocaleString("en-US");
  }
  return `${Number(n).toLocaleString("en-US")} / ${Number(nTarget).toLocaleString("en-US")}`;
}

function formatEffect(effect, unit) {
  if (effect == null) {
    return "—";
  }
  if (typeof effect === "boolean") {
    return effect ? "true" : "false";
  }
  if (unit === "usd_per_100_contracts") {
    const sign = effect < 0 ? "−" : "";
    return `${sign}$${Math.abs(effect).toFixed(2)} / 100 contracts`;
  }
  if (unit === "bps_of_notional") {
    const sign = effect < 0 ? "−" : "";
    return `${sign}${Math.abs(effect).toFixed(2)} bps`;
  }
  if (typeof effect === "number") {
    return formatNumber(effect);
  }
  return String(effect);
}

function formatCi(ci, unit) {
  if (!Array.isArray(ci) || ci.length !== 2 || ci[0] == null || ci[1] == null) {
    return "—";
  }
  return `[${formatEffect(ci[0], unit)}, ${formatEffect(ci[1], unit)}]`;
}

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return "—";
  }
  const abs = Math.abs(value);
  const digits = abs >= 1 ? 4 : 8;
  const sign = value < 0 ? "−" : "";
  return `${sign}${abs.toFixed(digits)}`;
}

function buildMultipleTesting(items, alpha) {
  const byLab = new Map();
  for (const item of items) {
    const current = byLab.get(item.lab) ?? { lab: item.lab, testsRun: 0, passCount: 0 };
    current.testsRun += 1;
    if (item.displayStatus === "PASS") {
      current.passCount += 1;
    }
    byLab.set(item.lab, current);
  }
  return [...byLab.values()].map((lab) => {
    const family = items.filter((item) => item.lab === lab.lab && item.displayStatus !== "UNSCORED");
    const tests = conservativeTests(family, alpha);
    const holmPassCount = holmRejectCount(tests, alpha);
    const bhFdrPassCount = bhRejectCount(tests, alpha);
    return {
      ...lab,
      alpha,
      expectedFalsePositives: Number((lab.testsRun * alpha).toFixed(2)),
      scoredTests: family.length,
      rawPassRate: rate(lab.passCount, lab.testsRun),
      holmPassCount,
      holmPassRate: rate(holmPassCount, lab.testsRun),
      bhFdrPassCount,
      bhFdrPassRate: rate(bhFdrPassCount, lab.testsRun),
      holmAlpha: family.length ? Number((alpha / family.length).toFixed(6)) : alpha,
    };
  });
}

function formatCounts(counts) {
  return DISPLAY_STATUSES.map((status) => `${status} ${counts[status]}`).join(", ");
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
    !labs.has("bfi-kalshi-mm") ||
    !labs.has("bfi-finance-agents")
  ) {
    throw new Error("PIN.json must name pinned arb, finance, Hodge, Kalshi, and SOGLIA lab SHAs.");
  }
}

function validateRegistry(doc, schemaDoc) {
  for (const key of schemaDoc.required) {
    if (!(key in doc)) {
      throw new Error(`Falsification registry is missing required schema field ${key}.`);
    }
  }
  for (const [key, spec] of Object.entries(schemaDoc.properties)) {
    if (spec.const !== undefined && doc[key] !== spec.const) {
      throw new Error(`Falsification registry ${key} must equal ${spec.const}.`);
    }
  }
  if (!doc.paperResearchOnly || !doc.noLiveFetchAtRuntime || !doc.notATradingEdge) {
    throw new Error("Canonical falsification registry must stay paper-only with no live fetch.");
  }
  if (!Array.isArray(doc.hypotheses) || doc.hypotheses.length < 43) {
    throw new Error("Canonical falsification registry must include Hodge #42, finance #18, Arb #38, and Kalshi #10.");
  }
  const required = schemaDoc.properties.hypotheses.items.required;
  const counts = { FALSIFIED: 0, "FAIL-N": 0, UNSCORED: 0, PASS: 0 };
  for (const item of doc.hypotheses) {
    for (const key of required) {
      if (item[key] == null || item[key] === "") {
        throw new Error(`Hypothesis ${item.id ?? "?"} is missing ${key}.`);
      }
    }
    if (!DISPLAY_STATUSES.includes(item.displayStatus)) {
      throw new Error(`Hypothesis ${item.id} has invalid displayStatus.`);
    }
    counts[item.displayStatus] += 1;
    if (/trading edge/i.test(item.verdict) && !/not a trading edge/i.test(item.verdict)) {
      throw new Error(`Hypothesis ${item.id} must not claim a trading edge.`);
    }
  }
  for (const status of DISPLAY_STATUSES) {
    if (doc.statusCounts[status] !== counts[status]) {
      throw new Error(`statusCounts.${status} does not match hypothesis rows.`);
    }
  }
  if (counts["FAIL-N"] < 8 || counts.UNSCORED < 3 || counts.PASS < 8 || counts.FALSIFIED < 24) {
    throw new Error("Expected at least FALSIFIED 24, FAIL-N 8, UNSCORED 3, PASS 8.");
  }
  if (!doc.multipleTesting || doc.multipleTesting.alpha !== 0.05 || !Array.isArray(doc.multipleTesting.labs)) {
    throw new Error("Falsification registry must publish a per-lab multiple-testing panel at α=0.05.");
  }
  const ledger = doc.multipleTesting.publishedLedgers?.[0];
  if (
    !ledger ||
    ledger.m !== 48 ||
    ledger.families?.[0]?.holm5 !== 9 ||
    ledger.families?.[0]?.bh5 !== 12 ||
    ledger.families?.[1]?.holm5 !== 4 ||
    ledger.families?.[1]?.bh5 !== 6
  ) {
    throw new Error("Falsification registry must publish the Finance #23 Holm/BH ledger exactly.");
  }
  const rwLedger = doc.multipleTesting.publishedLedgers?.find((item) => item.sourcePr === 29);
  if (
    !rwLedger ||
    rwLedger.families?.[0]?.rw5 !== 16 ||
    rwLedger.families?.[0]?.rwScored !== 44 ||
    rwLedger.families?.[1]?.rw5 !== 1 ||
    rwLedger.families?.[1]?.rwScored !== 15
  ) {
    throw new Error("Falsification registry must publish the Finance #29 Romano–Wolf 16/44 and 1/15 counts exactly.");
  }
  const expectedPass = doc.multipleTesting.labs.reduce((sum, lab) => sum + lab.passCount, 0);
  if (expectedPass !== counts.PASS) {
    throw new Error("multipleTesting PASS counts must match statusCounts.PASS.");
  }
  for (const lab of doc.multipleTesting.labs) {
    const expected = Number((lab.testsRun * doc.multipleTesting.alpha).toFixed(2));
    if (lab.expectedFalsePositives !== expected) {
      throw new Error(`${lab.lab} expectedFalsePositives must equal testsRun × α.`);
    }
    if (lab.holmPassCount == null || lab.bhFdrPassCount == null || lab.rawPassRate == null) {
      throw new Error(`${lab.lab} must publish Holm and BH FDR pass rates.`);
    }
  }
}
