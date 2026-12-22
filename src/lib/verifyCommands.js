export const VERIFY_COMMANDS = {
  "bfi-finance-lab": "python3 scripts/validate_pit_capture_replay_identity.py",
  "bfi-arbitrage": "PYTHONPATH=. python3 run_pm_rule.py --from-observations reports/pm_rule/snapshot.json",
  "bfi-kalshi-mm":
    "python3 -c \"import hashlib,pathlib; print(hashlib.sha256(pathlib.Path('research/markout_decomp/frozen_spec.json').read_bytes()).hexdigest())\"",
};

export function verifyCommandFor(item) {
  const labCommand = item.verifyCommand ?? VERIFY_COMMANDS[item.lab] ?? "cat PIN.json";
  const hash = item.registrationHash ? `# ${item.registrationHash}\n` : "";
  return `# ${item.id}\n${hash}${labCommand}`;
}

export function isSealedHoldout(item) {
  return /sealed|origin 109|untouched|frozen/i.test(`${item.holdout ?? ""} ${item.verdict ?? ""} ${item.note ?? ""}`);
}

export function ciValue(item) {
  const metric = (item.metrics ?? []).find((row) => /95% CI/i.test(row.label));
  return metric?.value && metric.value !== "—" ? metric.value : "—";
}
