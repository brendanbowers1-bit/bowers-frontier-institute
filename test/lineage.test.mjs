import assert from "node:assert/strict";
import test from "node:test";
import hypotheses from "../data/research/hypotheses.json" with { type: "json" };
import falsification from "../data/research/falsification.json" with { type: "json" };
import {
  FEATURED_LINEAGE_TIPS,
  attachLineage,
  lineageChain,
  predecessorIdFor,
  verifyCommandForLineage,
} from "../src/lib/lineage.js";

test("Round 12 pins name published predecessors and lab verify commands", () => {
  const research = Object.fromEntries(hypotheses.hypotheses.map((item) => [item.id, item]));
  const falsif = Object.fromEntries(falsification.hypotheses.map((item) => [item.id, item]));

  assert.equal(research["fx-garch-evt-xi-bound"].predecessorId, "fx-garch-evt-other-five");
  assert.equal(research["fx-garch-evt-xi-bound"].verifyCommand, "python3 scripts/validate_fx_garch_evt_xi_bound.py");
  assert.equal(falsif["fx-garch-evt-xi-bound-v1"].predecessorId, "fx-garch-evt-eurcad-overconservative-v1");
  assert.equal(falsif["fx-garch-evt-xi-bound-v1"].verifyCommand, "python3 scripts/validate_fx_garch_evt_xi_bound.py");

  assert.equal(research["fx-vrp-robust-placebo"].predecessorId, "fx-vrp-dispersion-proxy");
  assert.equal(research["fx-vrp-robust-placebo"].verifyCommand, "python3 scripts/validate_fx_vrp_robust_placebo.py");
  assert.equal(falsif["fx-vrp-robust-placebo-v1"].predecessorId, "fx-vrp-dispersion-proxy-v1");

  assert.equal(research["hodge-iter-608-k3-mt-kummer"].predecessorId, "hodge-iter-607-mt-decomposition");
  assert.equal(research["hodge-iter-608-k3-mt-kummer"].verifyCommand, "python3 research/scripts/verify_608.py");

  assert.equal(research["fx-vrp-oos-spa"].predecessorId, "fx-vrp-robust-placebo");
  assert.equal(research["fx-vrp-oos-spa"].verifyCommand, "python3 scripts/validate_fx_vrp_oos_spa.py");
  assert.equal(falsif["fx-vrp-oos-spa-v1"].predecessorId, "fx-vrp-robust-placebo-v1");
  assert.equal(research["fx-vrp-idiosyncratic-resid"].predecessorId, "fx-vrp-oos-spa");
  assert.equal(research["fx-romano-wolf-ledger"].predecessorId, "fx-rounds-1-10-holm-bh-ledger");
  assert.equal(research["hodge-iter-609-schoen-qsqrt3"].predecessorId, "hodge-iter-608-k3-mt-kummer");
  assert.equal(research["hodge-iter-610-remaining-weil"].predecessorId, "hodge-iter-609-schoen-qsqrt3");
  assert.equal(research["hodge-iter-610-remaining-weil"].verifyCommand, "python3 research/scripts/verify_610.py");
  assert.equal(research["fx-phase150-grand-joint"].predecessorId, "fx-phase149-ewma-decomp");
  assert.equal(research["fx-phase150-grand-joint"].verifyCommand, "python3 scripts/validate_phase150_academic_suite.py");
  assert.equal(research["hodge-iter-611-van-geemen"].predecessorId, "hodge-iter-610-remaining-weil");
  assert.equal(research["hodge-iter-611-van-geemen"].verifyCommand, "python3 research/scripts/verify_611.py");
  assert.equal(research["hodge-iter-612-type13"].predecessorId, "hodge-iter-611-van-geemen");
  assert.equal(research["hodge-iter-612-type13"].verifyCommand, "python3 research/scripts/verify_612.py");
  assert.equal(research["hodge-iter-613-type13-cm"].predecessorId, "hodge-iter-612-type13");
  assert.equal(research["hodge-iter-613-type13-cm"].verifyCommand, "python3 research/scripts/verify_613.py");
  assert.equal(research["hodge-iter-614-remaining-mt"].predecessorId, "hodge-iter-613-type13-cm");
  assert.equal(research["hodge-iter-614-remaining-mt"].verifyCommand, "python3 research/scripts/verify_614.py");
  assert.equal(research["hodge-iter-615-weierstrass"].predecessorId, "hodge-iter-614-remaining-mt");
  assert.equal(research["hodge-iter-615-weierstrass"].verifyCommand, "python3 research/scripts/verify_615.py");
  assert.equal(research["hodge-iter-616-lmhs"].predecessorId, "hodge-iter-615-weierstrass");
  assert.equal(research["hodge-iter-616-lmhs"].verifyCommand, "python3 research/scripts/verify_616.py");
  assert.equal(research["hodge-iter-617-lefschetz"].predecessorId, "hodge-iter-616-lmhs");
  assert.equal(research["hodge-iter-617-lefschetz"].verifyCommand, "python3 research/scripts/verify_617.py");
  assert.equal(research["fx-hml-fx-nested-span"].predecessorId, "fx-hml-fx-phase161");
  assert.equal(research["kalshi-no-arb-frontier"].predecessorId, "kalshi-structural-scanner");
  assert.equal(research["fx-phase159-c11-reconcile"].predecessorId, "fx-c11-rate-gap-closed");
  assert.equal(research["soglia-fx-em-pre2015-holdout"].predecessorId, "soglia-fx-vol-targeted-basket");
  assert.equal(research["fx-phase151-utility-frontier"].predecessorId, "fx-phase150-grand-joint");
  assert.equal(research["soglia-fx-size-cal"].predecessorId, "soglia-fx-real-audit");
  assert.equal(research["kalshi-quoting-paired-flatten"].predecessorId, "kalshi-quoting-onesided-lag-idle");
  assert.equal(falsif["fx-vrp-semivariance-asymm-v1"].predecessorId, "fx-vrp-cw-cost-regime-factor-v1");
  assert.equal(falsif["fx-phase150-joint-rw-synthesis-v1"].verifyCommand, "python3 scripts/validate_phase150_academic_suite.py");
});

test("lineage chains walk published predecessors without inventing unpublished links", () => {
  const byId = Object.fromEntries(hypotheses.hypotheses.map((item) => [item.id, item]));
  const chain = lineageChain("fx-garch-evt-xi-bound", byId).map((item) => item.id);
  assert.deepEqual(chain, ["fx-garch-evt-xi-bound", "fx-garch-evt-other-five", "fx-eurchf-garch-evt"]);
  const hodge = lineageChain("hodge-iter-608-k3-mt-kummer", byId).map((item) => item.id);
  assert.equal(hodge[0], "hodge-iter-608-k3-mt-kummer");
  assert.equal(hodge.includes("hodge-iter-607-mt-decomposition"), true);
  assert.equal(hodge.includes("hodge-picard-bound"), true);
  for (const item of hypotheses.hypotheses) {
    assert.equal(typeof item.verifyCommand, "string");
    assert.notEqual(item.verifyCommand, "");
    const predecessor = predecessorIdFor(item);
    if (predecessor) {
      assert.equal(Boolean(byId[predecessor]), true, `${item.id} predecessor ${predecessor} is unpublished`);
    }
  }
});

test("featured lineage tips exist in the pinned books", () => {
  const researchIds = new Set(hypotheses.hypotheses.map((item) => item.id));
  const falsificationIds = new Set(falsification.hypotheses.map((item) => item.id));
  for (const id of FEATURED_LINEAGE_TIPS) {
    assert.equal(researchIds.has(id) || falsificationIds.has(id), true, id);
  }
});

test("attachLineage fills missing predecessor and verify fields from the published map", () => {
  const filled = attachLineage({ id: "fx-har-rs-v2", lab: "bfi-finance-lab" });
  assert.equal(filled.predecessorId, "fx-har-rs");
  assert.match(verifyCommandForLineage(filled), /python3/);
});
