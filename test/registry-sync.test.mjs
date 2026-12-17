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
  assert.match(result.stdout, /public labs unauthenticated/i);
});

test("auth plan uses unauthenticated public API and never sends GITHUB_TOKEN to private labs", () => {
  const result = spawnSync("node", ["scripts/sync-lab-registries.mjs", "--plan"], {
    encoding: "utf8",
    env: { ...process.env, GITHUB_TOKEN: "ghs_should_not_be_sent_to_private", REGISTRY_GITHUB_TOKEN: "" },
  });
  assert.equal(result.status, 0, result.stderr);
  const payload = JSON.parse(result.stdout);
  assert.equal(payload.noExchangeApiKeys, true);
  const byLab = Object.fromEntries(payload.plan.map((item) => [item.lab, item]));
  assert.equal(byLab["hodge-research"].mode, "public-unauthenticated");
  assert.equal(byLab["hodge-research"].token, null);
  assert.equal(byLab["bfi-arbitrage"].mode, "skip");
  assert.equal(byLab["bfi-finance-lab"].mode, "skip");
  assert.equal(byLab["bfi-kalshi-mm"].mode, "skip");
  assert.match(byLab["bfi-arbitrage"].note, /REGISTRY_GITHUB_TOKEN/);
  assert.match(byLab["bfi-arbitrage"].note, /GITHUB_TOKEN cannot read/);
});

test("private labs use REGISTRY_GITHUB_TOKEN contents:read when present", () => {
  const result = spawnSync("node", ["scripts/sync-lab-registries.mjs", "--plan"], {
    encoding: "utf8",
    env: { ...process.env, GITHUB_TOKEN: "ghs_ignored", REGISTRY_GITHUB_TOKEN: "github_pat_contents_read" },
  });
  assert.equal(result.status, 0, result.stderr);
  const payload = JSON.parse(result.stdout);
  const byLab = Object.fromEntries(payload.plan.map((item) => [item.lab, item]));
  assert.equal(byLab["bfi-arbitrage"].mode, "registry-token");
  assert.equal(byLab["bfi-arbitrage"].token, "REGISTRY_GITHUB_TOKEN");
  assert.equal(byLab["hodge-research"].mode, "public-unauthenticated");
});

test("scheduled workflow is read-only GitHub and never mentions exchange APIs", async () => {
  const yaml = await readFile(".github/workflows/registry-sync.yml", "utf8");
  assert.match(yaml, /cron: "17 6 \* \* \*"/);
  assert.match(yaml, /sync-lab-registries.mjs --apply/);
  assert.match(yaml, /REGISTRY_GITHUB_TOKEN/);
  assert.match(yaml, /sync-lab-registries.mjs --plan/);
  assert.match(yaml, /docs\/REGISTRY_GITHUB_TOKEN.md/);
  assert.match(yaml, /gh pr create/);
  assert.doesNotMatch(yaml, /binance|kraken|coinbase|kalshi\.com|polymarket/i);
  assert.match(yaml, /Paper\/research only/i);
});
