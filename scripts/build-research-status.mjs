import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { organizationNode, SITE_ORIGIN, STATUS_URL } from "../src/lib/citations.js";
import { buildResearchStatus, assertStatusMatchesRegistries } from "./lib/research-status.mjs";

const root = process.cwd();
const check = process.argv.includes("--check");
const hypotheses = JSON.parse(await readFile(join(root, "data/research/hypotheses.json"), "utf8"));
const falsification = JSON.parse(await readFile(join(root, "data/research/falsification.json"), "utf8"));
const status = buildResearchStatus(hypotheses, falsification);
const jsonSerialized = `${JSON.stringify(status, null, 2)}\n`;
const htmlSerialized = renderStatusPage(status);

const dataPath = join(root, "data/research/research-status.json");
const publicJsonPath = join(root, "public/research-status.json");
const publicHtmlPath = join(root, "public/research-status.html");

if (check) {
  const existingData = await readFile(dataPath, "utf8");
  const existingPublic = await readFile(publicJsonPath, "utf8");
  const existingHtml = await readFile(publicHtmlPath, "utf8");
  if (existingData !== jsonSerialized || existingPublic !== jsonSerialized) {
    throw new Error("research-status.json is out of date. Run: node scripts/build-research-status.mjs");
  }
  if (existingHtml !== htmlSerialized) {
    throw new Error("research-status.html is out of date. Run: node scripts/build-research-status.mjs");
  }
  const parsed = JSON.parse(existingData);
  const mismatches = assertStatusMatchesRegistries(parsed, hypotheses, falsification);
  if (mismatches.length > 0) {
    throw new Error(`Research status drifted from the registries:\n- ${mismatches.join("\n- ")}`);
  }
  console.log(
    `Research status check passed (research ${status.research}, falsification ${status.falsification}; FALSIFIED ${status.falsified}, open ${status.open}).`,
  );
} else {
  await writeFile(dataPath, jsonSerialized);
  await writeFile(publicJsonPath, jsonSerialized);
  await writeFile(publicHtmlPath, htmlSerialized);
  console.log(`Wrote ${dataPath}, ${publicJsonPath}, and ${publicHtmlPath}.`);
}

function renderStatusPage(doc) {
  const origin = SITE_ORIGIN;
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "ScholarlyArticle",
        "@id": `${STATUS_URL}#article`,
        name: "Research status",
        headline: "Live counts of claims tested, falsified, and open",
        description: doc.disclaimer,
        url: STATUS_URL,
        image: `${origin}/social-card.png`,
        isAccessibleForFree: true,
        keywords: "paper research only, research status, no trading signals",
        author: { "@id": `${origin}#org` },
        publisher: { "@id": `${origin}#org` },
      },
    ],
  });
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <link rel="apple-touch-icon" sizes="180x180" href="./apple-touch-icon.png" />
    <link rel="manifest" href="./manifest.webmanifest" />
    <link rel="canonical" href="${origin}/research-status.html" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta
      name="description"
      content="Deploy-time counts from the pinned research (${doc.research}) and falsification (${doc.falsification}) registries. Paper/research only — no live orders, funds, or trading signals."
    />
    <meta name="theme-color" content="#050506" />
    <meta name="robots" content="index,follow" />
    <meta property="og:title" content="Research status | Bowers Frontier Institute" />
    <meta property="og:site_name" content="Bowers Frontier Institute" />
    <meta
      property="og:description"
      content="Live counts of claims tested, falsified, and still open. Not a trading signal."
    />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${origin}/research-status.html" />
    <meta property="og:image" content="${origin}/social-card.png" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Bowers Frontier Institute research status — paper/research only" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Research status | Bowers Frontier Institute" />
    <meta
      name="twitter:description"
      content="Live counts of claims tested, falsified, and still open. Not a trading signal."
    />
    <meta name="twitter:image" content="${origin}/social-card.png" />
    <meta name="twitter:image:alt" content="Bowers Frontier Institute research status — paper/research only" />
    <title>Bowers Frontier Institute | Research status</title>
    <script type="application/ld+json">${jsonLd}</script>
    <link rel="preload" href="./fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin />
    <style>
      @font-face {
        font-family: "IBM Plex Sans";
        font-style: normal;
        font-display: swap;
        font-weight: 400;
        src: url("./fonts/ibm-plex-sans-latin-400-normal.woff2") format("woff2");
      }
      :root {
        color-scheme: dark;
        --void: #050506;
        --ivory: #f4f4ef;
        --muted: #c9c4b8;
        --border: rgba(235, 230, 220, 0.12);
      }
      * { box-sizing: border-box; }
      html, body {
        margin: 0;
        background: var(--void);
        color: var(--muted);
        font-family: "IBM Plex Sans", system-ui, sans-serif;
        line-height: 1.6;
      }
      .skip-link {
        position: fixed;
        top: 0.75rem;
        left: 0.75rem;
        z-index: 100;
        padding: 0.75rem 1rem;
        color: #050506;
        background: #f4f4ef;
        border-radius: 999px;
        transform: translateY(-150%);
      }
      .skip-link:focus-visible {
        outline: 2px solid #f4f4ef;
        outline-offset: 3px;
        transform: translateY(0);
      }
      a { color: inherit; }
      a:focus-visible {
        outline: 2px solid var(--ivory);
        outline-offset: 3px;
      }
      .status-top {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem 1.5rem;
        align-items: center;
        justify-content: space-between;
        max-width: 72rem;
        margin: 0 auto;
        padding: 1.25rem 1.25rem 0;
      }
      .status-brand {
        color: var(--ivory);
        text-decoration: none;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        font-size: 0.85rem;
      }
      .status-nav {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem 1rem;
      }
      .status-nav a {
        color: #ddd8cc;
        text-underline-offset: 0.2em;
      }
      .status-nav a[aria-current="page"] { color: var(--ivory); }
      .status-main {
        max-width: 72rem;
        margin: 0 auto;
        padding: 2rem 1.25rem 4rem;
      }
      .status-kicker {
        margin: 0;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        font-size: 0.75rem;
      }
      h1 {
        margin: 0.35rem 0 0.75rem;
        color: var(--ivory);
        font-size: clamp(1.8rem, 4vw, 2.6rem);
        font-weight: 500;
      }
      .status-lede { max-width: 40rem; }
      .status-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
        gap: 0.75rem;
        margin: 1.75rem 0;
      }
      .status-card {
        margin: 0;
        padding: 1rem 1rem 0.85rem;
        border: 1px solid var(--border);
        border-radius: 0.75rem;
      }
      .status-card dt {
        margin: 0;
        font-size: 0.78rem;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }
      .status-card dd {
        margin: 0.2rem 0 0;
        color: var(--ivory);
        font-size: 1.85rem;
        font-variant-numeric: tabular-nums;
      }
      .status-note, .status-footer {
        max-width: 40rem;
        font-size: 0.92rem;
      }
      .status-footer { margin-top: 2.5rem; }
      @media (max-width: 640px) {
        .status-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
    </style>
  </head>
  <body>
    <a class="skip-link" href="#research-status">Skip to research status</a>
    <header class="status-top">
      <a class="status-brand" href="./">BR3N · Macro Labs</a>
      <nav class="status-nav" aria-label="Research">
        <a href="./">Dashboard</a>
        <a href="./research.html">Research</a>
        <a href="./falsification.html">Falsification</a>
        <a href="./falsified.html">Falsified</a>
        <a href="./methods.html">Methods</a>
        <a href="./research-status.html" aria-current="page">Status</a>
      </nav>
    </header>
    <main
      class="status-main"
      id="research-status"
      data-testid="research-status"
      data-research="${doc.research}"
      data-falsification="${doc.falsification}"
      data-falsified="${doc.falsified}"
      data-open="${doc.open}"
      data-fail-n="${doc.failN}"
      data-pass="${doc.pass}"
    >
      <p class="status-kicker">Paper / research only</p>
      <h1>Research status</h1>
      <p class="status-lede">
        Counts baked at deploy time from the pinned research and falsification registries.
        They are not a trading book, a live feed, or a signal.
      </p>
      <dl class="status-grid">
        <div class="status-card">
          <dt>Claims tested</dt>
          <dd data-testid="status-research-count">${doc.research}</dd>
        </div>
        <div class="status-card">
          <dt>Falsification rows</dt>
          <dd data-testid="status-falsification-count">${doc.falsification}</dd>
        </div>
        <div class="status-card">
          <dt>Falsified</dt>
          <dd data-testid="status-falsified-count">${doc.falsified}</dd>
        </div>
        <div class="status-card">
          <dt>Open (UNSCORED)</dt>
          <dd data-testid="status-open-count">${doc.open}</dd>
        </div>
        <div class="status-card">
          <dt>FAIL-N</dt>
          <dd data-testid="status-failn-count">${doc.failN}</dd>
        </div>
        <div class="status-card">
          <dt>PASS (gate only)</dt>
          <dd data-testid="status-pass-count">${doc.pass}</dd>
        </div>
      </dl>
      <p class="status-note">
        ${doc.disclaimer}
        Research cards still marked OPEN: ${doc.researchBadges.OPEN}.
        Published genuine_null cells stay at ${doc.genuineNullPublished}.
      </p>
      <p class="status-note">
        <a href="./research.html">Research registry</a>
        · <a href="./falsification.html">Falsification ledger</a>
        · <a href="./research-status.json">Machine-readable counts</a>
      </p>
      <p class="status-footer">Research only. Nothing here is investment advice, trade execution, or a recommendation for any account.</p>
    </main>
  </body>
</html>
`;
}
