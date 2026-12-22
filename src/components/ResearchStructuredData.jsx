import hypothesesDoc from "../../data/research/hypotheses.json";
import { CITATION_AUTHOR, REGISTRY_URL, REPO_URL, RESEARCH_URL, SITE_ORIGIN } from "../lib/citations.js";

const IMAGE = `${SITE_ORIGIN}/social-card.png`;

export function ResearchStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ScholarlyArticle",
        "@id": `${RESEARCH_URL}#article`,
        name: "Pre-registered hypotheses and verdicts",
        headline: "Pinned lab holdouts, including negative results",
        description: hypothesesDoc.disclaimer,
        url: RESEARCH_URL,
        image: IMAGE,
        isAccessibleForFree: true,
        keywords: "paper research only, no trading signals, falsified hypotheses",
        author: { "@type": "Organization", name: CITATION_AUTHOR },
        publisher: { "@type": "Organization", name: CITATION_AUTHOR, url: SITE_ORIGIN },
      },
      {
        "@type": "ResearchProject",
        "@id": `${RESEARCH_URL}#project`,
        name: "Bowers Frontier Institute lab holdouts",
        description: hypothesesDoc.disclaimer,
        url: RESEARCH_URL,
        image: IMAGE,
        keywords: "paper research only, no trading signals, falsified hypotheses",
      },
      {
        "@type": "Dataset",
        "@id": `${RESEARCH_URL}#dataset`,
        name: "Pinned lab hypothesis registry",
        description: "Vendored, schema-validated holdout verdicts. No live fetch at runtime.",
        url: RESEARCH_URL,
        image: IMAGE,
        license: REPO_URL,
        isAccessibleForFree: true,
        sameAs: REGISTRY_URL,
        variableMeasured: (hypothesesDoc.hypotheses ?? []).map((item) => item.title),
        creator: { "@type": "Organization", name: CITATION_AUTHOR },
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}
