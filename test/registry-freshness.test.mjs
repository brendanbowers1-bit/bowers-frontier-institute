import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { readFile } from "node:fs/promises";
import pin from "../vendor/labs/PIN.json" with { type: "json" };
import {
  authModeForSource,
  isGreenPull,
  laggingGreenPulls,
  matchesLabFilter,
  pinnedPrNumber,
  pullNumberFromUrl,
  summarizeLag,
} from "../scripts/registry-freshness-lib.mjs";

test("PIN freshness keeps Hodge on hodge- branches so site PRs do not look like lab results", () => {
  const hodge = pin.sources.find((source) => source.lab === "hodge-research");
  assert.equal(hodge.freshness.headBranchPrefix, "cursor/hodge-");
  assert.equal(hodge.freshness.requireMerged, true);
  assert.equal(pinnedPrNumber(hodge), 77);
});

test("pinned PR number uses the newest overlay, not the base registry PR", () => {
  const arb = pin.sources.find((source) => source.lab === "bfi-arbitrage");
  assert.equal(pullNumberFromUrl(arb.registryPrUrl), 32);
  assert.equal(pinnedPrNumber(arb), 48);
});

test("Hodge filter ignores site-stack branches", () => {
  const source = { freshness: { headBranchPrefix: "cursor/hodge-" } };
  assert.equal(
    matchesLabFilter({ head: { ref: "cursor/hodge-iteration-604-517b" } }, source),
    true,
  );
  assert.equal(matchesLabFilter({ head: { ref: "cursor/lab-pin-round8-5714" } }, source), false);
});

test("Hodge freshness ignores open unmerged lab PRs until they land on main", () => {
  const pinHodge = pin.sources.find((source) => source.lab === "hodge-research");
  assert.equal(pinHodge.freshness.requireMerged, true);
});

test("green means merged or completed checks without failures", () => {
  assert.equal(isGreenPull({ merged_at: "2026-12-17T00:00:00Z" }, []), true);
  assert.equal(isGreenPull({ merged_at: null }, []), false);
  assert.equal(
    isGreenPull({ merged_at: null }, [
      { status: "completed", conclusion: "success" },
      { status: "completed", conclusion: "skipped" },
    ]),
    true,
  );
  assert.equal(
    isGreenPull({ merged_at: null }, [{ status: "completed", conclusion: "failure" }]),
    false,
  );
});

test("lagging green PRs are those numbered above the pin", () => {
  const lagging = laggingGreenPulls({
    pinnedPr: 42,
    greenPrs: [
      { number: 41, html_url: "https://github.com/example/hodge/pull/41" },
      { number: 43, html_url: "https://github.com/example/hodge/pull/43" },
    ],
  });
  assert.equal(lagging.length, 1);
  assert.equal(lagging[0].number, 43);
  const summary = summarizeLag({ lab: "hodge-research" }, 42, lagging);
  assert.equal(summary.status, "stale");
  assert.equal(summary.newestGreenPr, 43);
});

test("private labs skip without REGISTRY_GITHUB_TOKEN and never send GITHUB_TOKEN", () => {
  const skip = authModeForSource({ private: true }, { GITHUB_TOKEN: "ghs_nope", REGISTRY_GITHUB_TOKEN: "" });
  assert.equal(skip.mode, "skip");
  const token = authModeForSource(
    { private: true },
    { GITHUB_TOKEN: "ghs_nope", REGISTRY_GITHUB_TOKEN: "github_pat_ok" },
  );
  assert.equal(token.mode, "registry-token");
  assert.equal(token.tokenEnv, "REGISTRY_GITHUB_TOKEN");
  const pub = authModeForSource({ private: false }, { GITHUB_TOKEN: "ghs_rate_limit" });
  assert.equal(pub.mode, "public-unauthenticated");
  assert.equal(pub.fallback, "GITHUB_TOKEN");
});

test("freshness contract check exits 0 without touching exchange hosts", () => {
  const result = spawnSync("node", ["scripts/check-registry-freshness.mjs", "--check"], {
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /no exchange APIs/i);
  assert.match(result.stdout, /public labs unauthenticated/i);
});

test("freshness plan skips private labs without a registry token", () => {
  const result = spawnSync("node", ["scripts/check-registry-freshness.mjs", "--plan"], {
    encoding: "utf8",
    env: { ...process.env, GITHUB_TOKEN: "ghs_should_not_be_sent_to_private", REGISTRY_GITHUB_TOKEN: "" },
  });
  assert.equal(result.status, 0, result.stderr);
  const payload = JSON.parse(result.stdout);
  assert.equal(payload.noExchangeApiKeys, true);
  const byLab = Object.fromEntries(payload.plan.map((item) => [item.lab, item]));
  assert.equal(byLab["hodge-research"].mode, "public-unauthenticated");
  assert.equal(byLab["bfi-arbitrage"].mode, "skip");
  assert.equal(byLab["bfi-finance-lab"].mode, "skip");
  assert.equal(byLab["bfi-kalshi-mm"].mode, "skip");
  assert.equal(byLab["bfi-arbitrage"].pinnedPr, 48);
  assert.equal(byLab["bfi-finance-lab"].pinnedPr, 51);
  assert.equal(byLab["bfi-kalshi-mm"].pinnedPr, 18);
  assert.equal(byLab["hodge-research"].pinnedPr, 77);
  assert.equal(byLab["bfi-finance-agents"].mode, "skip");
  assert.equal(byLab["bfi-finance-agents"].pinnedPr, 12);
});

test("CI runs the freshness check and never mentions exchange APIs", async () => {
  const yaml = await readFile(".github/workflows/ci.yml", "utf8");
  assert.match(yaml, /check:registry-freshness/);
  assert.match(yaml, /REGISTRY_GITHUB_TOKEN/);
  assert.doesNotMatch(yaml, /binance|kraken|coinbase|kalshi\.com|polymarket/i);
});
