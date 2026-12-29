import { VERIFY_COMMANDS } from "./verifyCommands.js";

/** Published predecessor links only. Roots have no predecessor. */
export const PREDECESSORS = {
  "fx-garch-evt-xi-bound": "fx-garch-evt-other-five",
  "fx-garch-evt-xi-bound-v1": "fx-garch-evt-eurcad-overconservative-v1",
  "fx-garch-evt-other-five": "fx-eurchf-garch-evt",
  "fx-garch-evt-other-five-v1": "fx-eurchf-garch-evt-pot-var-99-v1",
  "fx-garch-evt-eurcad-overconservative-v1": "fx-eurchf-garch-evt-pot-var-99-v1",
  "fx-vrp-robust-placebo": "fx-vrp-dispersion-proxy",
  "fx-vrp-robust-placebo-v1": "fx-vrp-dispersion-proxy-v1",
  "fx-vrp-oos-spa": "fx-vrp-robust-placebo",
  "fx-vrp-oos-spa-v1": "fx-vrp-robust-placebo-v1",
  "fx-vrp-idiosyncratic-resid": "fx-vrp-oos-spa",
  "fx-vrp-idiosyncratic-resid-v1": "fx-vrp-oos-spa-v1",
  "fx-romano-wolf-ledger": "fx-rounds-1-10-holm-bh-ledger",
  "fx-romano-wolf-ledger-v1": "fx-rounds-1-10-holm-bh-ledger-v1",
  "fx-phase147-academic-suite": "fx-vrp-robust-placebo",
  "fx-overhedge-replication-v1": "fx-vrp-robust-placebo-v1",
  "fx-challenge-perold-schulman-v1": "fx-overhedge-replication-v1",
  "fx-challenge-fama-lrv-carry-v1": "fx-overhedge-replication-v1",
  "fx-challenge-campbell-safehaven-v1": "fx-overhedge-replication-v1",
  "fx-challenge-dynamic-vs-structural-v1": "fx-overhedge-replication-v1",
  "fx-challenge-siloed-vs-netted-v1": "fx-overhedge-replication-v1",
  "fx-challenge-meese-rogoff-ml-v1": "fx-overhedge-replication-v1",
  "fx-phase147-academic-ledger-v1": "fx-overhedge-replication-v1",
  "fx-rw-block-sensitivity": "fx-romano-wolf-ledger",
  "fx-rw-block-sensitivity-v1": "fx-romano-wolf-ledger-v1",
  "fx-vrp-cw-cost-regime-factor": "fx-vrp-idiosyncratic-resid",
  "fx-vrp-cw-cost-regime-factor-v1": "fx-vrp-idiosyncratic-resid-v1",
  "fx-vrp-semivariance-asymm": "fx-vrp-cw-cost-regime-factor",
  "fx-vrp-semivariance-asymm-v1": "fx-vrp-cw-cost-regime-factor-v1",
  "fx-phase148-academic-rw": "fx-phase147-academic-suite",
  "fx-phase148-romano-wolf-ledger-v1": "fx-phase147-academic-ledger-v1",
  "fx-overhedge-netting-stress-v1": "fx-overhedge-replication-v1",
  "fx-challenge-ewma-g10-stress-v1": "fx-challenge-meese-rogoff-ml-v1",
  "fx-challenge-carry-crash-skew-v1": "fx-challenge-ewma-g10-stress-v1",
  "fx-challenge-forward-premium-nonlin-v1": "fx-challenge-carry-crash-skew-v1",
  "fx-phase149-ewma-decomp": "fx-phase148-academic-rw",
  "fx-ewma-g10-decomp-v1": "fx-challenge-ewma-g10-stress-v1",
  "fx-lrv-carry-boundary-v1": "fx-challenge-fama-lrv-carry-v1",
  "fx-challenge-momentum-value-v1": "fx-challenge-forward-premium-nonlin-v1",
  "fx-challenge-dollar-vol-hedge-v1": "fx-challenge-momentum-value-v1",
  "fx-phase149-academic-ledger-v1": "fx-phase148-romano-wolf-ledger-v1",
  "fx-phase150-grand-joint": "fx-phase149-ewma-decomp",
  "fx-carry-preserving-hedge-v1": "fx-ewma-g10-decomp-v1",
  "fx-c10-hml-dvol-stress-v1": "fx-challenge-dollar-vol-hedge-v1",
  "fx-phase150-joint-rw-synthesis-v1": "fx-phase149-academic-ledger-v1",
  "fx-phase150-academic-ledger-v1": "fx-phase150-joint-rw-synthesis-v1",
  "fx-eurchf-ortho-lowvol-diag": "fx-vrp-cw-cost-regime-factor",
  "fx-eurchf-ortho-lowvol-diag-v1": "fx-vrp-cw-cost-regime-factor-v1",
  "fx-har-term-slope-dispersion": "fx-har-shrink-factor",
  "fx-har-term-slope-dispersion-v1": "fx-har-shrink-factor-v1",
  "fx-rw-survivor-regime-stability": "fx-rw-block-sensitivity",
  "fx-rw-survivor-regime-stability-v1": "fx-rw-block-sensitivity-v1",
  "fx-phase151-utility-frontier": "fx-phase150-grand-joint",
  "fx-utility-frontier-v1": "fx-carry-preserving-hedge-v1",
  "fx-c10-joint-power-mde": "fx-phase151-utility-frontier",
  "fx-c10-joint-power-mde-v1": "fx-c10-hml-dvol-stress-v1",
  "fx-challenge-lr-imbalance-v1": "fx-challenge-dollar-vol-hedge-v1",
  "fx-challenge-menkhoff-mom-combo-v1": "fx-challenge-lr-imbalance-v1",
  "fx-phase151-academic-ledger": "fx-c10-joint-power-mde",
  "fx-phase151-academic-ledger-v1": "fx-phase150-academic-ledger-v1",
  "hodge-iter-612-type13": "hodge-iter-611-van-geemen",
  "soglia-fx-size-cal": "soglia-fx-real-audit",
  "soglia-fx-size-cal-v1": "soglia-fx-real-audit-v1",
  "arb-round10-holm-ledger": "arb-holm-bh-dsr-ledger",
  "arb-round10-holm-bh-dsr-ledger-v1": "arb-holm-bh-dsr-ledger-v1",
  "arb-late-oracle-family": "arb-power-audit-n2854",
  "pm-late-oracle-family-v1": "pm-yes-no-complement-lastprint-v1",
  "arb-comp-collection-harness": "arb-late-oracle-family",
  "pm-comp-collection-harness-v1": "pm-late-oracle-family-v1",
  "kalshi-regime-archetype": "kalshi-quoting-paired-flatten",
  "kalshi-regime-archetype-bucket-grid-v1": "kalshi-quoting-paired-flatten-v1",
  "kalshi-quoting-intra-window-timestamp": "kalshi-regime-archetype",
  "kalshi-quoting-intra-window-timestamp-v1": "kalshi-regime-archetype-bucket-grid-v1",
  "hodge-iter-611-van-geemen": "hodge-iter-610-remaining-weil",
  "arb-power-audit-n2854": "arb-holm-bh-dsr-ledger",
  "pm-yes-no-complement-lastprint-v1": "arb-holm-bh-dsr-ledger-v1",
  "kalshi-quoting-paired-flatten": "kalshi-quoting-onesided-lag-idle",
  "kalshi-quoting-paired-flatten-v1": "kalshi-quoting-onesided-lag-idle-v1",
  "hodge-iter-610-remaining-weil": "hodge-iter-609-schoen-qsqrt3",
  "hodge-iter-609-schoen-qsqrt3": "hodge-iter-608-k3-mt-kummer",
  "hodge-iter-608-k3-mt-kummer": "hodge-iter-607-mt-decomposition",
  "hodge-iter-607-mt-decomposition": "hodge-iter-606-nonsplit-weil",
  "hodge-iter-606-nonsplit-weil": "hodge-iter-605-product-formula",
  "hodge-iter-605-product-formula": "hodge-fivefold-123",
  "hodge-fivefold-123": "hodge-picard-bound",
  "hodge-fermat-404": "hodge-picard-bound",
  "hodge-hc-604-weil": "hodge-end-hdg",
  "fx-har-rs-v2": "fx-har-rs",
  "fx-har-rs-semivariance-v2": "fx-har-rs-semivariance-v1",
};

export const VERIFY_OVERRIDES = {
  "fx-garch-evt-xi-bound": "python3 scripts/validate_fx_garch_evt_xi_bound.py",
  "fx-garch-evt-xi-bound-v1": "python3 scripts/validate_fx_garch_evt_xi_bound.py",
  "fx-vrp-robust-placebo": "python3 scripts/validate_fx_vrp_robust_placebo.py",
  "fx-vrp-robust-placebo-v1": "python3 scripts/validate_fx_vrp_robust_placebo.py",
  "fx-vrp-dispersion-proxy": "python3 scripts/validate_fx_vrp_dispersion_proxy.py",
  "fx-vrp-dispersion-proxy-v1": "python3 scripts/validate_fx_vrp_dispersion_proxy.py",
  "fx-vrp-oos-spa": "python3 scripts/validate_fx_vrp_oos_spa.py",
  "fx-vrp-oos-spa-v1": "python3 scripts/validate_fx_vrp_oos_spa.py",
  "fx-vrp-idiosyncratic-resid": "python3 scripts/validate_fx_vrp_idiosyncratic_resid.py",
  "fx-vrp-idiosyncratic-resid-v1": "python3 scripts/validate_fx_vrp_idiosyncratic_resid.py",
  "fx-romano-wolf-ledger": "python3 scripts/validate_fx_romano_wolf_ledger.py",
  "fx-romano-wolf-ledger-v1": "python3 scripts/validate_fx_romano_wolf_ledger.py",
  "fx-phase147-academic-suite": "python3 scripts/validate_phase147_academic_suite.py",
  "fx-overhedge-replication-v1": "python3 scripts/validate_phase147_academic_suite.py",
  "fx-challenge-perold-schulman-v1": "python3 scripts/validate_phase147_academic_suite.py",
  "fx-challenge-fama-lrv-carry-v1": "python3 scripts/validate_phase147_academic_suite.py",
  "fx-challenge-campbell-safehaven-v1": "python3 scripts/validate_phase147_academic_suite.py",
  "fx-challenge-dynamic-vs-structural-v1": "python3 scripts/validate_phase147_academic_suite.py",
  "fx-challenge-siloed-vs-netted-v1": "python3 scripts/validate_phase147_academic_suite.py",
  "fx-challenge-meese-rogoff-ml-v1": "python3 scripts/validate_phase147_academic_suite.py",
  "fx-phase147-academic-ledger-v1": "python3 scripts/validate_phase147_academic_suite.py",
  "fx-rw-block-sensitivity": "python3 scripts/validate_fx_rw_block_sensitivity.py",
  "fx-rw-block-sensitivity-v1": "python3 scripts/validate_fx_rw_block_sensitivity.py",
  "fx-vrp-cw-cost-regime-factor": "python3 scripts/validate_fx_vrp_cw_stress.py",
  "fx-vrp-cw-cost-regime-factor-v1": "python3 scripts/validate_fx_vrp_cw_stress.py",
  "fx-vrp-semivariance-asymm": "python3 scripts/validate_fx_vrp_semivariance_asymm.py",
  "fx-vrp-semivariance-asymm-v1": "python3 scripts/validate_fx_vrp_semivariance_asymm.py",
  "fx-phase148-academic-rw": "python3 scripts/validate_phase148_academic_suite.py",
  "fx-phase148-romano-wolf-ledger-v1": "python3 scripts/validate_phase148_academic_suite.py",
  "fx-overhedge-netting-stress-v1": "python3 scripts/validate_phase148_academic_suite.py",
  "fx-challenge-ewma-g10-stress-v1": "python3 scripts/validate_phase148_academic_suite.py",
  "fx-challenge-carry-crash-skew-v1": "python3 scripts/validate_phase148_academic_suite.py",
  "fx-challenge-forward-premium-nonlin-v1": "python3 scripts/validate_phase148_academic_suite.py",
  "fx-phase149-ewma-decomp": "python3 scripts/validate_phase149_academic_suite.py",
  "fx-ewma-g10-decomp-v1": "python3 scripts/validate_phase149_academic_suite.py",
  "fx-lrv-carry-boundary-v1": "python3 scripts/validate_phase149_academic_suite.py",
  "fx-challenge-momentum-value-v1": "python3 scripts/validate_phase149_academic_suite.py",
  "fx-challenge-dollar-vol-hedge-v1": "python3 scripts/validate_phase149_academic_suite.py",
  "fx-phase149-academic-ledger-v1": "python3 scripts/validate_phase149_academic_suite.py",
  "fx-phase150-grand-joint": "python3 scripts/validate_phase150_academic_suite.py",
  "fx-carry-preserving-hedge-v1": "python3 scripts/validate_phase150_academic_suite.py",
  "fx-c10-hml-dvol-stress-v1": "python3 scripts/validate_phase150_academic_suite.py",
  "fx-phase150-joint-rw-synthesis-v1": "python3 scripts/validate_phase150_academic_suite.py",
  "fx-phase150-academic-ledger-v1": "python3 scripts/validate_phase150_academic_suite.py",
  "fx-eurchf-ortho-lowvol-diag": "python3 scripts/validate_fx_eurchf_ortho_lowvol.py",
  "fx-eurchf-ortho-lowvol-diag-v1": "python3 scripts/validate_fx_eurchf_ortho_lowvol.py",
  "fx-har-term-slope-dispersion": "python3 scripts/validate_fx_har_term_slope_dispersion.py",
  "fx-har-term-slope-dispersion-v1": "python3 scripts/validate_fx_har_term_slope_dispersion.py",
  "fx-rw-survivor-regime-stability": "python3 scripts/validate_fx_rw_survivor_regime.py",
  "fx-rw-survivor-regime-stability-v1": "python3 scripts/validate_fx_rw_survivor_regime.py",
  "fx-phase151-utility-frontier": "python3 scripts/validate_phase151_academic_suite.py",
  "fx-utility-frontier-v1": "python3 scripts/validate_phase151_academic_suite.py",
  "fx-c10-joint-power-mde": "python3 scripts/validate_phase151_academic_suite.py",
  "fx-c10-joint-power-mde-v1": "python3 scripts/validate_phase151_academic_suite.py",
  "fx-challenge-lr-imbalance-v1": "python3 scripts/validate_phase151_academic_suite.py",
  "fx-challenge-menkhoff-mom-combo-v1": "python3 scripts/validate_phase151_academic_suite.py",
  "fx-phase151-academic-ledger": "python3 scripts/validate_phase151_academic_suite.py",
  "fx-phase151-academic-ledger-v1": "python3 scripts/validate_phase151_academic_suite.py",
  "hodge-iter-612-type13": "python3 research/scripts/verify_612.py",
  "soglia-fx-real-audit": "python3 -m soglia.verify --fixture public-fx-512",
  "soglia-fx-real-audit-v1": "python3 -m soglia.verify --fixture public-fx-512",
  "soglia-fx-size-cal": "python3 -m soglia.verify --fixture public-fx-2816",
  "soglia-fx-size-cal-v1": "python3 -m soglia.verify --fixture public-fx-2816",
  "arb-round10-holm-ledger": "PYTHONPATH=. python3 -m research.falsification.multiple_testing write",
  "arb-round10-holm-bh-dsr-ledger-v1": "PYTHONPATH=. python3 -m research.falsification.multiple_testing write",
  "arb-late-oracle-family": "PYTHONPATH=. python3 run_pm_latefam.py --from-observations pm_latefam/recorded/pin_replay.json",
  "pm-late-oracle-family-v1": "PYTHONPATH=. python3 run_pm_latefam.py --from-observations pm_latefam/recorded/pin_replay.json",
  "arb-comp-collection-harness": "PYTHONPATH=. python3 -m research.comp_harness",
  "pm-comp-collection-harness-v1": "PYTHONPATH=. python3 -m research.comp_harness",
  "kalshi-regime-archetype": "make regime-decomp-fixture",
  "kalshi-regime-archetype-bucket-grid-v1": "make regime-decomp-fixture",
  "kalshi-quoting-intra-window-timestamp": "make regime-decomp-fixture",
  "kalshi-quoting-intra-window-timestamp-v1": "make regime-decomp-fixture",
  "hodge-iter-611-van-geemen": "python3 research/scripts/verify_611.py",
  "arb-holm-bh-dsr-ledger": "PYTHONPATH=. python3 -m research.falsification.multiple_testing write",
  "arb-holm-bh-dsr-ledger-v1": "PYTHONPATH=. python3 -m research.falsification.multiple_testing write",
  "arb-power-audit-n2854": "PYTHONPATH=. python3 -m research.power_audit",
  "pm-yes-no-complement-lastprint-v1": "PYTHONPATH=. python3 -m research.power_audit",
  "kalshi-quoting-paired-flatten": "make paired-flatten-fixture",
  "kalshi-quoting-paired-flatten-v1": "make paired-flatten-fixture",
  "hodge-iter-610-remaining-weil": "python3 research/scripts/verify_610.py",
  "hodge-iter-609-schoen-qsqrt3": "python3 research/scripts/verify_609.py",
  "hodge-iter-608-k3-mt-kummer": "python3 research/scripts/verify_608.py",
  "hodge-iter-607-mt-decomposition": "python3 research/scripts/verify_608.py",
  "hodge-iter-606-nonsplit-weil": "python3 research/scripts/verify_608.py",
  "hodge-iter-605-product-formula": "python3 research/scripts/verify_608.py",
};

export function predecessorIdFor(item) {
  return item.predecessorId ?? PREDECESSORS[item.id] ?? null;
}

export function verifyCommandForLineage(item) {
  if (item.verifyCommand) {
    return item.verifyCommand;
  }
  if (VERIFY_OVERRIDES[item.id]) {
    return VERIFY_OVERRIDES[item.id];
  }
  return VERIFY_COMMANDS[item.lab] ?? "cat PIN.json";
}

export function attachLineage(item) {
  const predecessorId = predecessorIdFor(item);
  return {
    ...item,
    predecessorId,
    verifyCommand: verifyCommandForLineage(item),
  };
}

export function lineageChain(id, byId, seen = new Set()) {
  const chain = [];
  let current = id;
  while (current && byId[current] && !seen.has(current)) {
    seen.add(current);
    chain.push(byId[current]);
    current = predecessorIdFor(byId[current]);
  }
  return chain;
}

export function lineageRoots(items) {
  const ids = new Set(items.map((item) => item.id));
  const referenced = new Set(items.map((item) => predecessorIdFor(item)).filter((id) => id && ids.has(id)));
  return items.filter((item) => !referenced.has(item.id));
}

export const FEATURED_LINEAGE_TIPS = [
  "fx-phase151-academic-ledger",
  "hodge-iter-612-type13",
  "soglia-fx-size-cal",
  "fx-phase150-grand-joint",
  "fx-vrp-semivariance-asymm",
  "hodge-iter-611-van-geemen",
  "fx-vrp-idiosyncratic-resid",
  "fx-romano-wolf-ledger",
  "hodge-iter-610-remaining-weil",
  "fx-vrp-oos-spa-v1",
  "fx-phase147-academic-ledger-v1",
  "fx-garch-evt-xi-bound",
  "fx-vrp-robust-placebo",
  "hodge-iter-608-k3-mt-kummer",
  "fx-garch-evt-xi-bound-v1",
  "fx-vrp-robust-placebo-v1",
];
