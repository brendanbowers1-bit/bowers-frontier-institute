import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = join(root, "public/registry.json");
const schemaPath = join(root, "schemas/public-registry.schema.json");
const publicSchemaPath = join(root, "public/registry.schema.json");
const check = process.argv.includes("--check");
const DISPLAY = ["PASS", "FALSIFIED", "FAIL-N", "UNSCORED"];
const PR_RE = /^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/[0-9]+$/;
const SHA_RE = /^[0-9a-f]{40}$/;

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

const serialized = `${JSON.stringify(registry, null, 2)}\n`;
const schemaSerialized = `${JSON.stringify(schema, null, 2)}\n`;
if (check) {
  const existing = await readFile(outPath, "utf8");
  const existingSchema = await readFile(publicSchemaPath, "utf8");
  if (existing !== serialized) {
    throw new Error("public/registry.json is out of date. Run: node scripts/build-public-registry.mjs");
  }
  if (existingSchema !== schemaSerialized) {
    throw new Error("public/registry.schema.json is out of date. Run: node scripts/build-public-registry.mjs");
  }
  console.log(
    `Public registry check passed (research ${registry.counts.research}, falsification ${registry.counts.falsification}).`,
  );
} else {
  await writeFile(outPath, serialized);
  await writeFile(publicSchemaPath, schemaSerialized);
  console.log(`Wrote ${outPath} and ${publicSchemaPath}.`);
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
