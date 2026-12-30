import { useMemo, useState } from "react";
import ledger from "../../data/research/power-audit-ledger.json";
import { matchesDomain } from "../lib/filterFalsification.js";
import { falsificationHref, researchHref } from "../i18n/messages.js";

const BADGE_OPTIONS = ["ALL", "FALSIFIED", "FAIL", "FAIL-N", "RETIRED", "UNDERPOWERED", "UNSCORED", "OPEN"];

export function PowerAuditLedger({ t, locale }) {
  const rows = useMemo(() => ledger.rows ?? [], []);
  const [badge, setBadge] = useState("ALL");
  const [domain, setDomain] = useState("ALL");
  const visible = useMemo(
    () =>
      rows.filter((item) => {
        if (badge !== "ALL" && item.badge !== badge) {
          return false;
        }
        if (!matchesDomain(item, domain)) {
          return false;
        }
        return true;
      }),
    [rows, badge, domain],
  );
  const base = import.meta.env.BASE_URL;
  const lang = `?lang=${encodeURIComponent(locale)}`;

  return (
    <section className="methods-article" id="power-audit-ledger" data-testid="power-audit-ledger" aria-labelledby="power-audit-heading">
      <h2 id="power-audit-heading">
        {t("falsified.powerAuditTitle", "Falsification and power-audit ledger")}
      </h2>
      <p>
        {t(
          "falsified.powerAuditLede",
          "Honest FALSIFIED, FAIL-N, RETIRED, UNDERPOWERED, and UNSCORED outcomes with the unscored spec SHA-256 versus scoring commit and n versus n80. Hodge #81 is a research OPEN card: W_K is not a lab cycle; disc-64 MW=0 is not claimed; unrestricted Hodge stays open. Not a trading edge.",
        )}
      </p>
      <form className="falsification-filter" data-testid="power-audit-filter" onSubmit={(event) => event.preventDefault()}>
        <fieldset>
          <legend>{t("falsified.powerAuditFilter", "Filter honest misses")}</legend>
          <div className="falsification-filter-grid">
            <label htmlFor="power-audit-badge">{t("falsified.powerAuditBadge", "Outcome")}</label>
            <select
              id="power-audit-badge"
              data-testid="power-audit-filter-badge"
              value={badge}
              onChange={(event) => setBadge(event.target.value)}
            >
              {BADGE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <label htmlFor="power-audit-domain">{t("falsification.filterDomain", "Domain")}</label>
            <select
              id="power-audit-domain"
              data-testid="power-audit-filter-domain"
              value={domain}
              onChange={(event) => setDomain(event.target.value)}
            >
              <option value="ALL">ALL</option>
              <option value="FX">FX</option>
              <option value="SOGLIA">SOGLIA</option>
              <option value="Hodge">Hodge</option>
              <option value="Kalshi">Kalshi</option>
              <option value="Arbitrage">Arbitrage</option>
            </select>
          </div>
        </fieldset>
      </form>
      <p className="research-flags" data-testid="power-audit-count">
        {t("falsified.powerAuditCount", "Ledger rows")}: {visible.length}
      </p>
      <div className="multiple-testing-scroll">
        <table className="multiple-testing-table" data-testid="power-audit-table">
          <caption>{t("falsified.powerAuditCaption", "Pinned Round 20 honest misses and power-audit rows")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("research.id", "Id")}</th>
              <th scope="col">{t("falsified.powerAuditBadge", "Outcome")}</th>
              <th scope="col">{t("falsified.powerAuditSample", "n / n80")}</th>
              <th scope="col">{t("methods.crossRepoSpec", "Spec SHA-256")}</th>
              <th scope="col">{t("research.note", "Note")}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id} data-testid={`power-audit-row-${row.id}`}>
                <th scope="row">
                  <a href={rowHref(row, base, lang)}>{row.id}</a>
                  <div>
                    {row.prLabel} · {row.lab}
                  </div>
                </th>
                <td>
                  <span className={`research-status is-${row.badge.toLowerCase()}`}>{row.badge}</span>
                </td>
                <td>
                  <span data-testid={`power-audit-n-${row.id}`}>
                    {row.n ?? "—"} / {row.n80 ?? row.nTarget ?? "—"}
                  </span>
                </td>
                <td>
                  <code data-testid={`power-audit-hash-${row.id}`}>{shortHash(row.specHash)}</code>
                </td>
                <td>{row.highlight}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function rowHref(row, base, lang) {
  if (row.lab === "hodge-research") {
    return `${researchHref(base)}${lang}#${row.id}`;
  }
  return `${falsificationHref(base)}${lang}#${row.id}`;
}

function shortHash(value) {
  if (!value) {
    return "—";
  }
  const hex = String(value).replace(/^sha256:/, "");
  return `${hex.slice(0, 12)}…`;
}
