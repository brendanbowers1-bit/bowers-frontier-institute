import hypothesesDoc from "../../data/research/hypotheses.json";
import falsificationDoc from "../../data/research/falsification.json";
import { useLocale } from "../i18n/LocaleContext.jsx";
import { methodsHref, researchHref, falsificationHref } from "../i18n/messages.js";
import { datasetBibtex, methodsBibtex } from "../lib/citations.js";
import { CopyBibtex } from "./CopyBibtex.jsx";
import { LineageChains } from "./HypothesisLineage.jsx";
import { MethodsStructuredData } from "./MethodsStructuredData.jsx";
import { ProvenancePanel } from "./ProvenancePanel.jsx";
import { ResearchChrome } from "./ResearchChrome.jsx";
import { GrandJointRwPanel } from "./GrandJointRwPanel.jsx";
import { RomanoWolfComparison } from "./RomanoWolfComparison.jsx";
import { WeilObstructionMap } from "./WeilObstructionMap.jsx";
import { ReplicationAudit } from "./ReplicationAudit.jsx";
import { CrossRepoAudit } from "./CrossRepoAudit.jsx";
import "./ResearchResults.css";

export function MethodsPage() {
  const { t, locale } = useLocale();
  const base = import.meta.env.BASE_URL;
  const lang = `?lang=${encodeURIComponent(locale)}`;

  return (
    <ResearchChrome current="methods" structuredData={<MethodsStructuredData />}>
      <main className="research-main" id="methods-article" tabIndex={-1}>
        <p className="research-kicker">{t("methods.kicker", "Paper / research only")}</p>
        <h1>{t("methods.title", "How results are scored")}</h1>
        <p className="research-lede">{t("methods.lede")}</p>
        <p className="research-flags">
          {t("disclosure.noExecution", "No execution surface · research only")} ·{" "}
          {t("falsification.noEdge", "No trading edge is claimed")}
        </p>
        <p className="research-card-actions">
          <CopyBibtex testId="copy-bibtex-methods" text={methodsBibtex()} />
          <CopyBibtex testId="copy-bibtex-dataset" text={datasetBibtex()} />
        </p>

        <article className="methods-article">
          <section id="pre-registration">
            <h2>{t("methods.preTitle", "Pre-registration")}</h2>
            <p>{t("methods.preBody")}</p>
          </section>
          <section id="sealed-holdouts">
            <h2>{t("methods.holdoutTitle", "Sealed holdouts")}</h2>
            <p>{t("methods.holdoutBody")}</p>
          </section>
          <section id="scoring">
            <h2>{t("methods.scoreTitle", "Falsification scoring")}</h2>
            <p>{t("methods.scoreIntro")}</p>
            <ul className="methods-score-list">
              <li>
                <strong>{t("falsification.statusFalsified", "FALSIFIED")}</strong>
                <span>{t("methods.scoreFalsified")}</span>
              </li>
              <li>
                <strong>{t("falsification.statusFailN", "FAIL-N")}</strong>
                <span>{t("methods.scoreFailN")}</span>
              </li>
              <li>
                <strong>{t("falsification.statusUnscored", "UNSCORED")}</strong>
                <span>{t("methods.scoreUnscored")}</span>
              </li>
              <li>
                <strong>{t("falsification.statusPass", "PASS")}</strong>
                <span>{t("methods.scorePass")}</span>
              </li>
            </ul>
          </section>
          <section id="not-an-edge">
            <h2>{t("methods.notEdgeTitle", "What PASS is not")}</h2>
            <p>{t("methods.notEdgeBody")}</p>
          </section>
          <section id="paper-only">
            <h2>{t("methods.paperTitle", "Paper / research only")}</h2>
            <p>{t("methods.paperBody")}</p>
          </section>
          <ReplicationAudit t={t} locale={locale} />
          <CrossRepoAudit t={t} />
          <ProvenancePanel t={t} variant="full" />
          <RomanoWolfComparison t={t} />
          <GrandJointRwPanel t={t} />
          <WeilObstructionMap t={t} />
          <LineageChains
            research={hypothesesDoc.hypotheses}
            falsification={falsificationDoc.hypotheses}
            t={t}
            locale={locale}
          />
        </article>

        <p className="methods-registry-links">
          <a href={`${researchHref(base)}${lang}`}>{t("nav.research", "Research")}</a>
          <span aria-hidden="true"> · </span>
          <a href={`${falsificationHref(base)}${lang}`}>{t("nav.falsification", "Falsification")}</a>
          <span aria-hidden="true"> · </span>
          <a href={`${methodsHref(base)}${lang}#scoring`}>{t("methods.scoreTitle", "Falsification scoring")}</a>
          <span aria-hidden="true"> · </span>
          <a href={`${methodsHref(base)}${lang}#replication-audit`}>{t("methods.replicationTitle", "Replication and pre-registration audit")}</a>
          <span aria-hidden="true"> · </span>
          <a href={`${methodsHref(base)}${lang}#provenance`}>{t("methods.provenanceTitle", "Provenance and reproducibility")}</a>
          <span aria-hidden="true"> · </span>
          <a href={`${methodsHref(base)}${lang}#romano-wolf-comparison`}>{t("falsification.romanoWolfTitle", "Romano–Wolf versus Holm/BH")}</a>
          <span aria-hidden="true"> · </span>
          <a href={`${methodsHref(base)}${lang}#grand-joint-rw`}>{t("falsification.grandJointTitle", "Grand joint Romano–Wolf and power/MDE")}</a>
          <span aria-hidden="true"> · </span>
          <a href={`${methodsHref(base)}${lang}#weil-obstruction`}>{t("methods.weilTitle", "Weil fourfold obstruction map")}</a>
          <span aria-hidden="true"> · </span>
          <a href={`${methodsHref(base)}${lang}#lineage`}>{t("methods.lineageTitle", "Falsification chains")}</a>
        </p>
      </main>
    </ResearchChrome>
  );
}
