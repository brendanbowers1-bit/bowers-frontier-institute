import { useEffect, useMemo, useRef, useState } from "react";
import falsificationDoc from "../../data/research/falsification.json";
import { useLocale } from "../i18n/LocaleContext.jsx";
import { falsificationHref, methodsHref, researchHref } from "../i18n/messages.js";
import { DOMAIN_OPTIONS, filterFalsificationRows, isPreReg, isRetired, uniqueLabs } from "../lib/filterFalsification.js";
import { SpecBeforeScoreBadge } from "./SpecBeforeScoreBadge.jsx";
import { RegistryExportButtons } from "./RegistryExportButtons.jsx";
import { FALSIFIED_HIGHLIGHTS, SCOPE_NOTES } from "../lib/falsifiedHighlights.js";
import { ciValue, isSealedHoldout, verifyCommandFor } from "../lib/verifyCommands.js";
import { GrandJointRwPanel } from "./GrandJointRwPanel.jsx";
import { SurvivalSummaryCard } from "./SurvivalSummaryCard.jsx";
import { PowerAuditLedger } from "./PowerAuditLedger.jsx";
import { HypothesisLineage } from "./HypothesisLineage.jsx";
import { ResearchChrome } from "./ResearchChrome.jsx";
import { ResearchStructuredData } from "./ResearchStructuredData.jsx";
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

export function WhatWeFalsified() {
  const { t, locale } = useLocale();
  const base = import.meta.env.BASE_URL;
  const lang = `?lang=${encodeURIComponent(locale)}`;
  const hypotheses = falsificationDoc.hypotheses;
  const byId = useMemo(() => Object.fromEntries(hypotheses.map((item) => [item.id, item])), [hypotheses]);
  const labs = useMemo(() => uniqueLabs(hypotheses), [hypotheses]);
  const count = falsificationDoc.statusCounts?.FALSIFIED ?? 0;
  const [lab, setLab] = useState("ALL");
  const [domain, setDomain] = useState("ALL");
  const [verdict, setVerdict] = useState("FALSIFIED");
  const [method, setMethod] = useState("ALL");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("registry");
  const visible = useMemo(
    () => filterFalsificationRows(hypotheses, { lab, domain, verdict, method, query, sort }),
    [hypotheses, lab, domain, verdict, method, query, sort],
  );
  const filtersActive =
    lab !== "ALL" ||
    domain !== "ALL" ||
    verdict !== "FALSIFIED" ||
    method !== "ALL" ||
    query.trim() !== "" ||
    sort !== "registry";
  const [selected, setSelected] = useState(null);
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
    <ResearchChrome current="falsified" structuredData={<ResearchStructuredData />}>
      <main className="research-main" id="what-we-falsified" tabIndex={-1}>
        <p className="research-kicker">{t("falsified.kicker", "Paper / research only")}</p>
        <h1>{t("falsified.title", "What we falsified")}</h1>
        <p className="research-lede">
          {t(
            "falsified.lede",
            "Headline holdout misses in plain English. Filter the board by lab, method, and verdict. Unrestricted Hodge is not claimed. Nothing here is a live order, a fund, or a trading signal.",
          )}
        </p>
        <p className="research-flags" data-testid="falsified-count">
          {t("falsified.countLabel", "Published FALSIFIED rows")}: {count}
        </p>
        <p className="research-card-actions">
          <a href={`${falsificationHref(base)}${lang}`}>{t("nav.falsification", "Falsification")}</a>
          <a href={`${researchHref(base)}${lang}`}>{t("nav.research", "Research")}</a>
          <a href={`${methodsHref(base)}${lang}`}>{t("nav.methods", "Methods")}</a>
        </p>

        <section className="methods-article" aria-labelledby="falsified-highlights-heading">
          <h2 id="falsified-highlights-heading">{t("falsified.highlightsTitle", "Headline misses")}</h2>
          <ul className="methods-score-list" data-testid="falsified-highlights">
            {FALSIFIED_HIGHLIGHTS.map((item) => (
              <li key={item.id} data-testid={`falsified-highlight-${item.id}`}>
                <strong>{item.title}</strong>
                <p>{item.summary}</p>
                <p>
                  {item.lab} · {item.prLabel} ·{" "}
                  <a href={`${falsificationHref(base)}${lang}#${item.bookId}`}>
                    {t("falsified.openRow", "Open registry row")}
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="methods-article" aria-labelledby="falsified-scope-heading">
          <h2 id="falsified-scope-heading">{t("falsified.scopeTitle", "Honest scope")}</h2>
          <ul className="methods-score-list" data-testid="falsified-scope">
            {SCOPE_NOTES.map((item) => (
              <li key={item.id} data-testid={`falsified-scope-${item.id}`}>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <SurvivalSummaryCard t={t} />
        <PowerAuditLedger locale={locale} t={t} />
        <GrandJointRwPanel t={t} />

        <section className="methods-article" aria-labelledby="falsified-explorer-heading">
          <h2 id="falsified-explorer-heading">{t("falsified.explorerTitle", "Cross-lab lineage explorer")}</h2>
          <p>
            {t(
              "falsified.explorerLede",
              "Zero-dependency filter of the pinned book. Default is FALSIFIED. Switch verdict, method, or lab, then open a row for the evidence lineage: PR, commit SHA, and pre-registration hash.",
            )}
          </p>
          <form
            className="falsification-filter"
            data-testid="falsified-filter"
            onSubmit={(event) => event.preventDefault()}
          >
            <fieldset>
              <legend>{t("falsification.filterLegend", "Filter and sort")}</legend>
              <div className="falsification-filter-grid">
                <label htmlFor="falsified-filter-lab">{t("falsification.filterLab", "Lab")}</label>
                <select
                  id="falsified-filter-lab"
                  data-testid="falsified-filter-lab"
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

                <label htmlFor="falsified-filter-domain">{t("falsification.filterDomain", "Domain")}</label>
                <select
                  id="falsified-filter-domain"
                  data-testid="falsified-filter-domain"
                  value={domain}
                  onChange={(event) => setDomain(event.target.value)}
                >
                  {DOMAIN_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.id === "ALL" ? t("falsification.filterAll", "All") : option.id}
                    </option>
                  ))}
                </select>

                <label htmlFor="falsified-filter-verdict">{t("falsification.filterVerdict", "Verdict")}</label>
                <select
                  id="falsified-filter-verdict"
                  data-testid="falsified-filter-verdict"
                  value={verdict}
                  onChange={(event) => setVerdict(event.target.value)}
                >
                  <option value="ALL">{t("falsification.filterAll", "All")}</option>
                  <option value="FALSIFIED">{t("falsification.statusFalsified", "FALSIFIED")}</option>
                  <option value="FAIL-N">{t("falsification.statusFailN", "FAIL-N")}</option>
                  <option value="RETIRED">{t("falsification.statusRetired", "RETIRED")}</option>
                  <option value="PASS">{t("falsification.statusPass", "PASS")}</option>
                  <option value="PRE-REG">{t("falsification.statusPrereg", "PRE-REG")}</option>
                  <option value="UNSCORED">{t("falsification.statusUnscored", "UNSCORED")}</option>
                </select>

                <label htmlFor="falsified-filter-method">{t("falsification.filterMethod", "Multiple testing")}</label>
                <select
                  id="falsified-filter-method"
                  data-testid="falsified-filter-method"
                  value={method}
                  onChange={(event) => setMethod(event.target.value)}
                >
                  <option value="ALL">{t("falsification.filterAll", "All")}</option>
                  <option value="Holm">{t("falsification.methodHolm", "Holm")}</option>
                  <option value="BH">{t("falsification.methodBh", "BH")}</option>
                  <option value="RW">{t("falsification.methodRw", "RW")}</option>
                  <option value="CW">{t("falsification.methodCw", "CW")}</option>
                  <option value="none">{t("falsification.methodNone", "None")}</option>
                </select>

                <label htmlFor="falsified-filter-query">{t("falsification.filterSearch", "Search id or title")}</label>
                <input
                  id="falsified-filter-query"
                  data-testid="falsified-filter-query"
                  type="search"
                  autoComplete="off"
                  spellCheck="false"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("falsification.filterSearchPlaceholder", "id, title, or PR")}
                />
              </div>
              <div className="falsification-filter-actions">
                <p className="falsification-filter-count" data-testid="falsified-filter-count" aria-live="polite">
                  {t("falsification.filterShowing", "Showing {shown} of {total}")
                    .replace("{shown}", String(visible.length))
                    .replace("{total}", String(hypotheses.length))}
                </p>
                <button
                  type="button"
                  data-testid="falsified-filter-reset"
                  disabled={!filtersActive}
                  onClick={() => {
                    setLab("ALL");
                    setDomain("ALL");
                    setVerdict("FALSIFIED");
                    setMethod("ALL");
                    setQuery("");
                    setSort("registry");
                  }}
                >
                  {t("falsification.filterReset", "Reset filters")}
                </button>
                <RegistryExportButtons book="falsified" rows={visible} t={t} />
              </div>
            </fieldset>
          </form>

          {visible.length === 0 ? (
            <p data-testid="falsified-filter-empty">{t("falsification.filterEmpty", "No rows match these filters.")}</p>
          ) : (
            <ul className="methods-score-list" data-testid="falsified-all-list">
              {visible.map((item) => (
                <li key={item.id}>
                  <span className={`research-status ${statusClass(badgeStatus(item))}`}>
                    {t(STATUS_KEYS[badgeStatus(item)], STATUS_FALLBACKS[badgeStatus(item)])}
                  </span>{" "}
                  <button
                    type="button"
                    className="falsified-open-row"
                    data-testid={`falsified-open-${item.id}`}
                    onClick={() => setSelected(item)}
                  >
                    {item.title}
                  </button>
                  <span>
                    {" "}
                    · {item.lab} · {item.prLabel ?? t("falsification.noPr", "No source PR")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <dialog
        ref={dialogRef}
        className="falsification-drawer"
        data-testid="falsified-drawer"
        aria-labelledby="falsified-drawer-title"
      >
        {selected ? (
          <>
            <div className="falsification-drawer-head">
              <h2 id="falsified-drawer-title">{selected.title}</h2>
              <button type="button" data-testid="falsified-drawer-close" onClick={() => setSelected(null)}>
                {t("falsification.closeDetails", "Close")}
              </button>
            </div>
            <dl className="research-meta">
              <div>
                <dt>{t("research.sample", "n")}</dt>
                <dd data-testid="falsified-drawer-n">
                  {selected.n == null ? "—" : Number(selected.n).toLocaleString("en-US")}
                </dd>
              </div>
              <div>
                <dt>{t("falsification.drawerCi", "95% CI")}</dt>
                <dd>{ciValue(selected)}</dd>
              </div>
              <div>
                <dt>{t("falsification.drawerSealed", "Sealed holdout")}</dt>
                <dd>{isSealedHoldout(selected) ? t("falsification.drawerSealedYes", "Sealed") : t("falsification.drawerSealedNo", "Not marked sealed")}</dd>
              </div>
              <div>
                <dt>{t("research.verdict", "Verdict")}</dt>
                <dd>{t(STATUS_KEYS[badgeStatus(selected)], STATUS_FALLBACKS[badgeStatus(selected)])}</dd>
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
            <pre>
              <code data-testid="falsified-drawer-command">{verifyCommandFor(selected)}</code>
            </pre>
          </>
        ) : null}
      </dialog>
    </ResearchChrome>
  );
}
