import registry from "../../data/research/falsification.json";
import { CITATION_AUTHOR, FALSIFICATION_URL, REGISTRY_URL, REPO_URL, SITE_ORIGIN } from "../lib/citations.js";

const IMAGE = `${SITE_ORIGIN}/social-card.png`;

export function FalsificationStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ScholarlyArticle",
        "@id": `${FALSIFICATION_URL}#article`,
        name: "Falsification registry",
        headline: "Pinned FALSIFIED, FAIL-N, UNSCORED, and PASS holdouts",
        description: registry.disclaimer,
        url: FALSIFICATION_URL,
        image: IMAGE,
        isAccessibleForFree: true,
        keywords: "paper research only, falsification registry, no trading edge, no trading signals",
        author: { "@type": "Organization", name: CITATION_AUTHOR },
        publisher: { "@type": "Organization", name: CITATION_AUTHOR, url: SITE_ORIGIN },
      },
      {
        "@type": "ResearchProject",
        "@id": `${FALSIFICATION_URL}#project`,
        name: "Bowers Frontier Institute falsification registry",
        description: registry.disclaimer,
        url: FALSIFICATION_URL,
        image: IMAGE,
        keywords: "paper research only, falsification registry, no trading edge, no trading signals",
      },
      {
        "@type": "Dataset",
        "@id": `${FALSIFICATION_URL}#dataset`,
        name: "Pinned falsification registry v1",
        description:
          "Vendored Arb registry.v1.json plus finance lab registry. Statuses are FALSIFIED, FAIL-N, UNSCORED, or PASS. PASS is not a trading edge.",
        url: FALSIFICATION_URL,
        image: IMAGE,
        license: REPO_URL,
        isAccessibleForFree: true,
        sameAs: REGISTRY_URL,
        variableMeasured: (registry.hypotheses ?? []).map((item) => item.title),
        creator: { "@type": "Organization", name: CITATION_AUTHOR },
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}
