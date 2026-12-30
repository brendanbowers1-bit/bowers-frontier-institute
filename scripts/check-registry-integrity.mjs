import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SHA_RE = /^[0-9a-f]{40}$/;
const HASH_RE = /^sha256:[0-9a-f]{40,64}$/;
const SPEC_RE = /^[0-9a-f]{64}$/;
const failures = [];
const fail = (message) => failures.push(message);

const EXPECTED_TIPS = {
  "bfi-finance-lab": { pr: 53, sha: "86937d49c4b2277e4a2d183ec84bb3147d823276" },
  "hodge-research": { pr: 79, sha: "0a41b3d1a7b54b9a2ad4798659c00ddf1c5c0762" },
  "bfi-kalshi-mm": { pr: 20, sha: "d72b9083125a80013ac42e96360b82ddb7e199c9" },
  "bfi-arbitrage": { pr: 51, sha: "daf854accf2d55eaf3062209799c6c9a1d5d82f3" },
  "bfi-finance-agents": { pr: 13, sha: "455c179ef5da1ce040f1768048ce8b2933628e48" },
};

const EXPECTED_SPECS = {
  "fx-ppp-nfci-span-v1": "sha256:f865426d78821723b3850252e2eb204cd29420719449a1a3812b186a4b267474",
  "kalshi-near-miss-event-time-v1": "sha256:5d64ecc0f82f3dd5e9ceed7941ea4b017342bbb704ea6715a041ef87066c5cac",
  "kalshi-maker-queue-adverse-fill-sim-v1": "sha256:ea9d84c4d83be216a868b97282a9910aad728613e50fce401834c885011452c4",
  "pm-complement-closed-window-v1": "sha256:25add35b8fa5f71b453d428299b6a848f7cc8693907549a54a6759149387ee61",
  "deribit-hl-carry-basis-after-cost-v1": "sha256:59eacdc99c8b4ca9057e24fecc903eb1a9959b95075dc13035f97a9cb12ad230",
  "soglia-fx-median60-har-v1": "sha256:ce15119826daedf88ae5076da40119fdb9260251ab55f4e6c1973e95a357b46d",
};

const pin = JSON.parse(await readFile(join(root, "vendor/labs/PIN.json"), "utf8"));
const falsification = JSON.parse(await readFile(join(root, "data/research/falsification.json"), "utf8"));
const hypotheses = JSON.parse(await readFile(join(root, "data/research/hypotheses.json"), "utf8"));
const survival = JSON.parse(await readFile(join(root, "data/research/survival-summary.json"), "utf8"));
const crossRepo = JSON.parse(await readFile(join(root, "data/research/cross-repo-audit.json"), "utf8"));
const powerAudit = JSON.parse(await readFile(join(root, "data/research/power-audit-ledger.json"), "utf8"));
const dashboardSummary = JSON.parse(await readFile(join(root, "data/research/dashboard-registry-summary.json"), "utf8"));
const publicDashboardSummary = JSON.parse(await readFile(join(root, "public/dashboard-registry-summary.json"), "utf8"));

if (pin.paperResearchOnly !== true || pin.noLiveFetchAtRuntime !== true || pin.noExchangeApiKeys !== true) {
  fail("PIN.json must stay paper-only with no live fetch and no exchange API keys");
}

const finance = pin.sources.find((source) => source.lab === "bfi-finance-lab");
if (!finance?.registryPrUrl?.endsWith("/pull/23")) {
  fail("Finance registryPrUrl must stay #23");
}
const hodge = pin.sources.find((source) => source.lab === "hodge-research");
if (hodge?.freshness?.requireMerged !== true) {
  fail("Hodge freshness requireMerged must stay true");
}

for (const source of pin.sources) {
  if (source.sha && !SHA_RE.test(source.sha)) {
    fail(`${source.lab} base sha is not 40-hex`);
  }
  for (const overlay of source.overlays ?? []) {
    if (!SHA_RE.test(overlay.sha ?? "")) {
      fail(`${source.lab} overlay ${overlay.prUrl ?? overlay.sha} sha is not 40-hex`);
    }
  }
}

for (const [lab, expected] of Object.entries(EXPECTED_TIPS)) {
  const source = pin.sources.find((item) => item.lab === lab);
  const overlay = (source?.overlays ?? []).find((item) => item.prUrl?.endsWith(`/pull/${expected.pr}`));
  if (!overlay || overlay.sha !== expected.sha) {
    fail(`${lab} freshness tip #${expected.pr} must pin SHA ${expected.sha.slice(0, 8)}`);
  }
}

for (const item of [...falsification.hypotheses, ...hypotheses.hypotheses]) {
  if (item.registrationHash && !HASH_RE.test(item.registrationHash)) {
    fail(`${item.id} registrationHash is not sha256:40-64 hex`);
  }
  if (item.sourceSha && !SHA_RE.test(item.sourceSha)) {
    fail(`${item.id} sourceSha is not 40-hex`);
  }
}

for (const [id, spec] of Object.entries(EXPECTED_SPECS)) {
  const row = falsification.hypotheses.find((item) => item.id === id);
  if (!row || row.registrationHash !== spec) {
    fail(`${id} must pin published spec ${spec}`);
  }
}

const closed = falsification.hypotheses.find((item) => item.id === "pm-complement-closed-window-v1");
if (closed?.displayStatus !== "UNSCORED" || closed?.powerVerdict !== "UNDERPOWERED_CLOSED_WINDOW") {
  fail("arb #49 must stay UNSCORED with powerVerdict UNDERPOWERED_CLOSED_WINDOW");
}
const fillSim = falsification.hypotheses.find((item) => item.id === "kalshi-maker-queue-adverse-fill-sim-v1");
if (fillSim?.displayStatus !== "FALSIFIED" || fillSim?.labVerdict !== "FAIL") {
  fail("Kalshi #20 FAIL must map to FALSIFIED");
}
const hodge616 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-616-lmhs");
if (!hodge616 || /unrestricted Hodge remains open/i.test(hodge616.verdict) === false) {
  fail("Hodge #79 must keep unrestricted Hodge open");
}

if (survival.genuineNullPublished !== 2) {
  fail("genuine_null published must stay 2");
}

if (dashboardSummary.freshnessTips?.finance !== 53 || dashboardSummary.freshnessTips?.hodge !== 79) {
  fail("dashboard-registry-summary freshness tips drifted");
}
if (JSON.stringify(dashboardSummary) !== JSON.stringify(publicDashboardSummary)) {
  fail("public/dashboard-registry-summary.json drifted from data/research");
}
if (dashboardSummary.research !== hypotheses.hypotheses.length || dashboardSummary.falsification !== falsification.hypotheses.length) {
  fail("dashboard-registry-summary counts drifted from the books");
}

if (crossRepo.count !== 8) {
  fail("cross-repo-audit must pin eight Round 19 lab PRs");
}
if (powerAudit.count !== 8) {
  fail("power-audit-ledger must pin eight honest miss rows");
}
for (const row of powerAudit.rows ?? []) {
  if (row.specHash && !HASH_RE.test(row.specHash)) {
    fail(`power-audit ${row.id} specHash is not well-formed`);
  }
  if (!row.paperOnly || !row.notATradingEdge) {
    fail(`power-audit ${row.id} must stay paper-only`);
  }
}

for (const pinRow of crossRepo.pins ?? []) {
  if (!SHA_RE.test(pinRow.sha ?? "")) {
    fail(`cross-repo ${pinRow.lab}#${pinRow.pr} sha is not 40-hex`);
  }
  if (pinRow.specHash && !HASH_RE.test(pinRow.specHash)) {
    fail(`cross-repo ${pinRow.lab}#${pinRow.pr} specHash is not well-formed`);
  }
  const specBody = String(pinRow.specHash ?? "").replace(/^sha256:/, "");
  if (pinRow.specPublished && !SPEC_RE.test(specBody)) {
    fail(`cross-repo ${pinRow.lab}#${pinRow.pr} published spec must be 64-hex`);
  }
}

if (failures.length > 0) {
  console.error("Registry integrity / freshness check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(
  `Registry integrity passed (research ${hypotheses.hypotheses.length}, falsification ${falsification.hypotheses.length}; tips finance#${EXPECTED_TIPS["bfi-finance-lab"].pr} Hodge#${EXPECTED_TIPS["hodge-research"].pr} Kalshi#${EXPECTED_TIPS["bfi-kalshi-mm"].pr} arb#${EXPECTED_TIPS["bfi-arbitrage"].pr} SOGLIA#${EXPECTED_TIPS["bfi-finance-agents"].pr}).`,
);
