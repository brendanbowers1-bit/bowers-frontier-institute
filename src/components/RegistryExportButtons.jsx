import { exportRows } from "../lib/registryExport.js";

export function RegistryExportButtons({ rows, book, t }) {
  return (
    <div className="falsification-filter-exports" data-testid={`${book}-export`}>
      <button
        type="button"
        data-testid={`${book}-export-json`}
        onClick={() => exportRows(rows, { book, format: "json" })}
      >
        {t("falsification.exportJson", "JSON")}
      </button>
      <button
        type="button"
        data-testid={`${book}-export-csv`}
        onClick={() => exportRows(rows, { book, format: "csv" })}
      >
        {t("falsification.exportCsv", "CSV")}
      </button>
      <button
        type="button"
        data-testid={`${book}-export-bibtex`}
        onClick={() => exportRows(rows, { book, format: "bibtex" })}
      >
        {t("falsification.exportBibtex", "BibTeX")}
      </button>
    </div>
  );
}
