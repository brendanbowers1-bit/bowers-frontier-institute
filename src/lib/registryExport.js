import { falsificationEntryBibtex, researchEntryBibtex } from "./citations.js";

function csvCell(value) {
  const text = value == null ? "" : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

export function rowsToJson(rows) {
  return `${JSON.stringify(rows, null, 2)}\n`;
}

export function rowsToCsv(rows) {
  const columns = ["id", "lab", "title", "displayStatus", "n", "prUrl", "verdict"];
  const lines = [columns.join(",")];
  for (const item of rows) {
    lines.push(
      columns
        .map((column) => csvCell(column === "displayStatus" ? item.displayStatus ?? item.status : item[column]))
        .join(","),
    );
  }
  return `${lines.join("\n")}\n`;
}

export function rowsToBibtex(rows, book) {
  const toBib = book === "research" ? researchEntryBibtex : falsificationEntryBibtex;
  return rows.map((item) => toBib(item)).join("\n");
}

export function downloadText(filename, text, mime) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function exportRows(rows, { book, format }) {
  const stamp = new Date().toISOString().slice(0, 10);
  if (format === "json") {
    downloadText(`${book}-${stamp}.json`, rowsToJson(rows), "application/json");
    return;
  }
  if (format === "csv") {
    downloadText(`${book}-${stamp}.csv`, rowsToCsv(rows), "text/csv");
    return;
  }
  downloadText(`${book}-${stamp}.bib`, rowsToBibtex(rows, book), "application/x-bibtex");
}
