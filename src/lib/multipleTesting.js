export function holmRejectCount(tests, alpha) {
  const sorted = [...tests].sort((a, b) => a.p - b.p);
  const m = sorted.length;
  let count = 0;
  for (let i = 0; i < m; i += 1) {
    if (sorted[i].p < alpha / (m - i) && sorted[i].pass) {
      count += 1;
    } else {
      break;
    }
  }
  return count;
}

export function bhRejectCount(tests, alpha) {
  const sorted = [...tests].sort((a, b) => a.p - b.p);
  const m = sorted.length;
  let maxI = -1;
  for (let i = 0; i < m; i += 1) {
    if (sorted[i].pass && sorted[i].p < ((i + 1) / m) * alpha) {
      maxI = i;
    }
  }
  if (maxI < 0) {
    return 0;
  }
  return sorted.slice(0, maxI + 1).filter((item) => item.pass).length;
}

export function conservativeTests(items, alpha) {
  return items
    .filter((item) => item.displayStatus !== "UNSCORED")
    .map((item) => ({
      pass: item.displayStatus === "PASS",
      p: item.displayStatus === "PASS" ? alpha : 1,
    }));
}

export function rate(count, total) {
  if (!total) {
    return 0;
  }
  return Number((count / total).toFixed(4));
}

export const ADJUSTMENT_NOTE =
  "PASS rows have no published discovery p-value. Holm–Bonferroni and BH FDR treat an unadjusted PASS as p=α (conservative) and non-PASS as p=1. Adjusted PASS count is 0 unless a p-value below the family threshold is published. Not a trading edge.";
