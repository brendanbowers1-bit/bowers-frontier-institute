import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import test from "node:test";
import sync from "../vendor/labs/SYNC.json" with { type: "json" };

test("SYNC.json is paper-only and GitHub Contents only", () => {
  assert.equal(sync.paperResearchOnly, true);
  assert.equal(sync.noLiveFetchAtRuntime, true);
  assert.equal(sync.noExchangeApiKeys, true);
  assert.equal(sync.noTradeExecution, true);
  assert.equal(sync.githubApi, "https://api.github.com");
  assert.equal(sync.targets.length >= 4, true);
  const labs = new Set(sync.targets.map((target) => target.lab));
  assert.equal(labs.has("bfi-arbitrage"), true);
  assert.equal(labs.has("bfi-finance-lab"), true);
  assert.equal(labs.has("bfi-kalshi-mm"), true);
  assert.equal(labs.has("hodge-research"), true);
  for (const target of sync.targets) {
    assert.match(target.repo, /^[\w.-]+\/[\w.-]+$/);
    assert.equal(target.remotePath.includes(".."), false);
    assert.equal(target.localPath.startsWith("vendor/labs/"), true);
  }
});

test("sync contract check exits 0 without touching exchange hosts", () => {
  const result = spawnSync("node", ["scripts/sync-lab-registries.mjs", "--check"], {
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /no exchange APIs/i);
});

test("scheduled workflow is read-only GitHub and never mentions exchange APIs", async () => {
  const yaml = await readFile(".github/workflows/registry-sync.yml", "utf8");
  assert.match(yaml, /cron: "17 6 \* \* \*"/);
  assert.match(yaml, /sync-lab-registries.mjs --apply/);
  assert.match(yaml, /REGISTRY_GITHUB_TOKEN/);
  assert.match(yaml, /gh pr create/);
  assert.doesNotMatch(yaml, /binance|kraken|coinbase|kalshi\.com|polymarket/i);
  assert.match(yaml, /Paper\/research only/i);
});
