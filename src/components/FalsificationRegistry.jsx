import { useEffect, useMemo, useRef, useState } from "react";
import registry from "../../data/research/falsification.json";
import { useLocale } from "../i18n/LocaleContext.jsx";
import { methodsHref } from "../i18n/messages.js";
import { filterFalsificationRows, isPreReg, isRetired, uniqueLabs } from "../lib/filterFalsification.js";
import { SpecBeforeScoreBadge } from "./SpecBeforeScoreBadge.jsx";
import { falsificationEntryBibtex } from "../lib/citations.js";
import { ciValue, isSealedHoldout, verifyCommandFor } from "../lib/verifyCommands.js";
import { CopyBibtex } from "./CopyBibtex.jsx";
import { FalsificationStructuredData } from "./FalsificationStructuredData.jsx";
import { HypothesisLineage } from "./HypothesisLineage.jsx";
import { ResearchChrome } from "./ResearchChrome.jsx";
import { GrandJointRwPanel } from "./GrandJointRwPanel.jsx";
import { RomanoWolfComparison } from "./RomanoWolfComparison.jsx";
import "./ResearchResults.css";

const STATUS_KEYS = {
  FALSIFIED: "falsification.statusFalsified",
  "FAIL-N": "falsification.statusFailN",
  UNSCORED: "falsification.statusUnscored",
  PASS: "falsification.statusPass",
  "PRE-REG": "falsification.statusPrereg",
  RETIRED: "falsification.statusRetired",
};

const STATUS_FALLBACKS = {
  FALSIFIED: "FALSIFIED",
  "FAIL-N": "FAIL-N",
  UNSCORED: "UNSCORED",
  PASS: "PASS",
  "PRE-REG": "PRE-REG",
  RETIRED: "RETIRED",
};

function badgeStatus(item) {
  if (isRetired(item)) {
    return "RETIRED";
  }
  return isPreReg(item) ? "PRE-REG" : item.displayStatus;
}

function statusClass(status) {
  return `is-${status.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function FalsificationRegistry() {
  const { t, locale } = useLocale();
  const methodsScoringHref = `${methodsHref(import.meta.env.BASE_URL)}?lang=${encodeURIComponent(locale)}#scoring`;
  const hypotheses = registry.hypotheses;
  const byId = useMemo(() => Object.fromEntries(hypotheses.map((item) => [item.id, item])), [hypotheses]);
  const counts = registry.statusCounts ?? {};
  const labs = useMemo(() => uniqueLabs(hypotheses), [hypotheses]);
  const [lab, setLab] = useState("ALL");
  const [verdict, setVerdict] = useState("ALL");
  const [method, setMethod] = useState("ALL");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("registry");
  const visible = useMemo(
    () => filterFalsificationRows(hypotheses, { lab, verdict, method, query, sort }),
    [hypotheses, lab, verdict, method, query, sort],
  );
  const filtersActive =
    lab !== "ALL" || verdict !== "ALL" || method !== "ALL" || query.trim() !== "" || sort !== "registry";
  const [selected, setSelected] = useState(null);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const node = dialogRef.current;
    if (!node) {
      return undefined;
    }
    if (selected) {
      if (!node.open) {
        node.showModal();
      }
    } else if (node.open) {
      node.close();
    }
    const onClose = () => setSelected(null);
    node.addEventListener("close", onClose);
    return () => node.removeEventListener("close", onClose);
  }, [selected]);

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
              "Raw pass rate is PASS / tests run. Holm–Bonferroni and BH FDR treat an unadjusted PASS as p=α because no discovery p-value is published. A PASS is still a pre-registered statistical gate, not a trading edge.",
            )}
          </p>
          <div className="multiple-testing-scroll">
          <table className="multiple-testing-table">
            <caption>{t("falsification.multipleTestingTitle", "Multiple testing, per lab")}</caption>
            <thead>
              <tr>
                <th scope="col">{t("research.lab", "Lab")}</th>
                <th scope="col">{t("falsification.multipleTestingTests", "Tests run")}</th>
                <th scope="col">{t("falsification.multipleTestingPass", "PASS count")}</th>
                <th scope="col">{t("falsification.multipleTestingRawRate", "Raw pass rate")}</th>
                <th scope="col">{t("falsification.multipleTestingHolm", "Holm pass rate")}</th>
                <th scope="col">{t("falsification.multipleTestingFdr", "FDR pass rate")}</th>
                <th scope="col">{t("falsification.multipleTestingExpected", "Expected false positives")}</th>
                <th scope="col">{t("falsification.multipleTestingAlpha", "α")}</th>
              </tr>
            </thead>
            <tbody>
              {(registry.multipleTesting?.labs ?? []).map((row) => (
                <tr key={row.lab} data-testid={`multiple-testing-${row.lab}`}>
                  <th scope="row">{row.lab}</th>
                  <td data-testid={`multiple-testing-tests-${row.lab}`}>{row.testsRun}</td>
                  <td data-testid={`multiple-testing-pass-${row.lab}`}>{row.passCount}</td>
                  <td data-testid={`multiple-testing-raw-${row.lab}`}>{formatRate(row.rawPassRate)}</td>
                  <td data-testid={`multiple-testing-holm-${row.lab}`}>{formatRate(row.holmPassRate)}</td>
                  <td data-testid={`multiple-testing-fdr-${row.lab}`}>{formatRate(row.bhFdrPassRate)}</td>
                  <td data-testid={`multiple-testing-fp-${row.lab}`}>{row.expectedFalsePositives.toFixed(2)}</td>
                  <td>{row.alpha}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          {(registry.multipleTesting?.publishedLedgers ?? []).length > 0 ? (
            <div className="published-ledger">
              <h3 id="published-ledger-heading">
                {t("falsification.publishedLedgerTitle", "Published Holm/BH ledger")}
              </h3>
              <p className="multiple-testing-lede">
                {t(
                  "falsification.publishedLedgerLede",
                  "Pinned from the lab PR body. Not recomputed on this site. Conservative Holm/FDR in the table above stay 0 unless a discovery p-value is published on a scored row. Not a trading edge.",
                )}
              </p>
              {(registry.multipleTesting.publishedLedgers ?? []).map((ledger) => (
                <div key={`${ledger.lab}-${ledger.sourcePr}`} data-testid={`published-ledger-${ledger.lab}-${ledger.sourcePr}`}>
                  <p>
                    <a href={ledger.sourcePrUrl} rel="noreferrer noopener" target="_blank">
                      {ledger.lab}#{ledger.sourcePr}
                    </a>
                    {ledger.unmergedStacked ? (
                      <span className="research-unmerged">
                        {t("research.unmergedStacked", "Unmerged stacked PR")}
                      </span>
                    ) : null}
                    {ledger.romanoWolfComputed === false
                      ? ` · ${t("falsification.romanoWolfSkipped", "Romano–Wolf not computed")}`
                      : ledger.romanoWolfComputed === true
                        ? ` · ${t("falsification.romanoWolfComputed", "Romano–Wolf computed")}`
                        : null}
                  </p>
                  <div className="multiple-testing-scroll">
                    <table className="multiple-testing-table">
                      <caption>{t("falsification.publishedLedgerTitle", "Published Holm/BH ledger")}</caption>
                      <thead>
                        <tr>
                          <th scope="col">{t("falsification.ledgerFamily", "Family")}</th>
                          <th scope="col">{t("falsification.ledgerM", "m")}</th>
                          <th scope="col">{t("falsification.ledgerHolm5", "Holm 5%")}</th>
                          <th scope="col">{t("falsification.ledgerBh5", "BH 5%")}</th>
                          <th scope="col">{t("falsification.ledgerHolm10", "Holm 10%")}</th>
                          <th scope="col">{t("falsification.ledgerBh10", "BH 10%")}</th>
                          <th scope="col">{t("falsification.ledgerRw5", "Romano–Wolf 5%")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(ledger.families ?? []).map((family) => (
                          <tr key={family.name} data-testid={`published-ledger-family-${family.name}`}>
                            <th scope="row">{family.name}</th>
                            <td>{family.m}</td>
                            <td data-testid={`published-ledger-holm5-${family.name}`}>{family.holm5}</td>
                            <td data-testid={`published-ledger-bh5-${family.name}`}>{family.bh5}</td>
                            <td>{family.holm10 ?? "—"}</td>
                            <td>{family.bh10 ?? "—"}</td>
                            <td data-testid={`published-ledger-rw5-${family.name}`}>
                              {family.rw5 == null ? t("falsification.romanoWolfSkipped", "Romano–Wolf not computed") : family.rw5}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
          <RomanoWolfComparison t={t} />
          <GrandJointRwPanel t={t} />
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
                <option value="RETIRED">{t("falsification.statusRetired", "RETIRED")}</option>
                <option value="PRE-REG">{t("falsification.statusPrereg", "PRE-REG")}</option>
                <option value="UNSCORED">{t("falsification.statusUnscored", "UNSCORED")}</option>
              </select>

              <label htmlFor="falsification-filter-method">{t("falsification.filterMethod", "Statistical method")}</label>
              <select
                id="falsification-filter-method"
                data-testid="falsification-filter-method"
                value={method}
                onChange={(event) => setMethod(event.target.value)}
              >
                <option value="ALL">{t("falsification.filterAll", "All")}</option>
                <option value="Holm">{t("falsification.methodHolm", "Holm")}</option>
                <option value="BH">{t("falsification.methodBh", "BH")}</option>
                <option value="RW">{t("falsification.methodRw", "RW")}</option>
                <option value="CW">{t("falsification.methodCw", "CW")}</option>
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
                  setMethod("ALL");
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
              <li className="research-card" key={item.id} data-hypothesis-id={item.id} id={item.id}>
                <div className="research-card-head">
                  <h2>{item.title}</h2>
                  <span className={`research-status ${statusClass(badgeStatus(item))}`}>
                    {t(STATUS_KEYS[badgeStatus(item)], STATUS_FALLBACKS[badgeStatus(item)])}
                  </span>
                </div>
                <p className="research-card-actions">
                  <button
                    type="button"
                    data-testid={`falsification-open-${item.id}`}
                    onClick={() => {
                      setCopied(false);
                      setSelected(item);
                    }}
                  >
                    {t("falsification.openDetails", "Open details")}
                  </button>
                  <CopyBibtex testId={`copy-bibtex-${item.id}`} text={falsificationEntryBibtex(item)} />
                </p>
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
                        <>
                          <a href={item.prUrl} rel="noreferrer noopener" target="_blank">
                            {item.prLabel}
                          </a>
                          {item.unmergedStacked ? (
                            <span className="research-unmerged" data-testid={`unmerged-${item.id}`}>
                              {t("research.unmergedStacked", "Unmerged stacked PR")}
                            </span>
                          ) : null}
                        </>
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
                <HypothesisLineage item={item} byId={byId} t={t} locale={locale} book="falsification" compact />
                <SpecBeforeScoreBadge item={item} t={t} />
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

        <dialog
          ref={dialogRef}
          className="falsification-drawer"
          data-testid="falsification-drawer"
          aria-labelledby="falsification-drawer-title"
        >
          {selected ? (
            <>
              <div className="falsification-drawer-head">
                <h2 id="falsification-drawer-title">{selected.title}</h2>
                <button type="button" data-testid="falsification-drawer-close" onClick={() => setSelected(null)}>
                  {t("falsification.closeDetails", "Close")}
                </button>
              </div>
              <dl className="research-meta">
                <div>
                  <dt>{t("research.sample", "n")}</dt>
                  <dd data-testid="falsification-drawer-n">
                    {selected.n == null ? "—" : Number(selected.n).toLocaleString("en-US")}
                    {selected.nTarget != null ? ` / ${Number(selected.nTarget).toLocaleString("en-US")}` : ""}
                  </dd>
                </div>
                <div>
                  <dt>{t("falsification.drawerCi", "95% CI")}</dt>
                  <dd data-testid="falsification-drawer-ci">{ciValue(selected)}</dd>
                </div>
                <div>
                  <dt>{t("falsification.drawerSealed", "Sealed holdout")}</dt>
                  <dd data-testid="falsification-drawer-sealed">
                    {isSealedHoldout(selected)
                      ? t("falsification.drawerSealedYes", "Sealed")
                      : t("falsification.drawerSealedNo", "Not marked sealed")}
                  </dd>
                </div>
                <div>
                  <dt>{t("research.verdict", "Verdict")}</dt>
                  <dd>{t(STATUS_KEYS[selected.displayStatus], STATUS_FALLBACKS[selected.displayStatus])}</dd>
                </div>
              </dl>
              <HypothesisLineage
                item={selected}
                byId={byId}
                t={t}
                locale={locale}
                book="falsification"
                includeVerify={false}
              />
              <SpecBeforeScoreBadge item={selected} t={t} />
              <h3>{t("methods.provenanceVerifyTitle", "Verification commands")}</h3>
              <pre>
                <code data-testid="falsification-drawer-command">{verifyCommandFor(selected)}</code>
              </pre>
              <div className="falsification-drawer-actions">
                <button
                  type="button"
                  data-testid="falsification-copy-verify"
                  onClick={async () => {
                    const text = verifyCommandFor(selected);
                    try {
                      await navigator.clipboard.writeText(text);
                    } catch {
                      const area = document.createElement("textarea");
                      area.value = text;
                      document.body.append(area);
                      area.select();
                      document.execCommand("copy");
                      area.remove();
                    }
                    setCopied(true);
                  }}
                >
                  {t("falsification.copyVerify", "Copy verify command")}
                </button>
                <p aria-live="polite" data-testid="falsification-copy-status">
                  {copied ? t("falsification.copyVerifyDone", "Copied") : ""}
                </p>
              </div>
            </>
          ) : null}
        </dialog>
      </main>
    </ResearchChrome>
  );
}

function formatRate(value) {
  if (value == null || Number.isNaN(value)) {
    return "—";
  }
  return `${(value * 100).toFixed(1)}%`;
}
