export const SITE_ORIGIN = "https://brendanbowers1-bit.github.io/bowers-frontier-institute";
export const REPO_URL = "https://github.com/brendanbowers1-bit/bowers-frontier-institute";
export const REGISTRY_URL = `${SITE_ORIGIN}/registry.json`;
export const SCHEMA_URL = `${SITE_ORIGIN}/registry.schema.json`;
export const METHODS_URL = `${SITE_ORIGIN}/methods.html`;
export const RESEARCH_URL = `${SITE_ORIGIN}/research.html`;
export const FALSIFICATION_URL = `${SITE_ORIGIN}/falsification.html`;
export const STATUS_URL = `${SITE_ORIGIN}/research-status.html`;
export const CITATION_YEAR = "2026";
export const CITATION_AUTHOR = "Bowers Frontier Institute";
export const ORG_ID = `${SITE_ORIGIN}#org`;
export const ORG_IMAGE = `${SITE_ORIGIN}/social-card.png`;

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: CITATION_AUTHOR,
    url: SITE_ORIGIN,
    logo: ORG_IMAGE,
    description: "Paper / research only. No live orders, real funds, or exchange API keys.",
  };
}

const PAPER_NOTE =
  "Paper / research only. PASS is a pre-registered statistical gate, not a trading edge. No live orders.";

function escapeBibtex(value) {
  return String(value ?? "")
    .replaceAll("\\", "\\\\")
    .replaceAll("{", "\\{")
    .replaceAll("}", "\\}");
}

function bibKey(prefix, id) {
  return `${prefix}-${String(id).replaceAll(/[^A-Za-z0-9_-]/g, "-")}`;
}

export function miscBibtex({ key, title, url, note }) {
  const lines = [
    `@misc{${key},`,
    `  title = {${escapeBibtex(title)}},`,
    `  author = {{${CITATION_AUTHOR}}},`,
    `  year = {${CITATION_YEAR}},`,
    `  howpublished = {\\url{${url}}},`,
    `  note = {${escapeBibtex(note ?? PAPER_NOTE)}}`,
    `}`,
  ];
  return `${lines.join("\n")}\n`;
}

export function methodsBibtex() {
  return miscBibtex({
    key: "bfi-methods-2026",
    title: "How Bowers Frontier Institute scores lab holdouts",
    url: METHODS_URL,
  });
}

export function datasetBibtex() {
  return miscBibtex({
    key: "bfi-public-registry-2026",
    title: "Bowers Frontier Institute public research and falsification registry",
    url: REGISTRY_URL,
    note: `${PAPER_NOTE} Machine-readable JSON Schema export of pinned rows.`,
  });
}

export function researchEntryBibtex(item) {
  return miscBibtex({
    key: bibKey("bfi-research", item.id),
    title: item.title,
    url: `${RESEARCH_URL}#${item.id}`,
    note: `Lab ${item.lab}. Status ${item.status ?? item.displayStatus}. ${PAPER_NOTE}`,
  });
}

export function falsificationEntryBibtex(item) {
  return miscBibtex({
    key: bibKey("bfi-falsification", item.id),
    title: item.title,
    url: `${FALSIFICATION_URL}#${item.id}`,
    note: `Lab ${item.lab}. Verdict ${item.displayStatus}. ${PAPER_NOTE}`,
  });
}
