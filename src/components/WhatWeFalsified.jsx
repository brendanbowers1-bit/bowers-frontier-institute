import falsificationDoc from "../../data/research/falsification.json";
import { useLocale } from "../i18n/LocaleContext.jsx";
import { falsificationHref, methodsHref, researchHref } from "../i18n/messages.js";
import { FALSIFIED_HIGHLIGHTS, SCOPE_NOTES } from "../lib/falsifiedHighlights.js";
import { GrandJointRwPanel } from "./GrandJointRwPanel.jsx";
import { ResearchChrome } from "./ResearchChrome.jsx";
import { ResearchStructuredData } from "./ResearchStructuredData.jsx";
import "./ResearchResults.css";

export function WhatWeFalsified() {
  const { t, locale } = useLocale();
  const base = import.meta.env.BASE_URL;
  const lang = `?lang=${encodeURIComponent(locale)}`;
  const falsified = falsificationDoc.hypotheses.filter((item) => item.displayStatus === "FALSIFIED");
  const count = falsificationDoc.statusCounts?.FALSIFIED ?? falsified.length;

  return (
    <ResearchChrome current="falsified" structuredData={<ResearchStructuredData />}>
      <main className="research-main" id="what-we-falsified" tabIndex={-1}>
        <p className="research-kicker">{t("falsified.kicker", "Paper / research only")}</p>
        <h1>{t("falsified.title", "What we falsified")}</h1>
        <p className="research-lede">
          {t(
            "falsified.lede",
            "Headline holdout misses in plain English. Every row below is a published FALSIFIED result. PASS is not listed here. Unrestricted Hodge is not claimed. Nothing here is a live order, a fund, or a trading signal.",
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

        <GrandJointRwPanel t={t} />

        <section className="methods-article" aria-labelledby="falsified-all-heading">
          <h2 id="falsified-all-heading">{t("falsified.allTitle", "Every published FALSIFIED row")}</h2>
          <p>
            {t(
              "falsified.allLede",
              "Full board, including older FX, Arb, and Kalshi misses. Filter and sort on the registry.",
            )}
          </p>
          <ul className="methods-score-list" data-testid="falsified-all-list">
            {falsified.map((item) => (
              <li key={item.id}>
                <a href={`${falsificationHref(base)}${lang}#${item.id}`}>{item.title}</a>
                <span>
                  {" "}
                  · {item.lab} · {item.prLabel ?? t("falsification.noPr", "No source PR")}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </ResearchChrome>
  );
}
