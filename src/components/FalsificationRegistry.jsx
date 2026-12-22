import { useMemo, useState } from "react";
import registry from "../../data/research/falsification.json";
import { useLocale } from "../i18n/LocaleContext.jsx";
import { methodsHref } from "../i18n/messages.js";
import { filterFalsificationRows, uniqueLabs } from "../lib/filterFalsification.js";
import { FalsificationStructuredData } from "./FalsificationStructuredData.jsx";
import { ResearchChrome } from "./ResearchChrome.jsx";
import "./ResearchResults.css";

const STATUS_KEYS = {
  FALSIFIED: "falsification.statusFalsified",
  "FAIL-N": "falsification.statusFailN",
  UNSCORED: "falsification.statusUnscored",
  PASS: "falsification.statusPass",
};

const STATUS_FALLBACKS = {
  FALSIFIED: "FALSIFIED",
  "FAIL-N": "FAIL-N",
  UNSCORED: "UNSCORED",
  PASS: "PASS",
};

function statusClass(status) {
  return `is-${status.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function FalsificationRegistry() {
  const { t, locale } = useLocale();
  const methodsScoringHref = `${methodsHref(import.meta.env.BASE_URL)}?lang=${encodeURIComponent(locale)}#scoring`;
  const hypotheses = registry.hypotheses;
  const counts = registry.statusCounts ?? {};
  const labs = useMemo(() => uniqueLabs(hypotheses), [hypotheses]);
  const [lab, setLab] = useState("ALL");
  const [verdict, setVerdict] = useState("ALL");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("registry");
  const visible = useMemo(
    () => filterFalsificationRows(hypotheses, { lab, verdict, query, sort }),
    [hypotheses, lab, verdict, query, sort],
  );
  const filtersActive = lab !== "ALL" || verdict !== "ALL" || query.trim() !== "" || sort !== "registry";

  return (
    <ResearchChrome current="falsification" structuredData={<FalsificationStructuredData />}>
      <main className="research-main" id="falsification-registry" tabIndex={-1}>
        <p className="research-kicker">{t("falsification.kicker", "Paper / research only")}</p>
        <h1>{t("falsification.title", "Falsification registry")}</h1>
        <p className="research-lede">{t("falsification.lede")}</p>
        <p className="research-flags">
          {t("disclosure.noExecution", "No execution surface · research only")} ·{" "}
          {t("falsification.noEdge", "No trading edge is claimed")}
        </p>

        <ul className="research-status-counts" aria-label={t("falsification.counts", "Registry status counts")}>
          <li>
            <strong data-testid="falsification-count-total">{hypotheses.length}</strong>
            <span>{t("research.countTotal", "Pinned rows")}</span>
          </li>
          {["FALSIFIED", "FAIL-N", "UNSCORED", "PASS"].map((status) => (
            <li key={status}>
              <strong data-testid={`falsification-count-${status}`}>{counts[status] ?? 0}</strong>
              <span>{t(STATUS_KEYS[status], STATUS_FALLBACKS[status])}</span>
            </li>
          ))}
        </ul>

        <section className="multiple-testing" aria-labelledby="multiple-testing-heading">
          <h2 id="multiple-testing-heading">
            {t("falsification.multipleTestingTitle", "Multiple testing, per lab")}
          </h2>
          <p className="multiple-testing-lede">
            {t(
              "falsification.multipleTestingLede",
              "Expected false positives = tests run × α under a naive independent-tests model. A PASS is still a pre-registered statistical gate, not a trading edge.",
            )}
          </p>
          <table className="multiple-testing-table">
            <caption>{t("falsification.multipleTestingTitle", "Multiple testing, per lab")}</caption>
            <thead>
              <tr>
                <th scope="col">{t("research.lab", "Lab")}</th>
                <th scope="col">{t("falsification.multipleTestingTests", "Tests run")}</th>
                <th scope="col">{t("falsification.multipleTestingPass", "PASS count")}</th>
                <th scope="col">{t("falsification.multipleTestingExpected", "Expected false positives")}</th>
                <th scope="col">{t("falsification.multipleTestingAlpha", "α")}</th>
              </tr>
            </thead>
            <tbody>
              {(registry.multipleTesting?.labs ?? []).map((lab) => (
                <tr key={lab.lab} data-testid={`multiple-testing-${lab.lab}`}>
                  <th scope="row">{lab.lab}</th>
                  <td data-testid={`multiple-testing-tests-${lab.lab}`}>{lab.testsRun}</td>
                  <td data-testid={`multiple-testing-pass-${lab.lab}`}>{lab.passCount}</td>
                  <td data-testid={`multiple-testing-fp-${lab.lab}`}>{lab.expectedFalsePositives.toFixed(2)}</td>
                  <td>{lab.alpha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <form
          className="falsification-filter"
          data-testid="falsification-filter"
          onSubmit={(event) => event.preventDefault()}
        >
          <fieldset>
            <legend>{t("falsification.filterLegend", "Filter and sort")}</legend>
            <div className="falsification-filter-grid">
              <label htmlFor="falsification-filter-lab">{t("falsification.filterLab", "Lab")}</label>
              <select
                id="falsification-filter-lab"
                data-testid="falsification-filter-lab"
                value={lab}
                onChange={(event) => setLab(event.target.value)}
              >
                <option value="ALL">{t("falsification.filterAll", "All")}</option>
                {labs.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>

              <label htmlFor="falsification-filter-verdict">{t("falsification.filterVerdict", "Verdict")}</label>
              <select
                id="falsification-filter-verdict"
                data-testid="falsification-filter-verdict"
                value={verdict}
                onChange={(event) => setVerdict(event.target.value)}
              >
                <option value="ALL">{t("falsification.filterAll", "All")}</option>
                <option value="PASS">{t("falsification.statusPass", "PASS")}</option>
                <option value="FAIL">{t("falsification.statusFail", "FAIL")}</option>
                <option value="FAIL-N">{t("falsification.statusFailN", "FAIL-N")}</option>
                <option value="FALSIFIED">{t("falsification.statusFalsified", "FALSIFIED")}</option>
              </select>

              <label htmlFor="falsification-filter-query">{t("falsification.filterSearch", "Search id or title")}</label>
              <input
                id="falsification-filter-query"
                data-testid="falsification-filter-query"
                type="search"
                autoComplete="off"
                spellCheck="false"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("falsification.filterSearchPlaceholder", "id, title, or PR")}
              />

              <label htmlFor="falsification-filter-sort">{t("falsification.filterSort", "Sort")}</label>
              <select
                id="falsification-filter-sort"
                data-testid="falsification-filter-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="registry">{t("falsification.sortRegistry", "Registry order")}</option>
                <option value="lab">{t("falsification.sortLab", "Lab")}</option>
                <option value="verdict">{t("falsification.sortVerdict", "Verdict")}</option>
                <option value="id">{t("falsification.sortId", "ID")}</option>
              </select>
            </div>
            <div className="falsification-filter-actions">
              <p
                className="falsification-filter-count"
                data-testid="falsification-filter-count"
                aria-live="polite"
              >
                {t("falsification.filterShowing", "Showing {shown} of {total}")
                  .replace("{shown}", String(visible.length))
                  .replace("{total}", String(hypotheses.length))}
              </p>
              <button
                type="button"
                data-testid="falsification-filter-reset"
                disabled={!filtersActive}
                onClick={() => {
                  setLab("ALL");
                  setVerdict("ALL");
                  setQuery("");
                  setSort("registry");
                }}
              >
                {t("falsification.filterReset", "Reset filters")}
              </button>
            </div>
          </fieldset>
        </form>

        {hypotheses.length === 0 ? (
          <p>{t("falsification.empty", "No falsification rows published.")}</p>
        ) : visible.length === 0 ? (
          <p data-testid="falsification-filter-empty">{t("falsification.filterEmpty", "No rows match these filters.")}</p>
        ) : (
          <ol className="research-list">
            {visible.map((item) => (
              <li className="research-card" key={item.id} data-hypothesis-id={item.id}>
                <div className="research-card-head">
                  <h2>{item.title}</h2>
                  <span className={`research-status ${statusClass(item.displayStatus)}`}>
                    {t(STATUS_KEYS[item.displayStatus], STATUS_FALLBACKS[item.displayStatus])}
                  </span>
                </div>
                <dl className="research-meta">
                  <div>
                    <dt>{t("research.lab", "Lab")}</dt>
                    <dd>{item.lab}</dd>
                  </div>
                  <div>
                    <dt>{t("research.sample", "n")}</dt>
                    <dd>{item.n == null ? "—" : Number(item.n).toLocaleString("en-US")}</dd>
                  </div>
                  <div>
                    <dt>{t("research.sourcePr", "Source PR")}</dt>
                    <dd>
                      {item.prUrl ? (
                        <a href={item.prUrl} rel="noreferrer noopener" target="_blank">
                          {item.prLabel}
                        </a>
                      ) : (
                        t("falsification.noPr", "No source PR")
                      )}
                    </dd>
                  </div>
                </dl>
                <h3>{t("research.hypothesis", "Hypothesis")}</h3>
                <p>{item.hypothesis}</p>
                <h3>{t("research.holdout", "Holdout")}</h3>
                <p>{item.holdout}</p>
                <h3>{t("research.metrics", "Holdout metrics")}</h3>
                <ul className="research-metrics">
                  {(item.metrics ?? []).map((metric) => (
                    <li key={`${item.id}-${metric.label}`}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                      {metric.detail ? <em>{metric.detail}</em> : null}
                    </li>
                  ))}
                </ul>
                <h3>{t("research.verdict", "Verdict")}</h3>
                <p className="research-verdict">{item.verdict}</p>
                <p className="research-methods-link">
                  <a href={methodsScoringHref}>{t("research.methodsLink", "How this was scored")}</a>
                </p>
                {item.registrationHash ? (
                  <p className="research-hash">
                    {t("research.hash", "Registration hash")}: {item.registrationHash}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        )}
      </main>
    </ResearchChrome>
  );
}
