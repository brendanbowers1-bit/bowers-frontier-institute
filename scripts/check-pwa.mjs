import { readFile } from "node:fs/promises";

const failures = [];
const fail = (message) => failures.push(message);

const [indexHtml, manifestText, serviceWorker, vercelConfig, netlifyConfig, wranglerConfig, sitemap, robots] =
  await Promise.all([
    readFile("index.html", "utf8"),
    readFile("public/manifest.webmanifest", "utf8"),
    readFile("public/service-worker.js", "utf8"),
    readFile("vercel.json", "utf8"),
    readFile("netlify.toml", "utf8"),
    readFile("wrangler.toml", "utf8"),
    readFile("public/sitemap.xml", "utf8"),
    readFile("public/robots.txt", "utf8"),
  ]);

const manifest = JSON.parse(manifestText);

if (!indexHtml.includes('rel="manifest"')) {
  fail("index.html must link to the PWA manifest.");
}

if (!indexHtml.includes("apple-mobile-web-app-capable")) {
  fail("index.html must include iOS standalone metadata.");
}

if (manifest.display !== "standalone") {
  fail("PWA manifest display must be standalone.");
}

if (!manifest.name || !manifest.short_name) {
  fail("PWA manifest must define name and short_name.");
}

if (!Array.isArray(manifest.icons) || manifest.icons.length < 2) {
  fail("PWA manifest must define at least two icons.");
}

if (!serviceWorker.includes("self.addEventListener(\"fetch\"")) {
  fail("Service worker must handle fetch events.");
}

if (!serviceWorker.includes("requestUrl.pathname.startsWith(\"/api/\")")) {
  fail("Service worker must avoid caching live API requests.");
}

if (!vercelConfig.includes("\"outputDirectory\": \"dist\"")) {
  fail("Vercel config must publish dist.");
}

if (!netlifyConfig.includes("publish = \"dist\"")) {
  fail("Netlify config must publish dist.");
}

if (!wranglerConfig.includes('pages_build_output_dir = "dist"')) {
  fail("Cloudflare Pages wrangler.toml must publish dist.");
}

if (!vercelConfig.includes("falsification") || !vercelConfig.includes("methods") || !vercelConfig.includes("falsified") || !vercelConfig.includes("research-status")) {
  fail("Vercel rewrites must keep falsification.html, methods.html, falsified.html, and research-status.html as static routes.");
}

const vercelRewrites = JSON.parse(vercelConfig).rewrites?.map((rule) => rule.source).join(" ") ?? "";
if (!vercelRewrites.includes("registry.csv") && !vercelRewrites.includes("registry\\.csv")) {
  fail("Vercel rewrites must keep registry.csv as a static route.");
}
if (!vercelRewrites.includes("feed.xml") && !vercelRewrites.includes("feed\\.xml")) {
  fail("Vercel rewrites must keep feed.xml as a static route.");
}
if (!vercelRewrites.includes("replication-manifest") ) {
  fail("Vercel rewrites must keep replication-manifest.json as a static route.");
}
if (!vercelRewrites.includes("survival-summary")) {
  fail("Vercel rewrites must keep survival-summary.json as a static route.");
}

if (
  !sitemap.includes("research.html") ||
  !sitemap.includes("falsification.html") ||
  !sitemap.includes("methods.html") ||
  !sitemap.includes("falsified.html") ||
  !sitemap.includes("research-status.html")
) {
  fail("sitemap.xml must list research, falsification, methods, falsified, and research-status.");
}

if (!sitemap.includes("registry.csv") || !sitemap.includes("feed.xml")) {
  fail("sitemap.xml must list registry.csv and feed.xml.");
}
if (!sitemap.includes("replication-manifest.json") || !sitemap.includes("replication-manifest.csv")) {
  fail("sitemap.xml must list replication-manifest.json and replication-manifest.csv.");
}
if (!sitemap.includes("survival-summary.json")) {
  fail("sitemap.xml must list survival-summary.json.");
}
if (!sitemap.includes("research-status.html") || !sitemap.includes("research-status.json")) {
  fail("sitemap.xml must list research-status.html and research-status.json.");
}

if (!robots.includes("Sitemap:")) {
  fail("robots.txt must declare the sitemap.");
}

if (failures.length > 0) {
  console.error("PWA publish check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("PWA publish check passed.");
