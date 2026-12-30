import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("Lighthouse locks 3-run medians at 1.00 on every category and every page", async () => {
  const config = JSON.parse(await readFile("lighthouserc.json", "utf8"));
  assert.equal(config.ci.collect.numberOfRuns, 3);
  assert.equal(config.ci.assert.aggregationMethod, "median");
  assert.equal(config.ci.assert.assertions["categories:performance"][1].minScore, 1);
  assert.equal(config.ci.assert.assertions["categories:accessibility"][1].minScore, 1);
  assert.equal(config.ci.assert.assertions["categories:best-practices"][1].minScore, 1);
  assert.equal(config.ci.assert.assertions["categories:seo"][1].minScore, 1);
  assert.equal(config.ci.assert.assertions["largest-contentful-paint"][1].maxNumericValue, 2500);
  assert.equal(config.ci.assert.assertions["cumulative-layout-shift"][1].maxNumericValue, 0.1);
  const urls = config.ci.collect.url;
  for (const path of ["/", "/research.html", "/falsification.html", "/methods.html", "/falsified.html", "/trades.html", "/research-status.html"]) {
    assert.equal(urls.includes(path), true, `missing ${path}`);
  }
});

test("Mobile Lighthouse locks 3-run medians on every page without relaxing desktop 1.00", async () => {
  const desktop = JSON.parse(await readFile("lighthouserc.json", "utf8"));
  const mobile = JSON.parse(await readFile("lighthouserc.mobile.json", "utf8"));
  assert.equal(desktop.ci.assert.assertions["categories:performance"][1].minScore, 1);
  assert.equal(mobile.ci.collect.numberOfRuns, 3);
  assert.equal(mobile.ci.collect.settings.formFactor, "mobile");
  assert.equal(mobile.ci.assert.aggregationMethod, "median");
  assert.equal(mobile.ci.assert.assertions["categories:performance"][1].minScore, 0.95);
  assert.equal(desktop.ci.assert.assertions["categories:performance"][1].minScore, 1);
  assert.equal(desktop.ci.assert.assertions["largest-contentful-paint"][1].maxNumericValue, 2500);
  assert.equal(desktop.ci.assert.assertions["cumulative-layout-shift"][1].maxNumericValue, 0.1);
  assert.equal(mobile.ci.assert.assertions["largest-contentful-paint"][1].maxNumericValue, 4000);
  assert.equal(mobile.ci.assert.assertions["cumulative-layout-shift"][1].maxNumericValue, 0.1);
  assert.equal(mobile.ci.assert.assertions["categories:accessibility"][1].minScore, 1);
  assert.equal(mobile.ci.assert.assertions["categories:best-practices"][1].minScore, 1);
  assert.equal(mobile.ci.assert.assertions["categories:seo"][1].minScore, 1);
  const urls = mobile.ci.collect.url;
  for (const path of ["/", "/research.html", "/falsification.html", "/methods.html", "/falsified.html", "/trades.html", "/research-status.html"]) {
    assert.equal(urls.includes(path), true, `mobile missing ${path}`);
  }
  const script = await readFile("scripts/check-lighthouse.mjs", "utf8");
  assert.match(script, /lighthouserc\.json/);
  assert.match(script, /lighthouserc\.mobile\.json/);
  assert.ok(script.indexOf("lighthouserc.json") < script.indexOf("lighthouserc.mobile.json"));
});

test("Playwright CI keeps named axe and mobile visual snapshot jobs", async () => {
  const yaml = await readFile(".github/workflows/ci.yml", "utf8");
  assert.match(yaml, /Lighthouse 3-run medians \(desktop then mobile; LCP\/CLS budgets\)/);
  assert.ok(
    yaml.indexOf("npx playwright install") < yaml.indexOf("npm run check:lighthouse"),
    "Lighthouse must run after Playwright so Chromium is warm on a busy runner",
  );
  assert.match(yaml, /Accessibility audit \(axe, WCAG 2.2 AA\)/);
  assert.match(yaml, /Visual regression snapshots/);
  const visual = await readFile("e2e/visual.spec.js", "utf8");
  assert.match(visual, /mobile visual snapshot set/);
  assert.match(visual, /desktop visual snapshot set/);
  assert.match(visual, /width: 390/);
  const a11y = await readFile("e2e/a11y.spec.js", "utf8");
  assert.match(a11y, /expectNoAxeViolations/);
  assert.match(a11y, /toEqual\(\[\]\)/);
});

test("JS/CSS byte budgets stay in Frontend CI so the Lighthouse floor cannot regress silently", async () => {
  const budget = await readFile("scripts/check-bundle-budget.mjs", "utf8");
  assert.match(budget, /MAX_JS_BYTES = 1_490_000/);
  assert.match(budget, /MAX_CSS_BYTES = 250_000/);
  const yaml = await readFile(".github/workflows/ci.yml", "utf8");
  assert.match(yaml, /npm run check:budget/);
  assert.match(yaml, /npm run check:lighthouse/);
});
