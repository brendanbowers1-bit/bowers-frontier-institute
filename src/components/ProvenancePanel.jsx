import pit from "../../vendor/labs/bfi-finance-lab/pit_capture_versions.json";
import { VERIFY_COMMANDS } from "../lib/verifyCommands.js";

const PHASE133 =
  pit.snapshots.find((item) => item.id === "phase133") ?? {
    sha256: pit.locked_capture_sha256,
    last_observation_date: pit.locked_last_observation_date,
    mutable: false,
  };
const PHASE144 = pit.snapshots.find((item) => item.id === "phase144");

const PHASE133_SHA256 = PHASE133.sha256;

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
            {Object.entries(VERIFY_COMMANDS)
              .filter(([lab]) => lab === "bfi-finance-lab" || lab === "bfi-arbitrage" || lab === "bfi-kalshi-mm")
              .map(([lab, command]) => (
              <li key={lab}>
                <span>{lab}</span>
                <pre>
                  <code data-testid={`provenance-cmd-${lab}`}>{command}</code>
                </pre>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
