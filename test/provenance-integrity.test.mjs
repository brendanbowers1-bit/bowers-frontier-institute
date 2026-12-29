import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { readFile } from "node:fs/promises";
import pin from "../vendor/labs/PIN.json" with { type: "json" };
import hypotheses from "../data/research/hypotheses.json" with { type: "json" };
import falsification from "../data/research/falsification.json" with { type: "json" };

test("provenance check is wired into CI Frontend and matches published ledger pins", async () => {
  const yaml = await readFile(".github/workflows/ci.yml", "utf8");
  assert.match(yaml, /check:provenance/);
  assert.match(yaml, /check:registry-schema/);
  const pkg = JSON.parse(await readFile("package.json", "utf8"));
  assert.match(pkg.scripts["check:deploy"], /check:provenance/);
  assert.match(pkg.scripts["check:deploy"], /check:registry-schema/);
  const finance = pin.sources.find((source) => source.lab === "bfi-finance-lab");
  assert.equal(finance.registryPrUrl, "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/23");
  const ledger = falsification.multipleTesting.publishedLedgers[0];
  assert.equal(ledger.families[0].holm5, 9);
  assert.equal(ledger.families[0].bh5, 12);
  assert.equal(hypotheses.hypotheses.some((item) => item.id === "fx-har-shrink-factor" && item.unmergedStacked), true);
  const result = spawnSync("node", ["scripts/check-provenance.mjs"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
