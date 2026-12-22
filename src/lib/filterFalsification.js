const VERDICT_ORDER = ["FALSIFIED", "FAIL-N", "UNSCORED", "PASS"];

export function uniqueLabs(rows) {
  return [...new Set((rows ?? []).map((item) => item.lab).filter(Boolean))].sort();
}

export function matchesVerdict(displayStatus, selected) {
  if (!selected || selected === "ALL") {
    return true;
  }
  if (selected === "FAIL") {
    return displayStatus === "FALSIFIED";
  }
  return displayStatus === selected;
}

export function filterFalsificationRows(rows, { lab = "ALL", verdict = "ALL", query = "", sort = "registry" } = {}) {
  const needle = query.trim().toLowerCase();
  let out = (rows ?? []).filter((item) => {
    if (lab !== "ALL" && item.lab !== lab) {
      return false;
    }
    if (!matchesVerdict(item.displayStatus, verdict)) {
      return false;
    }
    if (needle) {
      const hay = `${item.id} ${item.title ?? ""} ${item.prLabel ?? ""}`.toLowerCase();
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
