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
