import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { readFile } from "node:fs/promises";
import registry from "../public/registry.json" with { type: "json" };
import hypotheses from "../data/research/hypotheses.json" with { type: "json" };
import falsification from "../data/research/falsification.json" with { type: "json" };

const PR_RE = /^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/[0-9]+$/;
const SHA_RE = /^[0-9a-f]{40}$/;
const DISPLAY = ["PASS", "FALSIFIED", "FAIL-N", "UNSCORED"];

test("public registry is paper-only and matches UI counts", () => {
  assert.equal(registry.paperResearchOnly, true);
  assert.equal(registry.notATradingEdge, true);
  assert.equal(registry.noLiveFetchAtRuntime, true);
  assert.equal(registry.counts.research, hypotheses.hypotheses.length);
  assert.equal(registry.counts.falsification, falsification.hypotheses.length);
  assert.equal(registry.research.length >= 63, true);
  assert.equal(registry.falsification.length >= 84, true);
  assert.deepEqual(registry.counts.statusCounts, falsification.statusCounts);
  assert.equal(registry.counts.statusCounts.FALSIFIED >= 31, true);
  assert.equal(registry.counts.statusCounts["FAIL-N"] >= 8, true);
  assert.equal(registry.counts.statusCounts.UNSCORED >= 6, true);
  assert.equal(registry.counts.statusCounts.PASS >= 39, true);
});

test("every public registry row has PR, commit, taxonomy, and provenance", () => {
  for (const row of [...registry.research, ...registry.falsification]) {
    assert.equal(DISPLAY.includes(row.displayStatus), true, row.id);
    assert.match(row.prUrl, PR_RE, row.id);
    assert.match(row.commitSha, SHA_RE, row.id);
    assert.equal(Boolean(row.provenanceHash || row.artifactPath), true, row.id);
    assert.equal(typeof row.verifyCommand, "string", row.id);
  }
  const researchIds = registry.research.map((row) => row.id).sort();
  const expectedResearch = hypotheses.hypotheses.map((row) => row.id).sort();
  assert.deepEqual(researchIds, expectedResearch);
  const falsificationIds = registry.falsification.map((row) => row.id).sort();
  const expectedFalsification = falsification.hypotheses.map((row) => row.id).sort();
  assert.deepEqual(falsificationIds, expectedFalsification);
});

test("CSV and Atom exports stay in parity with registry.json", async () => {
  const csv = await readFile("public/registry.csv", "utf8");
  const atom = await readFile("public/feed.xml", "utf8");
  const csvRows = csv.trim().split("\n");
  assert.equal(
    csvRows[0],
    "id,book,lab,title,displayStatus,n,prUrl,commitSha,provenanceHash,artifactPath,predecessorId,verifyCommand,unmergedStacked,sealedHoldout",
  );
  assert.equal(csvRows.length, 1 + registry.research.length + registry.falsification.length);
  assert.match(csv, /fx-garch-evt-xi-bound/);
  assert.match(csv, /fx-vrp-robust-placebo-v1/);
  assert.match(csv, /hodge-iter-608-k3-mt-kummer/);
  assert.match(csv, /fx-vrp-oos-spa/);
  assert.match(csv, /fx-romano-wolf-ledger-v1/);
  assert.match(csv, /hodge-iter-610-remaining-weil/);
  assert.match(csv, /fx-overhedge-replication-v1/);
  assert.match(csv, /fx-phase150-grand-joint/);
  assert.match(csv, /hodge-iter-611-van-geemen/);
  assert.match(csv, /kalshi-quoting-paired-flatten/);
  assert.match(csv, /pm-yes-no-complement-lastprint-v1/);
  assert.match(csv, /fx-eurchf-ortho-robust/);
  assert.match(csv, /fx-phase157-2027-prereg/);
  assert.match(csv, /hodge-iter-613-type13-cm/);
  assert.match(csv, /soglia-fx-xsection-rv20/);
  assert.match(csv, /hodge-iter-614-remaining-mt/);
  assert.match(csv, /fx-phase159-c11-reconcile/);
  assert.match(csv, /kalshi-quoting-immediate-cross-complete/);
  assert.match(csv, /kalshi-structural-scanner/);
  assert.match(atom, /http:\/\/www\.w3\.org\/2005\/Atom/);
  assert.match(atom, /Not a trading feed/);
  assert.match(atom, /fx-garch-evt-xi-bound/);
  assert.match(atom, /python3 scripts\/validate_fx_vrp_robust_placebo.py/);
});

test("public registry check is wired into CI Frontend", async () => {
  const yaml = await readFile(".github/workflows/ci.yml", "utf8");
  assert.match(yaml, /check:public-registry/);
  assert.match(yaml, /check:provenance/);
  assert.match(yaml, /check:registry-schema/);
  const result = spawnSync("node", ["scripts/build-public-registry.mjs", "--check"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
});
