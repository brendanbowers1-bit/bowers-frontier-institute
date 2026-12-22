import { FEATURED_LINEAGE_TIPS, lineageChain, predecessorIdFor } from "../lib/lineage.js";
import { falsificationHref, researchHref } from "../i18n/messages.js";

export function HypothesisLineage({ item, byId, t, locale, book = "research", compact = false }) {
  const predecessorId = predecessorIdFor(item);
  const predecessor = predecessorId ? byId[predecessorId] : null;
  const headingId = `lineage-${item.id}`;
  const command = item.verifyCommand;
  const heading = compact
    ? t("research.lineageTitle", "Hypothesis lineage")
    : t("research.lineageTitle", "Hypothesis lineage");

  return (
    <section className={`research-lineage${compact ? " is-compact" : ""}`} aria-labelledby={headingId}>
      <h3 id={headingId}>{heading}</h3>
      <dl className="research-lineage-dl">
        <div>
          <dt>{t("research.predecessor", "Predecessor")}</dt>
          <dd data-testid={`lineage-predecessor-${item.id}`}>
            {predecessor ? (
              <a href={lineageHref(predecessor, book, locale)}>{predecessor.title}</a>
            ) : predecessorId ? (
              <span>{predecessorId}</span>
            ) : (
              t("research.noPredecessor", "No published predecessor")
            )}
          </dd>
        </div>
        <div>
          <dt>{t("research.verifyCommand", "Verification command")}</dt>
          <dd>
            <pre>
              <code data-testid={`lineage-cmd-${item.id}`}>{command}</code>
            </pre>
          </dd>
        </div>
      </dl>
    </section>
  );
}

export function LineageChains({ research, falsification, t, locale }) {
  const researchById = Object.fromEntries(research.map((item) => [item.id, item]));
  const falsificationById = Object.fromEntries(falsification.map((item) => [item.id, item]));
  const researchTips = FEATURED_LINEAGE_TIPS.filter((id) => researchById[id]);
  const falsificationTips = FEATURED_LINEAGE_TIPS.filter((id) => falsificationById[id]);
  const base = import.meta.env.BASE_URL;
  const csvHref = `${base}registry.csv`;
  const atomHref = `${base}feed.xml`;

  return (
    <section className="research-lineage-chains" id="lineage" aria-labelledby="lineage-heading">
      <h2 id="lineage-heading">{t("methods.lineageTitle", "Falsification chains")}</h2>
      <p>{t("methods.lineageLede")}</p>
      <p className="research-lineage-exports">
        <a href={csvHref}>{t("methods.lineageCsv", "Machine-readable CSV")}</a>
        <span aria-hidden="true"> · </span>
        <a href={atomHref}>{t("methods.lineageAtom", "Atom feed")}</a>
      </p>
      {researchTips.map((id) => (
        <ChainList
          key={id}
          id={id}
          byId={researchById}
          t={t}
          locale={locale}
          book="research"
          label={t("nav.research", "Research")}
        />
      ))}
      {falsificationTips.map((id) => (
        <ChainList
          key={id}
          id={id}
          byId={falsificationById}
          t={t}
          locale={locale}
          book="falsification"
          label={t("nav.falsification", "Falsification")}
        />
      ))}
    </section>
  );
}

function ChainList({ id, byId, t, locale, book, label }) {
  const chain = lineageChain(id, byId);
  if (chain.length === 0) {
    return null;
  }
  return (
    <div className="research-lineage-chain-block">
      <h3 id={`lineage-chain-heading-${id}`}>
        {label}: {chain[0].title}
      </h3>
      <ol className="research-lineage-chain" data-testid={`lineage-chain-${id}`} aria-labelledby={`lineage-chain-heading-${id}`}>
        {chain.map((item, index) => (
          <li key={item.id}>
            <a href={lineageHref(item, book, locale)}>{item.title}</a>
            {index < chain.length - 1 ? (
              <span className="visually-hidden">
                {t("methods.lineagePredecessorOf", "predecessor of the previous row")}
              </span>
            ) : null}
            <code>{item.verifyCommand}</code>
          </li>
        ))}
      </ol>
    </div>
  );
}

function lineageHref(item, book, locale) {
  const base = import.meta.env.BASE_URL;
  const page = book === "falsification" ? falsificationHref(base) : researchHref(base);
  return `${page}?lang=${encodeURIComponent(locale)}#${encodeURIComponent(item.id)}`;
}
