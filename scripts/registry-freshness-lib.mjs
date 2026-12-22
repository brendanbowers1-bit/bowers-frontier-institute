export function pullNumberFromUrl(url) {
  const match = String(url ?? "").match(/\/pull\/(\d+)/);
  return match ? Number(match[1]) : null;
}

export function pinnedPrNumber(source) {
  const numbers = [];
  const registry = pullNumberFromUrl(source.registryPrUrl);
  const base = pullNumberFromUrl(source.prUrl);
  if (registry) {
    numbers.push(registry);
  }
  if (base) {
    numbers.push(base);
  }
  for (const overlay of source.overlays ?? []) {
    const overlayNumber = pullNumberFromUrl(overlay.prUrl);
    if (overlayNumber) {
      numbers.push(overlayNumber);
    }
  }
  return numbers.length ? Math.max(...numbers) : 0;
}

export function matchesLabFilter(pr, source) {
  const prefix = source.freshness?.headBranchPrefix;
  if (!prefix) {
    return true;
  }
  return String(pr.head?.ref ?? "").startsWith(prefix);
}

export function isGreenPull(pr, checkRuns = []) {
  if (pr.merged_at) {
    return true;
  }
  const completed = checkRuns.filter((run) => run.status === "completed");
  if (completed.length === 0) {
    return false;
  }
  return completed.every((run) =>
    ["success", "skipped", "neutral"].includes(run.conclusion),
  );
}

export function laggingGreenPulls({ pinnedPr, greenPrs }) {
  return greenPrs
    .filter((pr) => Number(pr.number) > Number(pinnedPr))
    .sort((a, b) => b.number - a.number);
}

export function authModeForSource(source, processEnv) {
  const registryToken = processEnv.REGISTRY_GITHUB_TOKEN || "";
  const githubToken = processEnv.GITHUB_TOKEN || "";
  if (source.private) {
    if (registryToken) {
      return {
        mode: "registry-token",
        tokenEnv: "REGISTRY_GITHUB_TOKEN",
        note: "contents:read / pull-requests:read on this private lab. GITHUB_TOKEN is never sent.",
      };
    }
    return {
      mode: "skip",
      tokenEnv: null,
      note: "private lab skipped until REGISTRY_GITHUB_TOKEN is set. GITHUB_TOKEN cannot read other private repos.",
    };
  }
  return {
    mode: "public-unauthenticated",
    tokenEnv: null,
    fallback: githubToken ? "GITHUB_TOKEN" : null,
    note: "Public GitHub REST with no Authorization. GITHUB_TOKEN is a rate-limit fallback only.",
  };
}

export function summarizeLag(source, pinnedPr, lagging) {
  if (lagging.length === 0) {
    return {
      lab: source.lab,
      status: "fresh",
      pinnedPr,
      newestGreenPr: pinnedPr,
    };
  }
  const newest = lagging[0];
  return {
    lab: source.lab,
    status: "stale",
    pinnedPr,
    newestGreenPr: newest.number,
    newestGreenUrl: newest.html_url,
    newestGreenSha: newest.head?.sha ?? newest.merge_commit_sha ?? null,
  };
}
