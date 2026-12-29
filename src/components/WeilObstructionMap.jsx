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
          "Verified certificate counts from Hodge iterations 609–612. Hom-cups hit Q(i) disc 1 and miss Q(sqrt(-3)). Remaining members sit outside Schoen, Markman, and Hom-cups. The van Geemen half-twist is (2,4,2) and not K3 type. Type-(1,3) is K3 type (1,6,1) and is not Weil type (2,2). Unrestricted Hodge remains open and is not claimed. Not a proof and not a counterexample.",
        )}
      </p>
      <p data-testid="weil-unrestricted-open">
        {t("methods.weilUnrestricted", "Unrestricted Hodge conjecture")}: {WEIL_OBSTRUCTION.unrestrictedHodge}
      </p>
      <p data-testid="weil-locks">
        {t("methods.weilLocks", "Prior locks")}: S₃×S₃ {locks.S3xS3} / S₃×S₃×P¹ {locks.S3xS3xP1} / F×F {locks.FxF} / S₃×F{" "}
        {locks.s3xf}
      </p>
      {WEIL_OBSTRUCTION.halfTwist ? (
        <p data-testid="weil-half-twist">
          {t("methods.weilHalfTwist", "van Geemen half-twist")}: Hodge numbers (
          {WEIL_OBSTRUCTION.halfTwist.hodgeNumbers.join(", ")}) —{" "}
          {WEIL_OBSTRUCTION.halfTwist.k3Type
            ? t("methods.weilK3Yes", "K3 type")
            : t("methods.weilK3No", "not K3 type")}
          ; {t("methods.weilCycle", "Lab cycle")}: {t("methods.weilCycleNo", "no")}
        </p>
      ) : null}
      {WEIL_OBSTRUCTION.type13 ? (
        <p data-testid="weil-type13">
          {t("methods.weilType13", "Type-(1,3) Nikulin embedding")}: Hodge numbers (
          {WEIL_OBSTRUCTION.type13.hodgeNumbers.join(", ")}) — {t("methods.weilK3Yes", "K3 type")}.{" "}
          {t("methods.weilRemainingHt", "Remaining Weil HT")}: (
          {WEIL_OBSTRUCTION.type13.remainingWeilHodge.join(", ")}) — {t("methods.weilNotIhs", "not IHS")}.{" "}
          {t("methods.weilUnrestricted", "Unrestricted Hodge conjecture")}: {WEIL_OBSTRUCTION.type13.unrestrictedHodge}
        </p>
      ) : null}
      {WEIL_OBSTRUCTION.type13Cm ? (
        <p data-testid="weil-type13-cm">
          {t("methods.weilType13Cm", "Type-(1,3) CM even models")}: discs{" "}
          {WEIL_OBSTRUCTION.type13Cm.evenModelDiscs.join(" / ")} — Hodge numbers (
          {WEIL_OBSTRUCTION.type13Cm.hodgeNumbers.join(", ")}) — {t("methods.weilK3Yes", "K3 type")}.{" "}
          {t("methods.weilNotWeil22", "not Weil type (2,2)")}.{" "}
          {t("methods.weilUnrestricted", "Unrestricted Hodge conjecture")}: {WEIL_OBSTRUCTION.type13Cm.unrestrictedHodge}
        </p>
      ) : null}
      {WEIL_OBSTRUCTION.remainingMtKsCs ? (
        <p data-testid="weil-remaining-mt">
          {t("methods.weilRemainingMt", "Remaining Weil MT / KS / Clemens–Schmid")}:{" "}
          {WEIL_OBSTRUCTION.remainingMtKsCs.mtDerived};{" "}
          {t("methods.weilQuaternionNs", "quaternion KS non-split")};{" "}
          {t("methods.weilCsRank", "Clemens–Schmid N(W_K) rank")} {WEIL_OBSTRUCTION.remainingMtKsCs.clemensSchmidRank};{" "}
          {t("methods.weilVerifiers", "independent verifiers")} {WEIL_OBSTRUCTION.remainingMtKsCs.independentVerifiers}.{" "}
          {t("methods.weilUnrestricted", "Unrestricted Hodge conjecture")}:{" "}
          {WEIL_OBSTRUCTION.remainingMtKsCs.unrestrictedHodge}
        </p>
      ) : null}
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
