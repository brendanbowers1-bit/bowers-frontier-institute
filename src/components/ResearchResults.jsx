import { useMemo, useState } from "react";
import hypothesesDoc from "../../data/research/hypotheses.json";
import { useLocale } from "../i18n/LocaleContext.jsx";
import { methodsHref } from "../i18n/messages.js";
import { researchEntryBibtex } from "../lib/citations.js";
import { DOMAIN_OPTIONS, filterResearchRows, uniqueLabs } from "../lib/filterFalsification.js";
import { SpecBeforeScoreBadge } from "./SpecBeforeScoreBadge.jsx";
import { CopyBibtex } from "./CopyBibtex.jsx";
import { RegistryExportButtons } from "./RegistryExportButtons.jsx";
import { HypothesisLineage } from "./HypothesisLineage.jsx";
import { ProvenancePanel } from "./ProvenancePanel.jsx";
import { ResearchChrome } from "./ResearchChrome.jsx";
import { ResearchStructuredData } from "./ResearchStructuredData.jsx";
import { GrandJointRwPanel } from "./GrandJointRwPanel.jsx";
import { WeilObstructionMap } from "./WeilObstructionMap.jsx";
import "./ResearchResults.css";

const LATEST_IDS = new Set([
  "fx-hash-chain-provenance-r19",
  "fx-lmw-fm-gmm",
  "fx-gfc-split-span",
  "hodge-iter-617-lefschetz",
  "soglia-fx-hml-vol-persistence",
  "kalshi-poly-matched-binary-cross-venue",
  "pm-structural-identity-rate10x",
  "deribit-hl-carry-basis-lookback-2024",
  "fx-hash-chain-provenance-r18",
  "fx-ppp-nfci-span",
  "fx-harq-dist-horizon",
  "hodge-iter-616-lmhs",
  "soglia-fx-rv20-hml-volnorm",
  "kalshi-maker-queue-adverse-fill-sim",
  "kalshi-near-miss-event-time",
  "pm-complement-closed-window",
  "deribit-hl-carry-basis-after-cost",
  "fx-hash-chain-provenance-r17",
  "fx-hml-fx-nested-span",
  "fx-hml-fx-phase161",
  "hodge-iter-615-weierstrass",
  "soglia-fx-crisis-invariance",
  "kalshi-no-arb-frontier",
  "fx-hml-fx-stitch",
  "fx-ewma-hedge-drag-regime",
  "fx-phase159-c11-reconcile",
  "fx-phase158-latex-manuscript",
  "fx-eurchf-flip-decomp",
  "hodge-iter-614-remaining-mt",
  "soglia-fx-em-pre2015-holdout",
  "soglia-fx-mcs-median12",
  "pm-eth-sol-funding-spread-monitor",
  "pm-complement-n80-replay",
  "kalshi-quoting-immediate-cross-complete",
  "fx-phase157-2027-prereg",
  "fx-c11-rate-gap-closed",
  "fx-eurchf-ortho-robust",
  "fx-phase156-decompose-meta",
  "hodge-iter-613-type13-cm",
  "soglia-fx-xsection-rv20",
  "soglia-fx-regime-sign",
  "pm-btc-funding-spread-monitor",
  "kalshi-structural-scanner",
  "kalshi-subset-select-bucket-grid",
  "fx-phase151-academic-ledger",
  "fx-phase151-utility-frontier",
  "fx-c10-joint-power-mde",
  "fx-eurchf-ortho-lowvol-diag",
  "hodge-iter-612-type13",
  "soglia-fx-size-cal",
  "soglia-fx-real-audit",
  "arb-late-oracle-family",
  "kalshi-regime-archetype",
  "fx-rw-block-sensitivity",
  "fx-vrp-semivariance-asymm",
  "fx-phase148-academic-rw",
  "fx-phase149-ewma-decomp",
  "fx-phase150-grand-joint",
  "hodge-iter-611-van-geemen",
  "arb-power-audit-n2854",
  "kalshi-quoting-paired-flatten",
  "fx-vrp-oos-spa",
  "fx-vrp-idiosyncratic-resid",
  "fx-romano-wolf-ledger",
  "fx-phase147-academic-suite",
  "hodge-iter-609-schoen-qsqrt3",
  "hodge-iter-610-remaining-weil",
  "fx-garch-evt-xi-bound",
  "fx-vrp-robust-placebo",
  "hodge-iter-608-k3-mt-kummer",
  "fx-vrp-dispersion-proxy",
  "fx-phase144-prospective-lock",
  "fx-garch-evt-other-five",
  "fx-har-shrink-factor",
  "fx-rounds-1-10-holm-bh-ledger",
  "hodge-iter-605-product-formula",
  "hodge-iter-606-nonsplit-weil",
  "hodge-iter-607-mt-decomposition",
  "fx-eurchf-garch-evt-robustness",
  "fx-har-pca-factor",
  "fx-pit-phase144",
  "kalshi-quoting-onesided-lag-idle",
  "hodge-fivefold-123",
  "hodge-fermat-404",
  "hodge-hc-604-weil",
  "fx-eurchf-garch-evt",
  "fx-har-weekend-gap",
  "fx-har-common-factor",
  "kalshi-quoting-toxicity",
  "kalshi-quoting-lowvol",
  "kalshi-near-res-time-decay",
  "pm-btc15m-spot-oracle-late",
]);

function statusLabel(item, t) {
  if (item.retired === true || /\bRETIRED\b/.test(item.verdict ?? "")) {
    return t("falsification.statusRetired", "RETIRED");
  }
  if (/FAIL-N/.test(item.verdict ?? "")) {
    return t("research.statusFailN", "FAIL-N");
  }
  return item.status === "falsified"
    ? t("research.statusFalsified", "Falsified")
    : t("research.statusOpen", "Open");
}

function statusClass(item) {
  if (item.retired === true || /\bRETIRED\b/.test(item.verdict ?? "")) {
    return "is-retired";
  }
  if (/FAIL-N/.test(item.verdict ?? "")) {
    return "is-fail-n";
  }
  return `is-${item.status}`;
}

export function ResearchResults() {
  const { t, locale } = useLocale();
  const methodsScoringHref = `${methodsHref(import.meta.env.BASE_URL)}?lang=${encodeURIComponent(locale)}#scoring`;
  const hypotheses = useMemo(() => hypothesesDoc.hypotheses ?? [], []);
  const labs = useMemo(() => uniqueLabs(hypotheses), [hypotheses]);
  const [lab, setLab] = useState("ALL");
  const [domain, setDomain] = useState("ALL");
  const [verdict, setVerdict] = useState("ALL");
  const [method, setMethod] = useState("ALL");
  const [query, setQuery] = useState("");
  const visible = useMemo(
    () => filterResearchRows(hypotheses, { lab, domain, verdict, method, query }),
    [hypotheses, lab, domain, verdict, method, query],
  );
  const filtersActive = lab !== "ALL" || domain !== "ALL" || verdict !== "ALL" || method !== "ALL" || query.trim() !== "";
  const byId = Object.fromEntries(hypotheses.map((item) => [item.id, item]));
  const counts = hypotheses.reduce(
    (acc, item) => {
      acc[item.status] += 1;
      if (/FAIL-N/.test(item.verdict ?? "")) {
        acc.failN += 1;
      }
      return acc;
    },
    { falsified: 0, open: 0, failN: 0 },
  );

  return (
    <ResearchChrome current="research" structuredData={<ResearchStructuredData />}>
      <main className="research-main" id="research-results" tabIndex={-1}>
        <p className="research-kicker">{t("research.kicker", "Paper / research only")}</p>
        <h1>{t("research.title", "Pre-registered hypotheses and verdicts")}</h1>
        <p className="research-lede">{t("research.lede")}</p>
        <p className="research-flags">
          {t("disclosure.noExecution", "No execution surface · research only")} ·{" "}
          {t("disclosure.mockData", "Mock data · no live feeds")}
        </p>

        <ul className="research-status-counts" aria-label={t("research.counts", "Pinned registry counts")}>
          <li>
            <strong data-testid="research-count-total">{hypotheses.length}</strong>
            <span>{t("research.countTotal", "Pinned rows")}</span>
          </li>
          <li>
            <strong data-testid="research-count-falsified">{counts.falsified}</strong>
            <span>{t("research.statusFalsified", "Falsified")}</span>
          </li>
          <li>
            <strong data-testid="research-count-open">{counts.open}</strong>
            <span>{t("research.statusOpen", "Open")}</span>
          </li>
          <li>
            <strong data-testid="research-count-fail-n">{counts.failN}</strong>
            <span>{t("research.statusFailN", "FAIL-N")}</span>
          </li>
        </ul>

        <ProvenancePanel t={t} variant="compact" />
        <GrandJointRwPanel t={t} />
        <WeilObstructionMap t={t} />

        <h2 className="research-latest">{t("research.latest", "Latest from the pinned registry")}</h2>

        <form
          className="falsification-filter"
          data-testid="research-filter"
          onSubmit={(event) => event.preventDefault()}
        >
          <fieldset>
            <legend>{t("falsification.filterLegend", "Filter and sort")}</legend>
            <div className="falsification-filter-grid">
              <label htmlFor="research-filter-lab">{t("falsification.filterLab", "Lab")}</label>
              <select
                id="research-filter-lab"
                data-testid="research-filter-lab"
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

              <label htmlFor="research-filter-domain">{t("falsification.filterDomain", "Domain")}</label>
              <select
                id="research-filter-domain"
                data-testid="research-filter-domain"
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
              >
                {DOMAIN_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.id === "ALL" ? t("falsification.filterAll", "All") : option.id}
                  </option>
                ))}
              </select>

              <label htmlFor="research-filter-verdict">{t("falsification.filterVerdict", "Verdict")}</label>
              <select
                id="research-filter-verdict"
                data-testid="research-filter-verdict"
                value={verdict}
                onChange={(event) => setVerdict(event.target.value)}
              >
                <option value="ALL">{t("falsification.filterAll", "All")}</option>
                <option value="FALSIFIED">{t("falsification.statusFalsified", "FALSIFIED")}</option>
                <option value="FAIL-N">{t("falsification.statusFailN", "FAIL-N")}</option>
                <option value="RETIRED">{t("falsification.statusRetired", "RETIRED")}</option>
                <option value="PASS">{t("falsification.statusPass", "PASS")}</option>
                <option value="UNSCORED">{t("falsification.statusUnscored", "UNSCORED")}</option>
                <option value="OPEN">{t("research.statusOpen", "Open")}</option>
              </select>

              <label htmlFor="research-filter-method">{t("falsification.filterMethod", "Multiple testing")}</label>
              <select
                id="research-filter-method"
                data-testid="research-filter-method"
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

              <label htmlFor="research-filter-query">{t("falsification.filterSearch", "Search id or title")}</label>
              <input
                id="research-filter-query"
                data-testid="research-filter-query"
                type="search"
                autoComplete="off"
                spellCheck="false"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("falsification.filterSearchPlaceholder", "id, title, or PR")}
              />
            </div>
            <div className="falsification-filter-actions">
              <p className="falsification-filter-count" data-testid="research-filter-count" aria-live="polite">
                {t("falsification.filterShowing", "Showing {shown} of {total}")
                  .replace("{shown}", String(visible.length))
                  .replace("{total}", String(hypotheses.length))}
              </p>
              <button
                type="button"
                data-testid="research-filter-reset"
                disabled={!filtersActive}
                onClick={() => {
                  setLab("ALL");
                  setDomain("ALL");
                  setVerdict("ALL");
                  setMethod("ALL");
                  setQuery("");
                }}
              >
                {t("falsification.filterReset", "Reset filters")}
              </button>
              <RegistryExportButtons book="research" rows={visible} t={t} />
            </div>
          </fieldset>
        </form>

        {visible.length === 0 ? (
          <p data-testid="research-filter-empty">{t("research.empty", "No hypotheses published.")}</p>
        ) : (
          <ol className="research-list">
            {visible.map((item) => (
              <li
                className="research-card"
                data-latest={LATEST_IDS.has(item.id) ? "true" : "false"}
                data-hypothesis-id={item.id}
                id={item.id}
                key={item.id}
              >
                <div className="research-card-head">
                  <h2>{item.title}</h2>
                  <span className={`research-status ${statusClass(item)}`}>{statusLabel(item, t)}</span>
                </div>
                <p className="research-card-actions">
                  <CopyBibtex testId={`copy-bibtex-${item.id}`} text={researchEntryBibtex(item)} />
                </p>
                <dl className="research-meta">
                  <div>
                    <dt>{t("research.lab", "Lab")}</dt>
                    <dd>{item.lab}</dd>
                  </div>
                  <div>
                    <dt>{t("research.sample", "n")}</dt>
                    <dd>{Number(item.n).toLocaleString("en-US")}</dd>
                  </div>
                  <div>
                    <dt>{t("research.sourcePr", "Source PR")}</dt>
                    <dd>
                      <a href={item.prUrl} rel="noreferrer noopener" target="_blank">
                        {item.prLabel}
                      </a>
                      {item.unmergedStacked ? (
                        <span className="research-unmerged" data-testid={`unmerged-${item.id}`}>
                          {t("research.unmergedStacked", "Unmerged stacked PR")}
                        </span>
                      ) : null}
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
                <HypothesisLineage item={item} byId={byId} t={t} locale={locale} book="research" compact />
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
      </main>
    </ResearchChrome>
  );
}
