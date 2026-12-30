export function researchCardBadge(item) {
  if (!item) {
    return "OPEN";
  }
  if (/FAIL-N/.test(item.verdict ?? "") || item.displayStatus === "FAIL-N") {
    return "FAIL-N";
  }
  if (item.status === "falsified" || item.displayStatus === "FALSIFIED") {
    return "FALSIFIED";
  }
  if (/\bUNSCORED\b/.test(item.verdict ?? "") || item.displayStatus === "UNSCORED") {
    return "UNSCORED";
  }
  if (item.displayStatus === "PASS" || /\bPASS\b/.test(item.verdict ?? "")) {
    return "PASS";
  }
  return "OPEN";
}

export function buildResearchStatus(hypotheses, falsification) {
  const researchRows = hypotheses.hypotheses ?? [];
  const falsificationRows = falsification.hypotheses ?? [];
  const statusCounts = {
    FALSIFIED: falsification.statusCounts?.FALSIFIED ?? 0,
    "FAIL-N": falsification.statusCounts?.["FAIL-N"] ?? 0,
    UNSCORED: falsification.statusCounts?.UNSCORED ?? 0,
    PASS: falsification.statusCounts?.PASS ?? 0,
  };
  const researchBadges = { FALSIFIED: 0, "FAIL-N": 0, UNSCORED: 0, PASS: 0, OPEN: 0 };
  for (const item of researchRows) {
    researchBadges[researchCardBadge(item)] += 1;
  }

  return {
    schemaVersion: "1.0.0",
    paperResearchOnly: true,
    notATradingEdge: true,
    noLiveOrders: true,
    noRealFunds: true,
    noExchangeApiKeys: true,
    noTradingSignals: true,
    generatedFrom: {
      researchUpdated: hypotheses.updated,
      falsificationUpdated: falsification.updated,
    },
    research: researchRows.length,
    falsification: falsificationRows.length,
    claimsTested: researchRows.length,
    falsified: statusCounts.FALSIFIED,
    open: statusCounts.UNSCORED,
    failN: statusCounts["FAIL-N"],
    pass: statusCounts.PASS,
    statusCounts,
    researchBadges,
    genuineNullPublished: 2,
    disclaimer:
      "Live counts from the pinned research and falsification registries at deploy time. PASS is a pre-registered statistical gate only. Not a trading edge. No live orders.",
  };
}

export function assertStatusMatchesRegistries(status, hypotheses, falsification) {
  const expected = buildResearchStatus(hypotheses, falsification);
  const mismatches = [];
  for (const key of ["research", "falsification", "claimsTested", "falsified", "open", "failN", "pass"]) {
    if (status[key] !== expected[key]) {
      mismatches.push(`${key}: page ${status[key]} vs registry ${expected[key]}`);
    }
  }
  for (const key of ["FALSIFIED", "FAIL-N", "UNSCORED", "PASS"]) {
    if (status.statusCounts?.[key] !== expected.statusCounts[key]) {
      mismatches.push(`statusCounts.${key}: page ${status.statusCounts?.[key]} vs registry ${expected.statusCounts[key]}`);
    }
  }
  return mismatches;
}
