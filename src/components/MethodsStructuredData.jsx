const PAGE_URL = "https://brendanbowers1-bit.github.io/bowers-frontier-institute/methods.html";
const IMAGE = "https://brendanbowers1-bit.github.io/bowers-frontier-institute/social-card.png";

export function MethodsStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ScholarlyArticle",
        "@id": `${PAGE_URL}#article`,
        name: "How Bowers Frontier Institute scores lab holdouts",
        headline: "Pre-registration, sealed holdouts, and falsification scoring",
        description:
          "Public methods for pre-registered paper hypotheses. PASS is a statistical gate, not a trading edge. No live orders or funds.",
        url: PAGE_URL,
        image: IMAGE,
        isAccessibleForFree: true,
        keywords: "pre-registration, sealed holdout, falsification, paper research only",
        author: { "@type": "Organization", name: "Bowers Frontier Institute" },
      },
      {
        "@type": "HowTo",
        "@id": `${PAGE_URL}#howto`,
        name: "Falsification scoring",
        url: `${PAGE_URL}#scoring`,
        image: IMAGE,
        step: [
          { "@type": "HowToStep", name: "Pre-register", url: `${PAGE_URL}#pre-registration` },
          { "@type": "HowToStep", name: "Seal holdouts", url: `${PAGE_URL}#sealed-holdouts` },
          { "@type": "HowToStep", name: "Score FALSIFIED, FAIL-N, UNSCORED, or PASS", url: `${PAGE_URL}#scoring` },
        ],
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}
