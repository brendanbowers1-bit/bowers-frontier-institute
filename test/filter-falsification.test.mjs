import assert from "node:assert/strict";
import test from "node:test";
import registry from "../data/research/falsification.json" with { type: "json" };
import {
  filterFalsificationRows,
  filterResearchRows,
  isRetired,
  matchesDomain,
  matchesVerdict,
  uniqueLabs,
} from "../src/lib/filterFalsification.js";
import research from "../data/research/hypotheses.json" with { type: "json" };

test("FAIL verdict filter maps to FALSIFIED display rows", () => {
  assert.equal(matchesVerdict("FALSIFIED", "FAIL"), true);
  assert.equal(matchesVerdict("FAIL-N", "FAIL"), false);
  assert.equal(matchesVerdict("PASS", "ALL"), true);
});

test("explorer filters by lab, FAIL-N, search id, and sort", () => {
  const rows = registry.hypotheses;
  const labs = uniqueLabs(rows);
  assert.equal(labs.includes("bfi-finance-lab"), true);
  assert.equal(labs.includes("bfi-kalshi-mm"), true);

  const failN = filterFalsificationRows(rows, { verdict: "FAIL-N" });
  assert.equal(failN.length, registry.statusCounts["FAIL-N"]);
  assert.equal(failN.every((item) => item.displayStatus === "FAIL-N"), true);

  const fail = filterFalsificationRows(rows, { verdict: "FAIL" });
  assert.equal(fail.length, registry.statusCounts.FALSIFIED);
  assert.equal(fail.every((item) => item.displayStatus === "FALSIFIED"), true);

  const search = filterFalsificationRows(rows, { query: "cross-venue-resolution-rule" });
  assert.equal(search.length, 1);
  assert.equal(search[0].id, "cross-venue-resolution-rule-divergence-v1");

  const byId = filterFalsificationRows(rows, { sort: "id" });
  const ids = byId.map((item) => item.id);
  assert.deepEqual(ids, [...ids].sort());
});

test("explorer filters PRE-REG and statistical methods without new dependencies", () => {
  const rows = registry.hypotheses;
  const prereg = filterFalsificationRows(rows, { verdict: "PRE-REG" });
  assert.equal(prereg.length, 1);
  assert.equal(prereg[0].id, "fx-phase157-2027-prereg-v1");

  const rw = filterFalsificationRows(rows, { method: "RW" });
  assert.equal(rw.length >= 1, true);
  const holm = filterFalsificationRows(rows, { method: "Holm" });
  assert.equal(holm.length >= 1, true);
});

test("explorer filters by domain and exports the filtered book", () => {
  const rows = registry.hypotheses;
  assert.equal(matchesDomain({ lab: "bfi-finance-lab" }, "FX"), true);
  assert.equal(matchesDomain({ lab: "hodge-research" }, "FX"), false);
  const fx = filterFalsificationRows(rows, { domain: "FX", verdict: "ALL" });
  assert.equal(fx.every((item) => item.lab === "bfi-finance-lab"), true);
  const kalshi = filterFalsificationRows(rows, { domain: "Kalshi", verdict: "ALL" });
  assert.equal(kalshi.every((item) => item.lab === "bfi-kalshi-mm"), true);
  const researchFx = filterResearchRows(research.hypotheses, { domain: "Hodge", verdict: "ALL" });
  assert.equal(researchFx.every((item) => item.lab === "hodge-research"), true);
});

test("UNDERPOWERED filter aliases powerVerdict without promoting FAIL-N", () => {
  const rows = registry.hypotheses;
  const underpowered = filterFalsificationRows(rows, { verdict: "UNDERPOWERED" });
  assert.equal(underpowered.length >= 1, true);
  assert.equal(
    underpowered.every((item) => item.powerVerdict === "UNDERPOWERED_CLOSED_WINDOW" || /UNDERPOWERED/.test(item.verdict ?? "")),
    true,
  );
  const closed = rows.find((item) => item.id === "pm-complement-closed-window-v1");
  assert.equal(closed.displayStatus, "UNSCORED");
  assert.equal(matchesVerdict(closed.displayStatus, "UNDERPOWERED", closed), true);
});

test("RETIRED filter aliases complement-arb and explicit retired flags", () => {
  const rows = registry.hypotheses;
  const retired = filterFalsificationRows(rows, { verdict: "RETIRED" });
  assert.equal(retired.length >= 1, true);
  assert.equal(retired.every((item) => isRetired(item)), true);
  const rate10x = rows.find((item) => item.id === "pm-structural-identity-rate10x-v1");
  assert.equal(rate10x.displayStatus, "FAIL-N");
  assert.equal(rate10x.retired, true);
  assert.equal(matchesVerdict(rate10x.displayStatus, "RETIRED", rate10x), true);
  assert.equal(matchesVerdict(rate10x.displayStatus, "FAIL-N", rate10x), true);
});
