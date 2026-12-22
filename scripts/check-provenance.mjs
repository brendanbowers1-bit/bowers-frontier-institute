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

if (JSON.stringify(hypotheses.pin) !== JSON.stringify(pin)) {
  fail("hypotheses.json pin must match vendor/labs/PIN.json exactly.");
}
if (JSON.stringify(falsification.pin) !== JSON.stringify(pin)) {
  fail("falsification.json pin must match vendor/labs/PIN.json exactly.");
}

const researchCount = hypotheses.hypotheses.length;
const falsificationCount = falsification.hypotheses.length;
if (researchCount < 44) {
  fail(`research count ${researchCount} is below the Round 11 pin of 44.`);
}
if (falsificationCount < 51) {
  fail(`falsification count ${falsificationCount} is below the Round 11 pin of 51.`);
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
}

const htmlFiles = ["index.html", "research.html", "falsification.html", "methods.html"];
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
  for (const path of ["research.html", "falsification.html", "methods.html", "registry.json"]) {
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
