import { readFile } from "node:fs/promises";

const failures = [];
const fail = (message) => failures.push(message);

const requiredSitemap = [
  "research.html",
  "falsification.html",
  "methods.html",
  "falsified.html",
  "research-status.html",
  "research-status.json",
  "registry.json",
  "registry.csv",
  "feed.xml",
  "replication-manifest.json",
];

const [robots, sitemap, statusHtml, researchSd, falsificationSd, methodsSd] = await Promise.all([
  readFile("public/robots.txt", "utf8"),
  readFile("public/sitemap.xml", "utf8"),
  readFile("public/research-status.html", "utf8"),
  readFile("src/components/ResearchStructuredData.jsx", "utf8"),
  readFile("src/components/FalsificationStructuredData.jsx", "utf8"),
  readFile("src/components/MethodsStructuredData.jsx", "utf8"),
]);

if (!/^User-agent:\s*\*/m.test(robots)) {
  fail("robots.txt must declare User-agent: *.");
}
if (!robots.includes("Sitemap: https://brendanbowers1-bit.github.io/bowers-frontier-institute/sitemap.xml")) {
  fail("robots.txt must declare the GitHub Pages sitemap URL.");
}

for (const path of requiredSitemap) {
  if (!sitemap.includes(path)) {
    fail(`sitemap.xml is missing ${path}.`);
  }
}
if (!sitemap.includes("<lastmod>")) {
  fail("sitemap.xml must include lastmod dates for HTML pages.");
}

for (const [label, source] of [
  ["ResearchStructuredData", researchSd],
  ["FalsificationStructuredData", falsificationSd],
  ["MethodsStructuredData", methodsSd],
]) {
  if (!source.includes("organizationNode()")) {
    fail(`${label} must include a first-class Organization node.`);
  }
  if (!source.includes('"@type": "ScholarlyArticle"')) {
    fail(`${label} must include ScholarlyArticle.`);
  }
}

const jsonLdMatch = statusHtml.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
if (!jsonLdMatch) {
  fail("research-status.html must include JSON-LD.");
} else {
  const graph = JSON.parse(jsonLdMatch[1]);
  const types = (graph["@graph"] ?? []).map((node) => node["@type"]);
  if (!types.includes("Organization")) {
    fail("research-status JSON-LD must include Organization.");
  }
  if (!types.includes("ScholarlyArticle")) {
    fail("research-status JSON-LD must include ScholarlyArticle.");
  }
}

if (failures.length > 0) {
  console.error("JSON-LD / sitemap / robots check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("JSON-LD, sitemap, and robots checks passed (Organization + ScholarlyArticle).");
