import { spawnSync } from "node:child_process";
import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join } from "node:path";

const DISPLAY = ["PASS", "FALSIFIED", "FAIL-N", "UNSCORED"];
const PR_RE = /^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/[0-9]+$/;
const SHA_RE = /^[0-9a-f]{40}$/;
const HASH_RE = /^sha256:[0-9a-f]{40,64}$/;
const failures = [];
const fail = (message) => failures.push(message);

const hypotheses = JSON.parse(await readFile("data/research/hypotheses.json", "utf8"));
const falsification = JSON.parse(await readFile("data/research/falsification.json", "utf8"));
const health = JSON.parse(await readFile("public/health.json", "utf8"));
const registry = JSON.parse(await readFile("public/registry.json", "utf8"));
const researchSchema = JSON.parse(await readFile("schemas/research-hypotheses.schema.json", "utf8"));
const falsificationSchema = JSON.parse(await readFile("schemas/falsification-registry.schema.json", "utf8"));
const publicSchema = JSON.parse(await readFile("schemas/public-registry.schema.json", "utf8"));
const csv = await readFile("public/registry.csv", "utf8");
const atom = await readFile("public/feed.xml", "utf8");
const survival = JSON.parse(await readFile("data/research/survival-summary.json", "utf8"));
const publicSurvival = JSON.parse(await readFile("public/survival-summary.json", "utf8"));
const replication = JSON.parse(await readFile("public/replication-manifest.json", "utf8"));
const replicationCsv = await readFile("public/replication-manifest.csv", "utf8");

assertConst(hypotheses, researchSchema, "research hypotheses");
assertConst(falsification, falsificationSchema, "falsification registry");
assertConst(registry, publicSchema, "public registry");

const researchIds = new Set();
for (const item of hypotheses.hypotheses ?? []) {
  assertRequired(item, researchSchema.properties.hypotheses.items.required, `research ${item.id ?? "?"}`);
  if (researchIds.has(item.id)) {
    fail(`duplicate research id ${item.id}`);
  }
  researchIds.add(item.id);
  if (item.n != null && !(item.n > 0)) {
    fail(`research ${item.id} n must be > 0`);
  }
}

const falsificationIds = new Set();
const statusCounts = { FALSIFIED: 0, "FAIL-N": 0, UNSCORED: 0, PASS: 0 };
for (const item of falsification.hypotheses ?? []) {
  assertRequired(item, falsificationSchema.properties.hypotheses.items.required, `falsification ${item.id ?? "?"}`);
  if (falsificationIds.has(item.id)) {
    fail(`duplicate falsification id ${item.id}`);
  }
  falsificationIds.add(item.id);
  if (!DISPLAY.includes(item.displayStatus)) {
    fail(`falsification ${item.id} has invalid displayStatus ${item.displayStatus}`);
  }
  statusCounts[item.displayStatus] += 1;
  if (item.prUrl && !PR_RE.test(item.prUrl)) {
    fail(`falsification ${item.id} prUrl is not a GitHub pull URL`);
  }
  if (item.sourceSha && !SHA_RE.test(item.sourceSha)) {
    fail(`falsification ${item.id} sourceSha is not 40-hex`);
  }
  if (item.registrationHash && !HASH_RE.test(item.registrationHash)) {
    fail(`falsification ${item.id} registrationHash is not sha256:40-64 hex`);
  }
}

for (const status of DISPLAY) {
  if (falsification.statusCounts?.[status] !== statusCounts[status]) {
    fail(`statusCounts.${status} drifted from rows (${falsification.statusCounts?.[status]} vs ${statusCounts[status]})`);
  }
  if (health.registry?.statusCounts?.[status] !== statusCounts[status]) {
    fail(`health.json statusCounts.${status} drifted from the falsification book`);
  }
  if (registry.counts?.statusCounts?.[status] !== statusCounts[status]) {
    fail(`public registry statusCounts.${status} drifted from the falsification book`);
  }
}

if (health.registry?.hypothesisCount !== falsification.hypotheses.length) {
  fail("health.json hypothesisCount drifted from the falsification book");
}
if (registry.counts.research !== hypotheses.hypotheses.length || registry.research.length !== hypotheses.hypotheses.length) {
  fail("public registry research count drifted");
}
if (registry.counts.falsification !== falsification.hypotheses.length || registry.falsification.length !== falsification.hypotheses.length) {
  fail("public registry falsification count drifted");
}

const csvRows = csv.trim().split("\n").slice(1).filter(Boolean);
const expectedExport = hypotheses.hypotheses.length + falsification.hypotheses.length;
if (csvRows.length !== expectedExport) {
  fail(`registry.csv has ${csvRows.length} data rows, expected ${expectedExport}`);
}
const atomEntries = [...atom.matchAll(/<entry>/g)].length;
if (atomEntries !== expectedExport) {
  fail(`feed.xml has ${atomEntries} entries, expected ${expectedExport}`);
}

if (survival.tested !== falsification.hypotheses.length || publicSurvival.tested !== falsification.hypotheses.length) {
  fail("survival-summary tested count drifted from the falsification book");
}
if (survival.conservativeHolm !== 0 || survival.conservativeBh !== 0) {
  fail("survival-summary conservative Holm/BH must stay 0");
}
if (survival.genuineNullPublished !== 2) {
  fail("survival-summary genuine_null must stay 2 (SOGLIA #7 only)");
}
if (survival.publishedRwGrandJointAE?.survivors !== 6 || survival.publishedRwGrandJointAE?.m !== 41) {
  fail("survival-summary grand joint A–E must stay 6/41");
}
if (survival.publishedRwGrandJointAF?.survivors !== 10 || survival.publishedRwGrandJointAF?.m !== 53) {
  fail("survival-summary grand joint A–F must stay 10/53");
}
for (const status of DISPLAY) {
  if (survival.statusCounts?.[status] !== statusCounts[status]) {
    fail(`survival-summary statusCounts.${status} drifted from the falsification book`);
  }
}
if (JSON.stringify(survival) !== JSON.stringify(publicSurvival)) {
  fail("public/survival-summary.json drifted from data/research/survival-summary.json");
}
if (replication.count !== replication.entries?.length) {
  fail("replication-manifest count drifted from entries");
}
const replicationCsvRows = replicationCsv.trim().split("\n").slice(1).filter(Boolean);
if (replicationCsvRows.length !== replication.entries.length) {
  fail(`replication-manifest.csv has ${replicationCsvRows.length} rows, expected ${replication.entries.length}`);
}
const hashChainPass = replication.entries.filter((item) => item.hashChainStatus === "pass");
if (hashChainPass.length < 1) {
  fail("replication-manifest must include at least one hash-chain PASS row");
}
const hodge614 = replication.entries.find((item) => item.id === "hodge-iter-614-remaining-mt");
if (!hodge614 || hodge614.independentVerifierCount !== 3) {
  fail("Hodge #75 replication row must pin three independent verifiers");
}
const hodge615 = replication.entries.find((item) => item.id === "hodge-iter-615-weierstrass");
if (!hodge615 || hodge615.independentVerifierCount !== 2) {
  fail("Hodge #77 replication row must pin two independent verifiers");
}
const hodge616 = replication.entries.find((item) => item.id === "hodge-iter-616-lmhs");
if (!hodge616 || hodge616.independentVerifierCount !== 2) {
  fail("Hodge #79 replication row must pin two independent verifiers");
}
const hodge617 = replication.entries.find((item) => item.id === "hodge-iter-617-lefschetz");
if (!hodge617 || hodge617.independentVerifierCount !== 3) {
  fail("Hodge #81 replication row must pin three independent verifiers");
}
const hashChainR17 = replication.entries.find((item) => item.id === "fx-hash-chain-provenance-r17-v1");
if (!hashChainR17 || hashChainR17.hashChainStatus !== "pass" || hashChainR17.hashChainArtifacts !== 20) {
  fail("Finance #51 hash-chain row must pin 20/20 PASS artifacts");
}
const hashChainR18 = replication.entries.find((item) => item.id === "fx-hash-chain-provenance-r18-v1");
if (!hashChainR18 || hashChainR18.hashChainStatus !== "pass" || hashChainR18.hashChainArtifacts !== 25) {
  fail("Finance #53 hash-chain row must pin 25/25 PASS artifacts");
}
const hashChainR19 = replication.entries.find((item) => item.id === "fx-hash-chain-provenance-r19-v1");
if (!hashChainR19 || hashChainR19.hashChainStatus !== "pass" || hashChainR19.hashChainArtifacts !== 31) {
  fail("Finance #55 hash-chain row must pin 31/31 PASS artifacts");
}
const crossRepo = JSON.parse(await readFile("data/research/cross-repo-audit.json", "utf8"));
if (crossRepo.count !== 7 || crossRepo.pins?.length !== 7) {
  fail("cross-repo-audit must pin exactly the seven Round 20 lab PRs");
}
if (!crossRepo.pins.some((pin) => pin.pr === 55 && pin.hashChainArtifacts === 31 && pin.freshness === "current" && pin.specHashFallback === "commit-sha")) {
  fail("cross-repo-audit must pin finance #55 as current with 31 hash-chain artifacts and commit-sha fallback");
}
if (!crossRepo.pins.some((pin) => pin.pr === 81 && pin.independentVerifierCount === 3)) {
  fail("cross-repo-audit must pin Hodge #81 with three verifiers");
}
if (!crossRepo.pins.some((pin) => pin.pr === 54 && pin.specPublished === true)) {
  fail("cross-repo-audit must pin finance #54 with a published spec hash");
}
const powerAudit = JSON.parse(await readFile("data/research/power-audit-ledger.json", "utf8"));
if (powerAudit.count !== 8 || powerAudit.rows?.length !== 8) {
  fail("power-audit-ledger must pin eight honest miss / power-audit rows");
}
if (!powerAudit.rows.some((row) => row.id === "kalshi-poly-matched-binary-cross-venue-v1" && row.badge === "FAIL-N")) {
  fail("power-audit-ledger must highlight Kalshi #22 FAIL-N");
}
if (!powerAudit.rows.some((row) => row.id === "pm-structural-identity-rate10x-v1" && row.badge === "FAIL-N")) {
  fail("power-audit-ledger must highlight arb #53 FAIL-N RETIRED");
}
if (!powerAudit.rows.some((row) => row.id === "hodge-iter-617-lefschetz" && /not a lab cycle/i.test(row.highlight))) {
  fail("power-audit-ledger must highlight Hodge #81 W_K not a lab cycle");
}
const dashboardSummary = JSON.parse(await readFile("data/research/dashboard-registry-summary.json", "utf8"));
if (dashboardSummary.freshnessTips?.finance !== 55 || dashboardSummary.freshnessTips?.hodge !== 81) {
  fail("dashboard-registry-summary freshness tips must pin finance #55 and Hodge #81");
}
if (dashboardSummary.freshnessTips?.kalshi !== 22 || dashboardSummary.freshnessTips?.arb !== 53 || dashboardSummary.freshnessTips?.soglia !== 14) {
  fail("dashboard-registry-summary freshness tips must pin Kalshi #22, arb #53, and SOGLIA #14");
}
for (const item of replication.entries) {
  if (item.specHash && !HASH_RE.test(item.specHash)) {
    fail(`replication ${item.id} specHash is not sha256:40-64 hex`);
  }
  if (item.commitSha && !SHA_RE.test(item.commitSha)) {
    fail(`replication ${item.id} commitSha is not 40-hex`);
  }
  if (item.paperOnly !== true) {
    fail(`replication ${item.id} must stay paper-only`);
  }
}

const csvIds = new Set(
  csvRows.map((line) => {
    const match = line.match(/^"([^"]+)"/);
    return match?.[1];
  }),
);
for (const id of [...researchIds, ...falsificationIds]) {
  if (!csvIds.has(id)) {
    fail(`registry.csv is missing id ${id}`);
  }
}

for (const item of [...registry.research, ...registry.falsification]) {
  if (!PR_RE.test(item.prUrl ?? "")) {
    fail(`public row ${item.id} is missing a GitHub pull URL`);
  }
  if (!SHA_RE.test(item.commitSha ?? "")) {
    fail(`public row ${item.id} is missing a 40-hex commit`);
  }
  if (!DISPLAY.includes(item.displayStatus)) {
    fail(`public row ${item.id} has invalid displayStatus`);
  }
  if (!item.provenanceHash && !item.artifactPath) {
    fail(`public row ${item.id} needs a provenance hash or artifact path`);
  }
}

try {
  await stat("dist");
  const pages = await walkHtml("dist");
  const allowed = new Set([
    "",
    "index.html",
    "research.html",
    "falsification.html",
    "methods.html",
    "falsified.html",
    "research-status.html",
    "research-status.json",
    "trades.html",
    "registry.json",
    "registry.csv",
    "registry.schema.json",
    "feed.xml",
    "health.json",
    "replication-manifest.json",
    "replication-manifest.csv",
    "survival-summary.json",
    "dashboard-registry-summary.json",
    "CITATION.cff",
    "manifest.webmanifest",
  ]);
  for (const file of pages) {
    const html = await readFile(file, "utf8");
    const badge = html.match(/data-testid="falsification-count-total"[^>]*>(\d+)/);
    if (file.endsWith("falsification.html") || /falsification-count-total/.test(html)) {
      if (badge && Number(badge[1]) !== falsification.hypotheses.length) {
        fail(`${file} badge count ${badge[1]} drifted from falsification ${falsification.hypotheses.length}`);
      }
    }
    for (const href of extractHrefs(html)) {
      const clean = href.split("#")[0].split("?")[0];
      if (!clean || clean.startsWith("http") || clean.startsWith("mailto:") || clean.startsWith("data:")) {
        continue;
      }
      const local = clean.replace(/^\/bowers-frontier-institute\//, "/").replace(/^\.\//, "").replace(/^\//, "");
      if (!local || allowed.has(local)) {
        continue;
      }
      try {
        await stat(join("dist", local));
      } catch {
        try {
          await stat(join("dist", `${local}.html`));
        } catch {
          fail(`internal link ${href} in ${file} is missing from dist/`);
        }
      }
    }
  }
} catch {
  // Source-tree check is enough when dist has not been built yet.
}

const integrity = spawnSync(process.execPath, ["scripts/check-registry-integrity.mjs"], {
  encoding: "utf8",
});
if (integrity.status !== 0) {
  fail(integrity.stderr?.trim() || integrity.stdout?.trim() || "check-registry-integrity exited non-zero");
}

if (failures.length > 0) {
  console.error("Registry schema / zero-drift check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(
  `Registry schema and zero-drift passed (research ${hypotheses.hypotheses.length}, falsification ${falsification.hypotheses.length}: ${JSON.stringify(statusCounts)}; CSV ${csvRows.length}, Atom ${atomEntries}).`,
);

function assertConst(doc, schema, label) {
  for (const key of schema.required ?? []) {
    if (!(key in doc)) {
      fail(`${label} is missing required field ${key}`);
    }
  }
  for (const [key, spec] of Object.entries(schema.properties ?? {})) {
    if (spec.const !== undefined && doc[key] !== spec.const) {
      fail(`${label} ${key} must equal ${spec.const}`);
    }
  }
}

function assertRequired(item, required, label) {
  for (const key of required ?? []) {
    if (item[key] == null || item[key] === "") {
      fail(`${label} is missing ${key}`);
    }
  }
}

async function walkHtml(dir, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walkHtml(path, acc);
    } else if (extname(entry.name) === ".html") {
      acc.push(path);
    }
  }
  return acc;
}

function extractHrefs(html) {
  return [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
}
