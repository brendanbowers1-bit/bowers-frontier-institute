import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const syncPath = join(root, "vendor/labs/SYNC.json");
const pinPath = join(root, "vendor/labs/PIN.json");
const checkOnly = process.argv.includes("--check");
const apply = process.argv.includes("--apply");
const planOnly = process.argv.includes("--plan");
const allowedHosts = new Set(["api.github.com"]);
const env = process.env;

const sync = JSON.parse(await readFile(syncPath, "utf8"));
assertContract(sync);

if (checkOnly) {
  console.log(
    `Registry sync contract ok (${sync.targets.length} labs; GitHub Contents API only; public labs unauthenticated; no exchange APIs).`,
  );
  process.exit(0);
}

if (planOnly) {
  const plan = sync.targets.map((target) => describeAuth(target, env));
  console.log(JSON.stringify({ paperResearchOnly: true, noExchangeApiKeys: true, plan }, null, 2));
  process.exit(0);
}

const stale = [];
const skipped = [];
const updated = [];

for (const target of sync.targets) {
  const result = await inspectTarget(target, env);
  if (result.status === "skip") {
    skipped.push(result);
    continue;
  }
  if (result.status === "stale") {
    stale.push(result);
    if (apply) {
      await writeVendor(target, result.remoteText, result.localText);
      updated.push(target.lab);
    }
  }
}

if (apply && updated.length > 0) {
  const pin = JSON.parse(await readFile(pinPath, "utf8"));
  pin.pinnedAt = new Date().toISOString();
  await writeFile(pinPath, `${JSON.stringify(pin, null, 2)}\n`);
}

const report = {
  paperResearchOnly: true,
  noExchangeApiKeys: true,
  staleLabs: stale.map((item) => item.lab),
  skippedLabs: skipped.map((item) => `${item.lab}: ${item.reason}`),
  updatedLabs: updated,
};

console.log(JSON.stringify(report, null, 2));

if (!apply && stale.length > 0) {
  console.error(`Site vendor data is stale for: ${stale.map((item) => item.lab).join(", ")}`);
  process.exit(2);
}

if (apply) {
  console.log(updated.length > 0 ? `Applied vendor updates for ${updated.join(", ")}.` : "Vendor data already matches GitHub.");
}

function assertContract(doc) {
  if (!doc.paperResearchOnly || !doc.noLiveFetchAtRuntime || !doc.noExchangeApiKeys) {
    throw new Error("SYNC.json must stay paper-only with no live fetch and no exchange API keys.");
  }
  if (doc.githubApi !== "https://api.github.com") {
    throw new Error("SYNC.json may only call https://api.github.com.");
  }
  if (!Array.isArray(doc.targets) || doc.targets.length < 4) {
    throw new Error("SYNC.json must name arb, finance, Kalshi, and Hodge targets.");
  }
  const labs = new Set(doc.targets.map((target) => target.lab));
  for (const lab of ["bfi-arbitrage", "bfi-finance-lab", "bfi-kalshi-mm", "hodge-research"]) {
    if (!labs.has(lab)) {
      throw new Error(`SYNC.json is missing ${lab}.`);
    }
  }
  for (const target of doc.targets) {
    if (!target.repo || !target.remotePath || !target.localPath) {
      throw new Error("Each SYNC target needs repo, remotePath, and localPath.");
    }
    if (target.localPath.includes("..") || target.remotePath.includes("..")) {
      throw new Error(`Refusing path traversal in ${target.lab}.`);
    }
  }
}

function describeAuth(target, processEnv) {
  const registryToken = processEnv.REGISTRY_GITHUB_TOKEN || "";
  const githubToken = processEnv.GITHUB_TOKEN || "";
  if (target.private) {
    if (registryToken) {
      return {
        lab: target.lab,
        repo: target.repo,
        private: true,
        mode: "registry-token",
        token: "REGISTRY_GITHUB_TOKEN",
        note: "contents:read on this private lab. GITHUB_TOKEN is never sent.",
      };
    }
    return {
      lab: target.lab,
      repo: target.repo,
      private: true,
      mode: "skip",
      token: null,
      note: "private repo skipped until REGISTRY_GITHUB_TOKEN is set (contents:read). GITHUB_TOKEN cannot read other private repos.",
    };
  }
  return {
    lab: target.lab,
    repo: target.repo,
    private: false,
    mode: "public-unauthenticated",
    token: null,
    fallback: githubToken ? "GITHUB_TOKEN" : null,
    note: "Public GitHub Contents API with no Authorization. GITHUB_TOKEN is a rate-limit fallback only.",
  };
}

async function inspectTarget(target, processEnv) {
  const auth = describeAuth(target, processEnv);
  if (auth.mode === "skip") {
    return { status: "skip", lab: target.lab, reason: auth.note };
  }
  const localText = await readFile(join(root, target.localPath), "utf8").catch(() => null);
  const url = contentsUrl(target);
  assertGithubUrl(url);

  const primaryToken = auth.mode === "registry-token" ? processEnv.REGISTRY_GITHUB_TOKEN : "";
  let response = await fetch(url, { headers: githubHeaders(primaryToken) });

  if (
    auth.mode === "public-unauthenticated" &&
    (response.status === 403 || response.status === 429) &&
    processEnv.GITHUB_TOKEN
  ) {
    response = await fetch(url, { headers: githubHeaders(processEnv.GITHUB_TOKEN) });
  }

  if (response.status === 404 || response.status === 401 || response.status === 403) {
    return {
      status: "skip",
      lab: target.lab,
      reason: `GitHub ${response.status} for ${target.remotePath} (${auth.mode})`,
    };
  }
  if (!response.ok) {
    throw new Error(`GitHub ${response.status} fetching ${target.repo}/${target.remotePath}`);
  }
  const remoteText = await response.text();
  const localHash = localText ? sha256(canonicalJson(localText)) : "";
  const remoteHash = sha256(canonicalJson(remoteText));
  if (localHash && localHash === remoteHash) {
    return { status: "fresh", lab: target.lab };
  }
  return {
    status: "stale",
    lab: target.lab,
    localText,
    remoteText,
    localHash,
    remoteHash,
  };
}

async function writeVendor(target, remoteText, localText) {
  const dest = join(root, target.localPath);
  await mkdir(dirname(dest), { recursive: true });
  if (target.mergeById && localText) {
    const merged = mergeHypotheses(localText, remoteText);
    await writeFile(dest, `${JSON.stringify(merged, null, 2)}\n`);
    return;
  }
  const parsed = JSON.parse(remoteText);
  await writeFile(dest, `${JSON.stringify(parsed, null, 2)}\n`);
}

function mergeHypotheses(localText, remoteText) {
  const local = JSON.parse(localText);
  const remote = JSON.parse(remoteText);
  const byId = new Map();
  for (const item of local.hypotheses ?? []) {
    byId.set(item.id, item);
  }
  for (const item of remote.hypotheses ?? []) {
    byId.set(item.id, item);
  }
  return {
    ...local,
    ...remote,
    hypotheses: [...byId.values()],
    paper_only: true,
    live_orders: false,
  };
}

function contentsUrl(target) {
  const [owner, repo] = target.repo.split("/");
  const encoded = target.remotePath
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
  return `https://api.github.com/repos/${owner}/${repo}/contents/${encoded}`;
}

function githubHeaders(authToken) {
  const headers = {
    Accept: "application/vnd.github.raw+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "bowers-frontier-institute-registry-sync",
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

function canonicalJson(text) {
  try {
    return JSON.stringify(JSON.parse(text));
  } catch {
    return text;
  }
}

function sha256(text) {
  return createHash("sha256").update(text).digest("hex");
}
