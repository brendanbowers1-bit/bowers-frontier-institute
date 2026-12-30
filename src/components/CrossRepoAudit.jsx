import audit from "../../data/research/cross-repo-audit.json";

export function CrossRepoAudit({ t }) {
  return (
    <section
      className="methods-article"
      id="cross-repo-audit"
      data-testid="cross-repo-audit"
      aria-labelledby="cross-repo-audit-heading"
    >
      <h2 id="cross-repo-audit-heading">
        {t("methods.crossRepoTitle", "Cross-repo reproducibility and provenance")}
      </h2>
      <p>
        {t(
          "methods.crossRepoLede",
          "Pinned lab tips for this round: spec SHA-256, hash-chain artifact count, independent verifiers, and freshness. Spec hashes that were not published in the lab PR body fall back to the commit SHA. Paper/research only. Not a trading edge.",
        )}
      </p>
      <p className="research-flags" data-testid="cross-repo-audit-count">
        {t("methods.crossRepoCount", "Pinned PRs")}: {audit.count}
      </p>
      <div className="multiple-testing-scroll">
        <table className="multiple-testing-table" data-testid="cross-repo-audit-table">
          <caption>{t("methods.crossRepoCaption", "Round 20 lab pins")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("research.lab", "Lab")}</th>
              <th scope="col">{t("research.sourcePr", "Source PR")}</th>
              <th scope="col">{t("methods.crossRepoSpec", "Spec SHA-256")}</th>
              <th scope="col">{t("methods.crossRepoHashChain", "Hash-chain artifacts")}</th>
              <th scope="col">{t("methods.weilVerifiers", "Verifiers")}</th>
              <th scope="col">{t("methods.crossRepoFreshness", "Freshness")}</th>
            </tr>
          </thead>
          <tbody>
            {audit.pins.map((pin) => (
              <tr key={`${pin.lab}-${pin.pr}`} data-testid={`cross-repo-row-${pin.lab}-${pin.pr}`}>
                <th scope="row">
                  <code>{pin.lab}</code>
                  {pin.tip ? ` · ${t("methods.crossRepoTip", "tip")}` : ""}
                </th>
                <td>
                  <a href={pin.prUrl} rel="noreferrer noopener" target="_blank">
                    #{pin.pr}
                  </a>
                </td>
                <td>
                  <code>{shortHash(pin.specHash)}</code>
                  {pin.specPublished ? "" : ` · ${t("methods.crossRepoCommitFallback", "commit SHA")}`}
                </td>
                <td>{pin.hashChainArtifacts}</td>
                <td>{pin.independentVerifierCount}</td>
                <td>{pin.freshness}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function shortHash(value) {
  if (!value) {
    return "—";
  }
  const hex = String(value).replace(/^sha256:/, "");
  return `${hex.slice(0, 12)}…`;
}
