import auditUi from "../../data/research/replication-audit-ui.json";
import { methodsHref } from "../i18n/messages.js";

export function ReplicationAudit({ t, locale }) {
  const base = import.meta.env.BASE_URL;
  const jsonHref = `${base}replication-manifest.json`;
  const csvHref = `${base}replication-manifest.csv`;
  const featured = auditUi.featured;
  const hashChainPass = auditUi.hashChainPass;
  const sealed = auditUi.sealed;
  return (
    <section className="methods-article" id="replication-audit" data-testid="replication-audit" aria-labelledby="replication-audit-heading">
      <h2 id="replication-audit-heading">
        {t("methods.replicationTitle", "Replication and pre-registration audit")}
      </h2>
      <p>
        {t(
          "methods.replicationLede",
          "Machine-readable spec SHA-256, hash-chain provenance, independent verifier count, and sealed-holdout flags for every pinned row. Paper/research only. Not a trading edge.",
        )}
      </p>
      <p className="research-flags" data-testid="replication-audit-counts">
        {t("methods.replicationRows", "Audit rows")}: {auditUi.count}
        {" · "}
        {t("methods.replicationHashChain", "Hash-chain PASS")}: {hashChainPass}
        {" · "}
        {t("methods.replicationSealed", "Sealed holdouts")}: {sealed}
      </p>
      <p className="research-lineage-exports">
        <a href={jsonHref} data-testid="replication-json">
          {t("methods.replicationJson", "replication-manifest.json")}
        </a>
        <span aria-hidden="true"> · </span>
        <a href={csvHref} data-testid="replication-csv">
          {t("methods.replicationCsv", "replication-manifest.csv")}
        </a>
        <span aria-hidden="true"> · </span>
        <a href={`${methodsHref(base)}?lang=${encodeURIComponent(locale)}#lineage`}>
          {t("methods.lineageTitle", "Falsification chains")}
        </a>
      </p>
      <div className="multiple-testing-scroll">
        <table className="multiple-testing-table" data-testid="replication-audit-table">
          <caption>{t("methods.replicationCaption", "Newest pinned labs")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("methods.replicationId", "Id")}</th>
              <th scope="col">{t("research.sourcePr", "Source PR")}</th>
              <th scope="col">{t("falsification.lineageHash", "Pre-registration hash")}</th>
              <th scope="col">{t("methods.replicationHashChain", "Hash-chain")}</th>
              <th scope="col">{t("methods.weilVerifiers", "Verifiers")}</th>
              <th scope="col">{t("methods.holdoutTitle", "Sealed holdouts")}</th>
            </tr>
          </thead>
          <tbody>
            {featured.map((item) => (
              <tr key={item.id} data-testid={`replication-row-${item.id}`}>
                <th scope="row">
                  <code>{item.id}</code>
                </th>
                <td>
                  {item.prUrl ? (
                    <a href={item.prUrl} rel="noreferrer noopener" target="_blank">
                      {item.prUrl.split("/").slice(-1)[0]}
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
                <td>
                  <code>{shortHash(item.specHash)}</code>
                </td>
                <td>{item.hashChainStatus}</td>
                <td>{item.independentVerifierCount}</td>
                <td>{item.sealedHoldout ? t("methods.weilCycleYes", "yes") : t("methods.weilCycleNo", "no")}</td>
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
