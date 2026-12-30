export function SpecBeforeScoreBadge({ item, t }) {
  if (!item) {
    return null;
  }
  const spec = item.specHash ?? item.registrationHash ?? null;
  const specCommit = item.specCommit ?? null;
  const scoringCommit = item.scoringCommit ?? item.sourceSha ?? item.commitSha ?? null;
  const fallback = item.specHashFallback ?? null;
  if (!spec && !specCommit && !fallback && !scoringCommit) {
    return null;
  }
  const specLabel = spec ? shortHash(spec) : specCommit ? specCommit.slice(0, 12) : fallback ?? "—";
  const scoringLabel = scoringCommit ? String(scoringCommit).slice(0, 12) : "—";
  return (
    <p className="spec-before-score" data-testid={`spec-before-score-${item.id}`}>
      <span className="spec-before-score-label">{t("research.specBeforeScore", "Spec before score")}</span>
      <code data-testid={`spec-hash-${item.id}`}>{specLabel}</code>
      <span aria-hidden="true"> → </span>
      <code data-testid={`scoring-commit-${item.id}`}>{scoringLabel}</code>
      {fallback ? (
        <span className="spec-before-score-fallback" data-testid={`spec-fallback-${item.id}`}>
          {fallback}
        </span>
      ) : null}
    </p>
  );
}

function shortHash(value) {
  const hex = String(value).replace(/^sha256:/, "");
  return hex.length > 12 ? `${hex.slice(0, 12)}…` : hex;
}
