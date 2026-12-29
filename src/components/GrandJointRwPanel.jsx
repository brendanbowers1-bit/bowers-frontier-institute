import { GRAND_JOINT_RW, formatJointFraction } from "../lib/grandJointRw.js";

export function GrandJointRwPanel({ t }) {
  const joint = GRAND_JOINT_RW.grandJoint;
  const power = GRAND_JOINT_RW.power;
  return (
    <section
      className="multiple-testing"
      id="grand-joint-rw"
      data-testid="grand-joint-rw"
      aria-labelledby="grand-joint-heading"
    >
      <h2 id="grand-joint-heading">
        {t("falsification.grandJointTitle", "Grand joint Romano–Wolf and power/MDE")}
      </h2>
      <p className="multiple-testing-lede">
        {t(
          "falsification.grandJointLede",
          "Published family-level versus grand-joint survivor counts, block-length sensitivity b=5/10/20, and power/MDE badges. Not recomputed. Conservative Holm/BH stay 0. Not a trading edge.",
        )}
      </p>
      <p data-testid="grand-joint-headline">
        {t("falsification.grandJointHeadline", "Grand joint A–E at primary b=10")}:{" "}
        {formatJointFraction(joint.rw5[10], joint.m)}
      </p>
      <div className="multiple-testing-scroll">
        <table className="multiple-testing-table" data-testid="grand-joint-family-table">
          <caption>
            {t("falsification.grandJointFamilyCaption", "Family-level versus grand-joint Romano–Wolf survivors")}
          </caption>
          <thead>
            <tr>
              <th scope="col">{t("falsification.ledgerFamily", "Family")}</th>
              <th scope="col">{t("falsification.ledgerM", "m")}</th>
              <th scope="col">{t("falsification.familyLevelRw", "Family-level RW 5%")}</th>
              <th scope="col">{t("falsification.jointRw", "Grand-joint RW at b=10")}</th>
              <th scope="col">{t("falsification.blockB5", "b=5")}</th>
              <th scope="col">{t("falsification.blockB10", "b=10")}</th>
              <th scope="col">{t("falsification.blockB20", "b=20")}</th>
              <th scope="col">{t("falsification.ledgerSource", "Source PR")}</th>
            </tr>
          </thead>
          <tbody>
            {GRAND_JOINT_RW.families.map((row) => {
              const jointRow = joint.byFamilyAtPrimary.find((item) => row.family.startsWith(item.family));
              return (
                <tr key={row.family} data-testid={`grand-joint-row-${row.family}`}>
                  <th scope="row">{row.family}</th>
                  <td>{row.m}</td>
                  <td data-testid={`family-rw-${row.family}`}>{formatJointFraction(row.rw5[10], row.m)}</td>
                  <td>{jointRow ? jointRow.joint : "—"}</td>
                  <td>{formatJointFraction(row.rw5[5], row.m)}</td>
                  <td>{formatJointFraction(row.rw5[10], row.m)}</td>
                  <td>{formatJointFraction(row.rw5[20], row.m)}</td>
                  <td>
                    <a href={row.sourcePrUrl} rel="noreferrer noopener" target="_blank">
                      #{row.sourcePr}
                    </a>
                  </td>
                </tr>
              );
            })}
            <tr data-testid="grand-joint-row-A-E">
              <th scope="row">{t("falsification.grandJointRow", "Grand joint A–E")}</th>
              <td>{joint.m}</td>
              <td>—</td>
              <td data-testid="grand-joint-primary">{formatJointFraction(joint.rw5[10], joint.m)}</td>
              <td data-testid="grand-joint-b5">{formatJointFraction(joint.rw5[5], joint.m)}</td>
              <td data-testid="grand-joint-b10">{formatJointFraction(joint.rw5[10], joint.m)}</td>
              <td data-testid="grand-joint-b20">{formatJointFraction(joint.rw5[20], joint.m)}</td>
              <td>
                <a href={joint.sourcePrUrl} rel="noreferrer noopener" target="_blank">
                  #{joint.sourcePr}
                </a>
              </td>
            </tr>
            <tr data-testid="grand-joint-row-A-F">
              <th scope="row">{t("falsification.grandJointAfRow", "Grand joint A–F")}</th>
              <td>{GRAND_JOINT_RW.grandJointAF.m}</td>
              <td>—</td>
              <td data-testid="grand-joint-af-primary">
                {formatJointFraction(GRAND_JOINT_RW.grandJointAF.rw5[10], GRAND_JOINT_RW.grandJointAF.m)}
              </td>
              <td>—</td>
              <td>{formatJointFraction(GRAND_JOINT_RW.grandJointAF.rw5[10], GRAND_JOINT_RW.grandJointAF.m)}</td>
              <td>—</td>
              <td>
                <a href={GRAND_JOINT_RW.grandJointAF.sourcePrUrl} rel="noreferrer noopener" target="_blank">
                  #{GRAND_JOINT_RW.grandJointAF.sourcePr}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="multiple-testing-lede" data-testid="grand-joint-note">
        {joint.note}
      </p>
      <h3 id="power-mde-heading">{t("falsification.powerTitle", "Power / MDE badges")}</h3>
      <p className="multiple-testing-lede">
        {t(
          "falsification.powerLede",
          "Badges are copied from published lab fields only. underpowered means n is below the published n80=2854 needed to clear 170.5 bps, or a published underpowered_for_joint_control label. genuine_null is reserved for a published lab label. FALSIFIED is a scored holdout miss. Not a trading edge.",
        )}
      </p>
      <p data-testid="power-genuine-null-count">
        {t("falsification.genuineNullCount", "Published genuine_null badges")}: {power.genuineNullPublished}
      </p>
      <div className="multiple-testing-scroll">
        <table className="multiple-testing-table" data-testid="power-mde-table">
          <caption>{t("falsification.powerTitle", "Power / MDE badges")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("falsification.powerRow", "Row")}</th>
              <th scope="col">{t("falsification.powerN", "n")}</th>
              <th scope="col">{t("falsification.powerMde", "MDE 80%")}</th>
              <th scope="col">{t("falsification.powerBadge", "Badge")}</th>
              <th scope="col">{t("falsification.powerNote", "Note")}</th>
            </tr>
          </thead>
          <tbody>
            {power.rows.map((row) => (
              <tr key={row.id} data-testid={`power-row-${row.id}`}>
                <th scope="row">{row.label}</th>
                <td>{row.nTarget != null ? `${row.n} / ${row.nTarget}` : row.n}</td>
                <td>{row.mde == null ? "—" : `$${row.mde} / 100`}</td>
                <td>
                  <span className={`power-badge power-badge-${row.badge}`} data-testid={`power-badge-${row.id}`}>
                    {row.badge}
                  </span>
                </td>
                <td>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
