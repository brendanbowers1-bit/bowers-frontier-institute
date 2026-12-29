import { ROMANO_WOLF_COMPARISON, formatRwCell } from "../lib/romanoWolfComparison.js";

export function RomanoWolfComparison({ t }) {
  return (
    <section className="multiple-testing" id="romano-wolf-comparison" aria-labelledby="romano-wolf-heading">
      <h2 id="romano-wolf-heading">
        {t("falsification.romanoWolfTitle", "Romano–Wolf versus Holm/BH")}
      </h2>
      <p className="multiple-testing-lede">
        {t(
          "falsification.romanoWolfLede",
          "Published family rejection counts only. Not recomputed on this site. Conservative Holm/FDR on the site family stay 0. PASS is not a trading edge.",
        )}
      </p>
      <div className="multiple-testing-scroll">
        <table className="multiple-testing-table" data-testid="romano-wolf-comparison">
          <caption>{t("falsification.romanoWolfTitle", "Romano–Wolf versus Holm/BH")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("falsification.ledgerFamily", "Family")}</th>
              <th scope="col">{t("falsification.ledgerSource", "Source PR")}</th>
              <th scope="col">{t("falsification.ledgerM", "m")}</th>
              <th scope="col">{t("falsification.ledgerHolm5", "Holm 5%")}</th>
              <th scope="col">{t("falsification.ledgerBh5", "BH 5%")}</th>
              <th scope="col">{t("falsification.ledgerRw5", "Romano–Wolf 5%")}</th>
              <th scope="col">{t("falsification.ledgerRwScored", "RW scored")}</th>
            </tr>
          </thead>
          <tbody>
            {ROMANO_WOLF_COMPARISON.rows.map((row) => (
              <tr key={`${row.family}-${row.sourcePr}`} data-testid={`rw-row-${row.sourcePr}-${row.family}`}>
                <th scope="row">{row.family}</th>
                <td>
                  <a href={row.sourcePrUrl} rel="noreferrer noopener" target="_blank">
                    #{row.sourcePr}
                  </a>
                </td>
                <td>{row.m}</td>
                <td data-testid={`rw-holm5-${row.family}`}>{formatRwCell(row.holm5)}</td>
                <td data-testid={`rw-bh5-${row.family}`}>{formatRwCell(row.bh5)}</td>
                <td data-testid={`rw-rw5-${row.family}`}>{formatRwCell(row.rw5)}</td>
                <td>{formatRwCell(row.rwScored)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
