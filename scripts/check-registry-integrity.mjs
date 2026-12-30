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
  "bfi-finance-lab": { pr: 55, sha: "19fa888c66c580558dca2c6ddb89d495e73f2d03" },
  "hodge-research": { pr: 81, sha: "335f60a5b2103eee055217c9c22fc9a5abea0f32" },
  "bfi-kalshi-mm": { pr: 22, sha: "7e23e292ea86f31ec11ae7bd66bd0fbebe1915e2" },
  "bfi-arbitrage": { pr: 53, sha: "97db89f73661a0e755c9f4cf7bfd70bc49177299" },
  "bfi-finance-agents": { pr: 14, sha: "598e3fc7eb0bbdf4346648dfa4706da0007ac589" },
};

const EXPECTED_SPECS = {
  "fx-lmw-fm-gmm-v1": "sha256:206bbc4e613fd3b53a98c567f15ef2edab2fdeb7504571cbb73b68971dc40800",
  "kalshi-poly-matched-binary-cross-venue-v1": "sha256:275808ab81bea81f7e42afe6b000b1457cbfa05614cba2cc1004729ac466cd79",
  "pm-structural-identity-rate10x-v1": "sha256:25add35b8fa5f71b453d428299b6a848f7cc8693907549a54a6759149387ee61",
  "deribit-hl-carry-basis-lookback-2024-v1": "sha256:59eacdc99c8b4ca9057e24fecc903eb1a9959b95075dc13035f97a9cb12ad230",
  "soglia-fx-horizon-median-curve-v1": "sha256:79c9b208ee0c23fe389d1ef7b3ff9057674917b6212921d6f3984d223988a2a0",
};

const FALLBACK_ALLOWED = new Set(["commit-sha"]);
const VERDICT_ENUM = new Set(["PASS", "FALSIFIED", "FAIL-N", "UNSCORED"]);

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
  if (source.paper_only === false || source.live_orders === true) {
    fail(`${source.lab} pin must stay paper-only`);
  }
  for (const overlay of source.overlays ?? []) {
    if (!SHA_RE.test(overlay.sha ?? "")) {
      fail(`${source.lab} overlay ${overlay.prUrl ?? overlay.sha} sha is not 40-hex`);
    }
    if (overlay.specHashFallback && !FALLBACK_ALLOWED.has(overlay.specHashFallback)) {
      fail(`${source.lab} overlay ${overlay.prUrl} specHashFallback ${overlay.specHashFallback} is not an allowed tag`);
    }
    if (overlay.specHash && !HASH_RE.test(overlay.specHash) && !SPEC_RE.test(String(overlay.specHash).replace(/^sha256:/, ""))) {
      fail(`${source.lab} overlay ${overlay.prUrl} specHash is not well-formed`);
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
  if (item.specHashFallback && !FALLBACK_ALLOWED.has(item.specHashFallback)) {
    fail(`${item.id} specHashFallback ${item.specHashFallback} is not an allowed tag`);
  }
  if (item.displayStatus && !VERDICT_ENUM.has(item.displayStatus) && item.lab !== "hodge-research") {
    fail(`${item.id} displayStatus is not an honest verdict enum`);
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
const rate10x = falsification.hypotheses.find((item) => item.id === "pm-structural-identity-rate10x-v1");
if (rate10x?.displayStatus !== "FAIL-N" || rate10x?.retired !== true) {
  fail("arb #53 must stay FAIL-N RETIRED");
}
const matchedBinary = falsification.hypotheses.find((item) => item.id === "kalshi-poly-matched-binary-cross-venue-v1");
if (matchedBinary?.displayStatus !== "FAIL-N" || matchedBinary?.n !== 0) {
  fail("Kalshi #22 must stay FAIL-N at identity n=0");
}
const lmw = falsification.hypotheses.find((item) => item.id === "fx-lmw-fm-gmm-v1");
if (lmw?.displayStatus !== "FALSIFIED") {
  fail("Finance #54 LMW FM/GMM must stay FALSIFIED");
}
const hodge617 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-617-lefschetz");
if (!hodge617 || /unrestricted Hodge remains open/i.test(hodge617.verdict) === false) {
  fail("Hodge #81 must keep unrestricted Hodge open");
}
if (/MW=0 is not claimed/i.test(hodge617?.verdict ?? "") === false && /Disc-64 MW=0 is not claimed/i.test(hodge617?.verdict ?? "") === false) {
  fail("Hodge #81 must not claim disc-64 MW=0");
}

if (survival.genuineNullPublished !== 2) {
  fail("genuine_null published must stay 2");
}

if (dashboardSummary.freshnessTips?.finance !== 55 || dashboardSummary.freshnessTips?.hodge !== 81) {
  fail("dashboard-registry-summary freshness tips drifted");
}
if (dashboardSummary.freshnessTips?.kalshi !== 22 || dashboardSummary.freshnessTips?.arb !== 53 || dashboardSummary.freshnessTips?.soglia !== 14) {
  fail("dashboard-registry-summary freshness tips must pin Kalshi #22, arb #53, and SOGLIA #14");
}
if (JSON.stringify(dashboardSummary) !== JSON.stringify(publicDashboardSummary)) {
  fail("public/dashboard-registry-summary.json drifted from data/research");
}
if (dashboardSummary.research !== hypotheses.hypotheses.length || dashboardSummary.falsification !== falsification.hypotheses.length) {
  fail("dashboard-registry-summary counts drifted from the books");
}

if (crossRepo.count !== 7) {
  fail("cross-repo-audit must pin seven Round 20 lab PRs");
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
  if (!pinRow.specPublished && pinRow.specHashFallback !== "commit-sha") {
    fail(`cross-repo ${pinRow.lab}#${pinRow.pr} needs a published spec or commit-sha fallback`);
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
