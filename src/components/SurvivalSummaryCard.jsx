import survival from "../../data/research/survival-summary.json";

export function SurvivalSummaryCard({ t }) {
  const tested = survival.tested;
  const falsified = survival.statusCounts.FALSIFIED;
  const pass = survival.statusCounts.PASS;
  const genuine = survival.genuineNullPublished;
  const holm = survival.conservativeHolm;
  const ae = survival.publishedRwGrandJointAE;
  const af = survival.publishedRwGrandJointAF;
  const maxBar = Math.max(tested, 1);
  return (
    <section
      className="methods-article"
      id="survival-summary"
      data-testid="survival-summary"
      aria-labelledby="survival-summary-heading"
    >
      <h2 id="survival-summary-heading">
        {t("falsified.survivalTitle", "Cross-lab falsification survival")}
      </h2>
      <p>
        {t(
          "falsified.survivalLede",
          "Cumulative hypotheses in the pinned book versus conservative Holm/BH (always 0 on this site) versus published Romano–Wolf grand-joint survivors versus genuine_null badges. SOGLIA Family C 24/24 and 36/36 cells stay out of grand-joint. Counts are schema-gated. Not a trading edge.",
        )}
      </p>
      <p className="research-flags" data-testid="survival-summary-counts">
        {t("falsified.survivalTested", "Hypotheses tested")}: {tested}
        {" · "}
        {t("falsified.survivalHolm", "Conservative Holm/BH")}: {holm}/{holm}
        {" · "}
        {t("falsified.survivalRw", "Grand-joint RW")}: {ae.survivors}/{ae.m} · {af.survivors}/{af.m}
        {" · "}
        {t("falsification.genuineNullCount", "Published genuine_null badges")}: {genuine}
      </p>
      <svg
        className="survival-svg"
        viewBox="0 0 640 220"
        role="img"
        aria-labelledby="survival-svg-title survival-svg-desc"
        data-testid="survival-summary-svg"
      >
        <title id="survival-svg-title">{t("falsified.survivalTitle", "Cross-lab falsification survival")}</title>
        <desc id="survival-svg-desc">
          {`${tested} tested, ${falsified} FALSIFIED, ${pass} PASS, Holm ${holm}, genuine_null ${genuine}`}
        </desc>
        <Bar y={16} value={tested} max={maxBar} label={`Tested ${tested}`} fill="#8ec8ff" />
        <Bar y={52} value={falsified} max={maxBar} label={`FALSIFIED ${falsified}`} fill="#ff8a7a" />
        <Bar y={88} value={pass} max={maxBar} label={`PASS ${pass}`} fill="#9ad7b5" />
        <Bar y={124} value={ae.survivors} max={ae.m} label={`RW A–E ${ae.survivors}/${ae.m}`} fill="#e6c36a" />
        <Bar y={160} value={af.survivors} max={af.m} label={`RW A–F ${af.survivors}/${af.m}`} fill="#e6c36a" />
        <Bar y={196} value={genuine} max={maxBar} label={`genuine_null ${genuine}`} fill="#c9c4b8" />
      </svg>
    </section>
  );
}

function Bar({ y, value, max, label, fill }) {
  const width = Math.max(8, Math.round((value / max) * 280));
  return (
    <g>
      <rect x="8" y={y} width="624" height="28" rx="4" fill="#16161a" />
      <rect x="12" y={y + 4} width={width} height="20" rx="3" fill={fill} />
      <text x="300" y={y + 19} fill="#f4f4ef" fontSize="12" fontFamily="ui-monospace, monospace">
        {label}
      </text>
    </g>
  );
}
