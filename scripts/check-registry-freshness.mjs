import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  authModeForSource,
  isGreenPull,
  laggingGreenPulls,
  matchesLabFilter,
  pinnedPrNumber,
  summarizeLag,
} from "./registry-freshness-lib.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pinPath = join(root, "vendor/labs/PIN.json");
const syncPath = join(root, "vendor/labs/SYNC.json");
const checkOnly = process.argv.includes("--check");
const planOnly = process.argv.includes("--plan");
const warnOnly = process.argv.includes("--warn-only");
const allowedHosts = new Set(["api.github.com"]);

const pin = JSON.parse(await readFile(pinPath, "utf8"));
const sync = JSON.parse(await readFile(syncPath, "utf8"));
assertPin(pin, sync);

if (checkOnly) {
  console.log(
    `Registry freshness contract ok (${pin.sources.length} labs; GitHub REST only; public labs unauthenticated; no exchange APIs).`,
  );
  process.exit(0);
}

const env = process.env;
const privateByLab = Object.fromEntries(sync.targets.map((target) => [target.lab, Boolean(target.private)]));

if (planOnly) {
  const plan = pin.sources
    .filter((source) => source.registryPrUrl || source.freshness)
    .map((source) => {
        const withPrivate = {
          ...source,
          private: privateByLab[source.lab] ?? !["hodge-research", "bowers-frontier-institute"].includes(source.lab),
        };
      const auth = authModeForSource(withPrivate, env);
      return {
        lab: source.lab,
        repo: source.repo,
        pinnedPr: pinnedPrNumber(source),
        ...auth,
      };
    });
  console.log(JSON.stringify({ paperResearchOnly: true, noExchangeApiKeys: true, plan }, null, 2));
  process.exit(0);
}

const results = [];
const skipped = [];
const stale = [];

for (const source of pin.sources) {
  if (!source.registryPrUrl && !source.freshness) {
    continue;
  }
  const withPrivate = {
    ...source,
    private: privateByLab[source.lab] ?? !["hodge-research", "bowers-frontier-institute"].includes(source.lab),
  };
  const auth = authModeForSource(withPrivate, env);
  if (auth.mode === "skip") {
    skipped.push({ lab: source.lab, reason: auth.note });
    continue;
  }
  const pinnedPr = pinnedPrNumber(source);
  const pulls = await fetchPulls(source, auth, env);
  const green = [];
  for (const pr of pulls) {
    if (!matchesLabFilter(pr, source) || Number(pr.number) <= pinnedPr) {
      continue;
    }
    if (source.freshness?.requireMerged && !pr.merged_at) {
      continue;
    }
    const checks = pr.merged_at ? [] : await fetchCheckRuns(source.repo, pr.head.sha, auth, env);
    if (isGreenPull(pr, checks)) {
      green.push(pr);
    }
  }
  const lagging = laggingGreenPulls({ pinnedPr, greenPrs: green });
  const summary = summarizeLag(source, pinnedPr, lagging);
  results.push(summary);
  if (summary.status === "stale") {
    stale.push(summary);
  }
}

const report = {
  paperResearchOnly: true,
  noExchangeApiKeys: true,
  noLiveOrders: true,
  staleLabs: stale,
  skippedLabs: skipped,
  results,
};

console.log(JSON.stringify(report, null, 2));

if (stale.length > 0) {
  const lines = stale.map(
    (item) => `${item.lab}: site pin is PR #${item.pinnedPr}; newest green lab PR is #${item.newestGreenPr} (${item.newestGreenUrl})`,
  );
  console.error(`Pinned lab results are stale:\n${lines.join("\n")}`);
  process.exit(warnOnly ? 0 : 2);
}

if (skipped.length > 0) {
  console.error(`Freshness skipped (warn): ${skipped.map((item) => item.lab).join(", ")}`);
}

function assertPin(pinDoc, syncDoc) {
  if (!pinDoc.paperResearchOnly || !pinDoc.noLiveFetchAtRuntime || !pinDoc.noExchangeApiKeys) {
    throw new Error("PIN.json must stay paper-only with no live fetch and no exchange API keys.");
  }
  if (!syncDoc.paperResearchOnly || syncDoc.githubApi !== "https://api.github.com") {
    throw new Error("Freshness checks may only call https://api.github.com.");
  }
  const labs = new Set(pinDoc.sources.map((source) => source.lab));
  for (const lab of ["bfi-arbitrage", "bfi-finance-lab", "bfi-kalshi-mm", "hodge-research", "bfi-finance-agents"]) {
    if (!labs.has(lab)) {
      throw new Error(`PIN.json is missing ${lab}.`);
    }
  }
  const hodge = pinDoc.sources.find((source) => source.lab === "hodge-research");
  if (!hodge?.freshness?.headBranchPrefix) {
    throw new Error("Hodge freshness must filter this repo's site stack via headBranchPrefix.");
  }
  if (hodge.freshness.requireMerged !== true) {
    throw new Error("Hodge freshness must require merged PRs so the unmerged Python stack does not fail the site.");
  }
}

async function fetchPulls(source, auth, processEnv) {
  const url = `https://api.github.com/repos/${source.repo}/pulls?state=all&sort=updated&direction=desc&per_page=30`;
  const payload = await githubJson(url, auth, processEnv);
  return Array.isArray(payload) ? payload : [];
}

async function fetchCheckRuns(repo, sha, auth, processEnv) {
  const url = `https://api.github.com/repos/${repo}/commits/${encodeURIComponent(sha)}/check-runs?per_page=20`;
  const payload = await githubJson(url, auth, processEnv);
  return payload.check_runs ?? [];
}

async function githubJson(url, auth, processEnv) {
  assertGithubUrl(url);
  const primary =
    auth.mode === "registry-token" ? processEnv.REGISTRY_GITHUB_TOKEN : "";
  let response = await fetch(url, { headers: githubHeaders(primary) });
  if (
    auth.mode === "public-unauthenticated" &&
    (response.status === 403 || response.status === 429) &&
    processEnv.GITHUB_TOKEN
  ) {
    response = await fetch(url, { headers: githubHeaders(processEnv.GITHUB_TOKEN) });
  }
  if (response.status === 404 || response.status === 401 || response.status === 403) {
    return [];
  }
  if (!response.ok) {
    throw new Error(`GitHub ${response.status} for ${url}`);
  }
  return response.json();
}

function githubHeaders(authToken) {
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "bowers-frontier-institute-registry-freshness",
  };
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }
  return headers;
}

function assertGithubUrl(url) {
  const parsed = new URL(url);
  if (!allowedHosts.has(parsed.host) || parsed.protocol !== "https:") {
    throw new Error(`Refusing non-GitHub fetch: ${url}`);
  }
}
