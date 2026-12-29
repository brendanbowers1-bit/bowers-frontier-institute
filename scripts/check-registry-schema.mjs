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
    "trades.html",
    "registry.json",
    "registry.csv",
    "registry.schema.json",
    "feed.xml",
    "health.json",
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
