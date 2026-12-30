const VERDICT_ORDER = ["FALSIFIED", "FAIL-N", "UNSCORED", "PASS"];
export const METHOD_OPTIONS = ["Holm", "BH", "RW", "CW"];
export const DOMAIN_OPTIONS = [
  { id: "ALL", labs: null },
  { id: "FX", labs: ["bfi-finance-lab"] },
  { id: "SOGLIA", labs: ["bfi-finance-agents"] },
  { id: "Hodge", labs: ["hodge-research"] },
  { id: "Kalshi", labs: ["bfi-kalshi-mm"] },
  { id: "Arbitrage", labs: ["bfi-arbitrage"] },
];

export function uniqueLabs(rows) {
  return [...new Set((rows ?? []).map((item) => item.lab).filter(Boolean))].sort();
}

const RETIRED_ID_RE =
  /pm-complement-closed-window|pm-complement-n80-replay|pm-yes-no-complement|pm-structural-identity-rate10x/;

export function isRetired(item) {
  if (!item) {
    return false;
  }
  if (item.retired === true) {
    return true;
  }
  const hay = `${item.id ?? ""} ${item.note ?? ""} ${item.verdict ?? ""} ${item.highlight ?? ""}`;
  return item.displayStatus === "RETIRED" || /\bRETIRED\b/.test(hay) || RETIRED_ID_RE.test(item.id ?? "");
}

export function isPreReg(item) {
  if (!item) {
    return false;
  }
  const hay = `${item.labVerdict ?? ""} ${item.registration ?? ""} ${item.note ?? ""} ${item.verdict ?? ""}`;
  return (
    item.displayStatus === "PRE-REG" ||
    item.labVerdict === "pre_registered_unscored" ||
    item.registration === "pre_registered_unscored" ||
    /\bPRE-REG\b/.test(item.verdict ?? "") ||
    /pre_registered_unscored/.test(hay)
  );
}

export function methodsFor(item) {
  const declared = (item?.methods ?? []).map((name) => String(name));
  if (declared.length > 0) {
    return declared;
  }
  const hay = `${item?.note ?? ""} ${item?.verdict ?? ""} ${item?.title ?? ""} ${(item?.metrics ?? [])
    .map((metric) => `${metric.label} ${metric.value} ${metric.detail ?? ""}`)
    .join(" ")}`.toLowerCase();
  const found = [];
  if (/\bholm\b/.test(hay)) found.push("Holm");
  if (/\bbh\b|\bfdr\b|\bbenjamini/.test(hay)) found.push("BH");
  if (/\brw\b|romano[–-]?wolf/.test(hay)) found.push("RW");
  if (/\bcw\b|clark[–-]?west/.test(hay)) found.push("CW");
  return found;
}

export function matchesVerdict(displayStatus, selected, item) {
  if (!selected || selected === "ALL") {
    return true;
  }
  if (selected === "FAIL") {
    return displayStatus === "FALSIFIED";
  }
  if (selected === "UNDERPOWERED") {
    const hay = `${item?.powerVerdict ?? ""} ${item?.verdict ?? ""} ${item?.note ?? ""} ${item?.badge ?? ""}`;
    return /UNDERPOWERED/.test(hay);
  }
  if (selected === "RETIRED") {
    return isRetired(item);
  }
  if (selected === "PRE-REG") {
    return isPreReg(item) || displayStatus === "PRE-REG";
  }
  if (selected === "UNSCORED" && item && isPreReg(item)) {
    return true;
  }
  return displayStatus === selected;
}

export function matchesMethod(item, selected) {
  if (!selected || selected === "ALL") {
    return true;
  }
  if (selected === "none") {
    return methodsFor(item).length === 0;
  }
  return methodsFor(item).includes(selected);
}

export function matchesDomain(item, selected) {
  if (!selected || selected === "ALL") {
    return true;
  }
  const option = DOMAIN_OPTIONS.find((entry) => entry.id === selected);
  return option?.labs?.includes(item.lab) ?? false;
}

export function researchBadge(item) {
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

export function filterFalsificationRows(
  rows,
  { lab = "ALL", domain = "ALL", verdict = "ALL", method = "ALL", query = "", sort = "registry" } = {},
) {
  const needle = query.trim().toLowerCase();
  let out = (rows ?? []).filter((item) => {
    if (lab !== "ALL" && item.lab !== lab) {
      return false;
    }
    if (!matchesDomain(item, domain)) {
      return false;
    }
    if (!matchesVerdict(item.displayStatus, verdict, item)) {
      return false;
    }
    if (!matchesMethod(item, method)) {
      return false;
    }
    if (needle) {
      const hay = `${item.id} ${item.title ?? ""} ${item.prLabel ?? ""} ${item.sourceSha ?? ""} ${item.registrationHash ?? ""}`.toLowerCase();
      if (!hay.includes(needle)) {
        return false;
      }
    }
    return true;
  });

  if (sort === "lab") {
    out = [...out].sort((a, b) => a.lab.localeCompare(b.lab) || a.id.localeCompare(b.id));
  } else if (sort === "verdict") {
    out = [...out].sort(
      (a, b) =>
        VERDICT_ORDER.indexOf(a.displayStatus) - VERDICT_ORDER.indexOf(b.displayStatus) ||
        a.id.localeCompare(b.id),
    );
  } else if (sort === "id") {
    out = [...out].sort((a, b) => a.id.localeCompare(b.id));
  }
  return out;
}

export function filterResearchRows(rows, opts = {}) {
  const withStatus = (rows ?? []).map((item) => ({
    ...item,
    displayStatus: researchBadge(item),
  }));
  return filterFalsificationRows(withStatus, { ...opts, verdict: opts.verdict === "OPEN" ? "OPEN" : opts.verdict });
}
