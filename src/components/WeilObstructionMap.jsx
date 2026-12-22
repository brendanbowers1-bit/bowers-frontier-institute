import { WEIL_OBSTRUCTION } from "../lib/weilObstruction.js";

export function WeilObstructionMap({ t }) {
  const locks = WEIL_OBSTRUCTION.locks;
  return (
    <section className="multiple-testing" id="weil-obstruction" aria-labelledby="weil-obstruction-heading">
      <h2 id="weil-obstruction-heading">
        {t("methods.weilTitle", "Weil fourfold obstruction map")}
      </h2>
      <p className="multiple-testing-lede">
        {t(
          "methods.weilLede",
          "Verified certificate counts from Hodge iterations 609 and 610. Hom-cups hit Q(i) disc 1 and miss Q(sqrt(-3)). Remaining members sit outside Schoen, Markman, and Hom-cups. Unrestricted Hodge remains open. Not a proof and not a counterexample.",
        )}
      </p>
      <p data-testid="weil-unrestricted-open">
        {t("methods.weilUnrestricted", "Unrestricted Hodge conjecture")}: {WEIL_OBSTRUCTION.unrestrictedHodge}
      </p>
      <p data-testid="weil-locks">
        {t("methods.weilLocks", "Prior locks")}: S₃×S₃ {locks.S3xS3} / S₃×S₃×P¹ {locks.S3xS3xP1} / F×F {locks.FxF} / S₃×F{" "}
        {locks.s3xf}
      </p>
      <div className="multiple-testing-scroll">
        <table className="multiple-testing-table" data-testid="weil-obstruction-map">
          <caption>{t("methods.weilTitle", "Weil fourfold obstruction map")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("methods.weilField", "Field")}</th>
              <th scope="col">{t("methods.weilDisc", "Hermitian disc")}</th>
              <th scope="col">{t("methods.weilHomCups", "Hom-cups")}</th>
              <th scope="col">{t("methods.weilSchoen", "Schoen")}</th>
              <th scope="col">{t("methods.weilMarkman", "Markman")}</th>
              <th scope="col">{t("methods.weilCycle", "Lab cycle")}</th>
              <th scope="col">{t("methods.weilAlgebraicity", "Algebraicity")}</th>
            </tr>
          </thead>
          <tbody>
            {WEIL_OBSTRUCTION.members.map((row) => (
              <tr key={row.id} data-testid={`weil-member-${row.id}`}>
                <th scope="row">{row.field}</th>
                <td>{row.hermitianDisc}</td>
                <td>{row.homCups}</td>
                <td>{row.schoen}</td>
                <td>{row.markman}</td>
                <td>{row.labCycle ? t("methods.weilCycleYes", "yes") : t("methods.weilCycleNo", "no")}</td>
                <td>{row.algebraicity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
