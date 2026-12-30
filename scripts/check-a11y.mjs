import { readFile } from "node:fs/promises";

const failures = [];
const fail = (message) => failures.push(message);

const [indexHtml, researchHtml, falsificationHtml, methodsHtml, falsifiedHtml, dashboard, dashboardCss, indexCss] = await Promise.all([
  readFile("index.html", "utf8"),
  readFile("research.html", "utf8"),
  readFile("falsification.html", "utf8"),
  readFile("methods.html", "utf8"),
  readFile("falsified.html", "utf8"),
  readFile("src/components/Br3nDashboard.jsx", "utf8"),
  readFile("src/components/Br3nDashboard.css", "utf8"),
  readFile("src/index.css", "utf8"),
]);

if (!indexHtml.includes('lang="en"')) {
  fail("index.html must set html lang.");
}

if (!indexHtml.includes('name="viewport"')) {
  fail("index.html must include a viewport meta tag.");
}

if (!indexHtml.includes("skip-link") || !indexHtml.includes('href="#overview"')) {
  fail("index.html must include a skip link to main content.");
}

if (!researchHtml.includes('lang="en"')) {
  fail("research.html must set html lang.");
}

if (!researchHtml.includes('name="viewport"')) {
  fail("research.html must include a viewport meta tag.");
}

if (!researchHtml.includes("skip-link") || !researchHtml.includes('href="#research-results"')) {
  fail("research.html must include a skip link to research results.");
}

if (researchHtml.includes("fonts.googleapis.com")) {
  fail("Research page must self-host fonts instead of Google Fonts.");
}

if (!falsificationHtml.includes('lang="en"')) {
  fail("falsification.html must set html lang.");
}

if (!falsificationHtml.includes('name="viewport"')) {
  fail("falsification.html must include a viewport meta tag.");
}

if (!falsificationHtml.includes("skip-link") || !falsificationHtml.includes('href="#falsification-registry"')) {
  fail("falsification.html must include a skip link to the registry.");
}

if (falsificationHtml.includes("fonts.googleapis.com")) {
  fail("Falsification page must self-host fonts instead of Google Fonts.");
}

if (!falsificationHtml.includes('property="og:image"') || !falsificationHtml.includes("og:image:alt")) {
  fail("Falsification page must include an Open Graph image with alt text.");
}

if (!falsificationHtml.includes('rel="canonical"')) {
  fail("falsification.html must include a canonical URL.");
}

if (!methodsHtml.includes('lang="en"')) {
  fail("methods.html must set html lang.");
}

if (!methodsHtml.includes('name="viewport"')) {
  fail("methods.html must include a viewport meta tag.");
}

if (!methodsHtml.includes("skip-link") || !methodsHtml.includes('href="#methods-article"')) {
  fail("methods.html must include a skip link to methods.");
}

if (methodsHtml.includes("fonts.googleapis.com")) {
  fail("Methods page must self-host fonts instead of Google Fonts.");
}

if (!methodsHtml.includes('property="og:image"') || !methodsHtml.includes("og:image:alt")) {
  fail("Methods page must include an Open Graph image with alt text.");
}

if (!methodsHtml.includes('rel="canonical"')) {
  fail("methods.html must include a canonical URL.");
}

if (!falsifiedHtml.includes('lang="en"')) {
  fail("falsified.html must set html lang.");
}
if (!falsifiedHtml.includes('name="viewport"')) {
  fail("falsified.html must include a viewport meta tag.");
}
if (!falsifiedHtml.includes("skip-link") || !falsifiedHtml.includes('href="#what-we-falsified"')) {
  fail("falsified.html must include a skip link to what we falsified.");
}
if (falsifiedHtml.includes("fonts.googleapis.com")) {
  fail("Falsified page must self-host fonts instead of Google Fonts.");
}
if (!falsifiedHtml.includes('property="og:image"') || !falsifiedHtml.includes("og:image:alt")) {
  fail("Falsified page must include an Open Graph image with alt text.");
}
if (!falsifiedHtml.includes('rel="canonical"')) {
  fail("falsified.html must include a canonical URL.");
}

const statusHtml = await readFile("public/research-status.html", "utf8");
if (!statusHtml.includes('lang="en"')) {
  fail("research-status.html must set html lang.");
}
if (!statusHtml.includes('name="viewport"')) {
  fail("research-status.html must include a viewport meta tag.");
}
if (!statusHtml.includes("skip-link") || !statusHtml.includes('href="#research-status"')) {
  fail("research-status.html must include a skip link to research status.");
}
if (statusHtml.includes("fonts.googleapis.com")) {
  fail("Research status page must self-host fonts instead of Google Fonts.");
}
if (!statusHtml.includes("font-display: swap")) {
  fail("Research status page web fonts must request font-display swap.");
}
if (!statusHtml.includes('property="og:image"') || !statusHtml.includes("og:image:alt")) {
  fail("Research status page must include an Open Graph image with alt text.");
}
if (!statusHtml.includes("twitter:image:alt")) {
  fail("Research status Twitter card must include image alt text.");
}
if (!statusHtml.includes('rel="canonical"')) {
  fail("research-status.html must include a canonical URL.");
}

if (indexHtml.includes("fonts.googleapis.com")) {
  fail("Dashboard must self-host fonts instead of Google Fonts.");
}

if (!indexCss.includes("font-display: swap")) {
  fail("Self-hosted web fonts must request font-display swap.");
}

const tradesHtml = await readFile("public/trades.html", "utf8");
if (tradesHtml.includes("fonts.googleapis.com")) {
  fail("Trades page must self-host fonts instead of Google Fonts.");
}
if (!tradesHtml.includes("skip-link") || !tradesHtml.includes('href="#trades-board"')) {
  fail("Trades page must include a skip link to the trade board.");
}
if (!tradesHtml.includes("font-display: swap")) {
  fail("Trades page web fonts must request font-display swap.");
}

if (
  !indexHtml.includes('property="og:image"') ||
  !researchHtml.includes('property="og:image"') ||
  !falsificationHtml.includes('property="og:image"') ||
  !methodsHtml.includes('property="og:image"') ||
  !falsifiedHtml.includes('property="og:image"')
) {
  fail("Dashboard, research, falsification, methods, and falsified pages must include an Open Graph image.");
}

if (
  !indexHtml.includes("og:image:alt") ||
  !researchHtml.includes("og:image:alt") ||
  !falsificationHtml.includes("og:image:alt") ||
  !methodsHtml.includes("og:image:alt") ||
  !falsifiedHtml.includes("og:image:alt")
) {
  fail("Open Graph images must include alt text.");
}

if (
  !indexHtml.includes("twitter:image:alt") ||
  !researchHtml.includes("twitter:image:alt") ||
  !falsificationHtml.includes("twitter:image:alt") ||
  !methodsHtml.includes("twitter:image:alt") ||
  !falsifiedHtml.includes("twitter:image:alt")
) {
  fail("Twitter card images must include alt text.");
}

if (!dashboard.includes("aria-expanded")) {
  fail("Dashboard mobile navigation must expose aria-expanded.");
}

if (!dashboard.includes('id="overview"')) {
  fail("Dashboard must expose an overview landmark target for the skip link.");
}

if (!dashboard.includes("aria-live")) {
  fail("Dashboard must announce live-feed status.");
}

if (!dashboardCss.includes(":focus-visible") && !indexCss.includes(":focus-visible")) {
  fail("Visible keyboard focus styles are required.");
}

if (!indexCss.includes("prefers-reduced-motion")) {
  fail("Reduced-motion fallback is required.");
}

if (/autofocus/i.test(`${indexHtml}\n${dashboard}`)) {
  fail("Autofocus is not allowed on the production dashboard.");
}

if (failures.length > 0) {
  console.error("Accessibility check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Accessibility check passed.");
