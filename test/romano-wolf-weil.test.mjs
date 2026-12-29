import assert from "node:assert/strict";
import test from "node:test";
import { ROMANO_WOLF_COMPARISON, formatRwCell } from "../src/lib/romanoWolfComparison.js";
import { GRAND_JOINT_RW } from "../src/lib/grandJointRw.js";
import { WEIL_OBSTRUCTION } from "../src/lib/weilObstruction.js";
import schoen609 from "../vendor/labs/hodge-research/certificates/iteration_609_schoen_qsqrt3.json" with { type: "json" };
import remaining610 from "../vendor/labs/hodge-research/certificates/iteration_610_remaining_weil.json" with { type: "json" };
import romanoWolf from "../vendor/labs/bfi-finance-lab/round12-romano-wolf-ledger.json" with { type: "json" };
import academic from "../vendor/labs/bfi-finance-lab/round12-phase147-academic.json" with { type: "json" };

test("Romano–Wolf comparison pins published family counts and never recomputes", () => {
  assert.equal(ROMANO_WOLF_COMPARISON.paperOnly, true);
  assert.equal(ROMANO_WOLF_COMPARISON.notATradingEdge, true);
  const byFamily = Object.fromEntries(ROMANO_WOLF_COMPARISON.rows.map((row) => [row.family, row]));
  assert.equal(byFamily["Discovery (Rounds 1–10)"].holm5, 9);
  assert.equal(byFamily["Discovery (Rounds 1–10)"].bh5, 12);
  assert.equal(byFamily["Discovery (Rounds 1–10)"].rw5, null);
  assert.equal(byFamily["Expanded discovery"].holm5, 17);
  assert.equal(byFamily["Expanded discovery"].bh5, 29);
  assert.equal(byFamily["Expanded discovery"].rw5, 16);
  assert.equal(byFamily["Expanded discovery"].rwScored, 44);
  assert.equal(byFamily["Expanded calibration (Kupiec)"].rw5, 1);
  assert.equal(byFamily["Expanded calibration (Kupiec)"].rwScored, 15);
  assert.equal(byFamily["Academic Family A (over-hedging OOS)"].holm5, 0);
  assert.equal(byFamily["Academic Family B (literature challenges)"].holm5, 1);
  assert.equal(byFamily["Academic Family A (Phase 148 RW)"].rw5, 0);
  assert.equal(byFamily["Academic Family B (Phase 148 RW)"].rw5, 1);
  assert.equal(byFamily["Academic Family D (EWMA G10 alternatives)"].rw5, 7);
  assert.equal(byFamily["Academic Family E (C9/C10)"].rw5, 1);
  assert.equal(byFamily["Academic Family F (carry-preserving hedges)"].rw5, 12);
  assert.equal(byFamily["Grand joint A–E"].rw5, 6);
  assert.equal(byFamily["Grand joint A–E"].m, 41);
  assert.equal(formatRwCell(null), "not computed");
  assert.equal(formatRwCell(16), "16");
  assert.equal(romanoWolf.publishedLedger.families[0].rw5, 16);
  assert.equal(academic.publishedLedger.nPapers, 55);
  assert.equal(academic.publishedLedger.nChallenges, 6);
});

test("Weil obstruction map is scoped to verified certificate counts and keeps unrestricted Hodge open", () => {
  assert.equal(WEIL_OBSTRUCTION.unrestrictedHodge, "open");
  assert.equal(WEIL_OBSTRUCTION.notACounterexample, true);
  assert.equal(WEIL_OBSTRUCTION.locks.S3xS3, 103);
  assert.equal(WEIL_OBSTRUCTION.locks.s3xf, 202);
  const byId = Object.fromEntries(WEIL_OBSTRUCTION.members.map((row) => [row.id, row]));
  assert.equal(byId["qi-hom-cups"].homCups, "succeed");
  assert.equal(byId["qsqrt3-schoen"].homCups, "miss");
  assert.equal(byId["qsqrt3-schoen"].labCycle, false);
  assert.equal(byId["remaining-qsqrt2"].hermitianDisc, 5);
  assert.equal(byId["remaining-qi-disc3"].hermitianDisc, 3);
  assert.equal(byId["remaining-qsqrt5"].hermitianDisc, 2);
  assert.equal(
    WEIL_OBSTRUCTION.members.every((row) => row.labCycle === false),
    true,
  );
  assert.equal(schoen609.field, "Q(sqrt(-3))");
  assert.equal(schoen609.unrestricted_HC, "open");
  assert.equal(remaining610.negative.that_numerical_match_is_a_cycle, false);
  assert.equal(remaining610.unrestricted_HC, "open");
  assert.match(WEIL_OBSTRUCTION.note, /Unrestricted Hodge remains open/);
  assert.deepEqual(WEIL_OBSTRUCTION.halfTwist.hodgeNumbers, [2, 4, 2]);
  assert.equal(WEIL_OBSTRUCTION.halfTwist.k3Type, false);
  assert.equal(WEIL_OBSTRUCTION.halfTwist.labCycle, false);
  assert.deepEqual(WEIL_OBSTRUCTION.type13.hodgeNumbers, [1, 6, 1]);
  assert.equal(WEIL_OBSTRUCTION.type13.k3Type, true);
  assert.equal(WEIL_OBSTRUCTION.type13.remainingWeilIhs, false);
  assert.deepEqual(WEIL_OBSTRUCTION.type13Cm.evenModelDiscs, [64, 4, 2500]);
  assert.deepEqual(WEIL_OBSTRUCTION.type13Cm.hodgeNumbers, [1, 6, 1]);
  assert.equal(WEIL_OBSTRUCTION.type13Cm.weilType22, false);
  assert.equal(WEIL_OBSTRUCTION.type13Cm.unrestrictedHodge, "open");
  assert.equal(WEIL_OBSTRUCTION.remainingMtKsCs.mtDerived, "SU(2,2)");
  assert.equal(WEIL_OBSTRUCTION.remainingMtKsCs.quaternionNonSplit, true);
  assert.equal(WEIL_OBSTRUCTION.remainingMtKsCs.clemensSchmidRank, 2);
  assert.equal(WEIL_OBSTRUCTION.remainingMtKsCs.independentVerifiers, 3);
  assert.equal(WEIL_OBSTRUCTION.remainingMtKsCs.unrestrictedHodge, "open");
});

test("Grand joint Romano–Wolf panel pins published 6/41, A–F 10/53, and genuine_null from SOGLIA #7 only", () => {
  assert.equal(GRAND_JOINT_RW.paperOnly, true);
  assert.equal(GRAND_JOINT_RW.notATradingEdge, true);
  assert.equal(GRAND_JOINT_RW.grandJoint.m, 41);
  assert.equal(GRAND_JOINT_RW.grandJoint.rw5[5], 7);
  assert.equal(GRAND_JOINT_RW.grandJoint.rw5[10], 6);
  assert.equal(GRAND_JOINT_RW.grandJoint.rw5[20], 10);
  assert.equal(GRAND_JOINT_RW.grandJointAF.m, 53);
  assert.equal(GRAND_JOINT_RW.grandJointAF.rw5[10], 10);
  assert.equal(GRAND_JOINT_RW.power.n80, 2854);
  assert.equal(GRAND_JOINT_RW.power.genuineNullPublished, 2);
  const byId = Object.fromEntries(GRAND_JOINT_RW.power.rows.map((row) => [row.id, row]));
  assert.equal(byId["historical-n80"].badge, "underpowered");
  assert.equal(byId["fx-vrp-semivariance-asymm-v1"].badge, "FALSIFIED");
  assert.equal(byId["kalshi-quoting-paired-flatten-v1"].badge, "FALSIFIED");
  assert.equal(byId["soglia-fx-size-cal-v1"].badge, "genuine_null");
  assert.equal(byId["fx-c10-joint-power-mde-v1"].badge, "underpowered");
});
