import pit from "../../vendor/labs/bfi-finance-lab/pit_capture_versions.json";

const PHASE133 =
  pit.snapshots.find((item) => item.id === "phase133") ?? {
    sha256: pit.locked_capture_sha256,
    last_observation_date: pit.locked_last_observation_date,
    mutable: false,
  };
const PHASE144 = pit.snapshots.find((item) => item.id === "phase144");

const PHASE133_SHA256 = PHASE133.sha256;
const VERIFY_COMMANDS = [
  {
    lab: "bfi-finance-lab",
    command: "python3 scripts/validate_pit_capture_replay_identity.py",
  },
  {
    lab: "bfi-arbitrage",
    command: "PYTHONPATH=. python3 run_pm_rule.py --from-observations reports/pm_rule/snapshot.json",
  },
  {
    lab: "bfi-kalshi-mm",
    command:
      "python3 -c \"import hashlib,pathlib; print(hashlib.sha256(pathlib.Path('research/markout_decomp/frozen_spec.json').read_bytes()).hexdigest())\"",
  },
];

export function ProvenancePanel({ t, variant = "full" }) {
  const compact = variant === "compact";

  return (
    <section className={`provenance-panel${compact ? " is-compact" : ""}`} id="provenance" aria-labelledby="provenance-heading">
      <h2 id="provenance-heading">{t("methods.provenanceTitle", "Provenance and reproducibility")}</h2>
      <p>{t("methods.provenanceLede")}</p>
      <dl className="provenance-dl">
        <div>
          <dt>{t("methods.provenancePhase133", "Frozen phase133 SHA-256")}</dt>
          <dd>
            <code data-testid="provenance-phase133">{PHASE133_SHA256}</code>
          </dd>
        </div>
        <div>
          <dt>{t("methods.provenancePhase144", "phase144 PIT")}</dt>
          <dd>
            {PHASE144 ? (
              <>
                <code data-testid="provenance-phase144">{PHASE144.sha256}</code>
                <span>
                  {t("methods.provenanceOverlap", "last {date}; overlap bit-identical")
                    .replace("{date}", PHASE144.last_observation_date)}
                </span>
              </>
            ) : null}
          </dd>
        </div>
        <div>
          <dt>{t("methods.provenanceSealed", "Sealed holdouts")}</dt>
          <dd data-testid="provenance-sealed">{t("methods.provenanceSealedBody")}</dd>
        </div>
      </dl>
      {compact ? null : (
        <>
          <h3>{t("methods.provenanceVerifyTitle", "Verification commands")}</h3>
          <p>{t("methods.provenanceVerifyLede")}</p>
          <ol className="provenance-commands">
            {VERIFY_COMMANDS.map((item) => (
              <li key={item.lab}>
                <span>{item.lab}</span>
                <pre>
                  <code data-testid={`provenance-cmd-${item.lab}`}>{item.command}</code>
                </pre>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
