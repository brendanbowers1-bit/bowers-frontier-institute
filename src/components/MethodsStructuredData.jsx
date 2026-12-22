import {
  CITATION_AUTHOR,
  METHODS_URL,
  REGISTRY_URL,
  REPO_URL,
  SCHEMA_URL,
  SITE_ORIGIN,
} from "../lib/citations.js";

const IMAGE = `${SITE_ORIGIN}/social-card.png`;

export function MethodsStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ScholarlyArticle",
        "@id": `${METHODS_URL}#article`,
        name: "How Bowers Frontier Institute scores lab holdouts",
        headline: "Pre-registration, sealed holdouts, and falsification scoring",
        description:
          "Public methods for pre-registered paper hypotheses. PASS is a statistical gate, not a trading edge. No live orders or funds.",
        url: METHODS_URL,
        image: IMAGE,
        isAccessibleForFree: true,
        keywords: "pre-registration, sealed holdout, falsification, paper research only",
        author: { "@type": "Organization", name: CITATION_AUTHOR },
        publisher: { "@type": "Organization", name: CITATION_AUTHOR, url: SITE_ORIGIN },
        citation: REPO_URL,
        encoding: { "@type": "MediaObject", contentUrl: `${SITE_ORIGIN}/CITATION.cff` },
      },
      {
        "@type": "Dataset",
        "@id": `${REGISTRY_URL}#dataset`,
        name: "Bowers Frontier Institute public research and falsification registry",
        description:
          "Vendored, schema-validated holdout verdicts (36 research, 43 falsification). PASS is not a trading edge.",
        url: REGISTRY_URL,
        license: REPO_URL,
        isAccessibleForFree: true,
        creator: { "@type": "Organization", name: CITATION_AUTHOR },
        distribution: [
          { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: REGISTRY_URL },
          { "@type": "DataDownload", encodingFormat: "application/schema+json", contentUrl: SCHEMA_URL },
        ],
      },
      {
        "@type": "HowTo",
        "@id": `${METHODS_URL}#howto`,
        name: "Falsification scoring",
        url: `${METHODS_URL}#scoring`,
        image: IMAGE,
        step: [
          { "@type": "HowToStep", name: "Pre-register", url: `${METHODS_URL}#pre-registration` },
          { "@type": "HowToStep", name: "Seal holdouts", url: `${METHODS_URL}#sealed-holdouts` },
          { "@type": "HowToStep", name: "Score FALSIFIED, FAIL-N, UNSCORED, or PASS", url: `${METHODS_URL}#scoring` },
        ],
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}
