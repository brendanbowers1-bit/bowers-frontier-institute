import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

async function expectNoAxeViolations(page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const summary = results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    nodes: violation.nodes.map((node) => node.target),
  }));
  expect(summary, JSON.stringify(summary, null, 2)).toEqual([]);
}

test("dashboard meets WCAG 2.2 AA with zero axe violations", async ({ page }) => {
  await page.goto("/?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Macro command/i })).toBeVisible({
    timeout: 15_000,
  });
  await expectNoAxeViolations(page);
});

test("falsification registry meets WCAG 2.2 AA with zero axe violations", async ({ page }) => {
  await page.goto("/falsification.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Falsification registry/i })).toBeVisible({
    timeout: 15_000,
  });
  await expectNoAxeViolations(page);
});

test("research results meet WCAG 2.2 AA with zero axe violations", async ({ page }) => {
  await page.goto("/research.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Pre-registered hypotheses/i })).toBeVisible({
    timeout: 15_000,
  });
  await expectNoAxeViolations(page);
});

test("methods page meets WCAG 2.2 AA with zero axe violations", async ({ page }) => {
  await page.goto("/methods.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /How results are scored/i })).toBeVisible({
    timeout: 15_000,
  });
  await expectNoAxeViolations(page);
});

test("what we falsified meets WCAG 2.2 AA with zero axe violations", async ({ page }) => {
  await page.goto("/falsified.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /What we falsified/i })).toBeVisible({
    timeout: 15_000,
  });
  await expectNoAxeViolations(page);
  await page.getByTestId("falsified-filter-domain").selectOption("FX");
  await page.getByTestId("falsified-filter-verdict").selectOption("PASS");
  await page.getByTestId("falsified-filter-method").selectOption("Holm");
  await expectNoAxeViolations(page);
  await page.getByTestId("power-audit-filter-badge").selectOption("FAIL-N");
  await page.getByTestId("power-audit-filter-domain").selectOption("Arbitrage");
  await expectNoAxeViolations(page);
});

test("research filters meet WCAG 2.2 AA after domain and export controls", async ({ page }) => {
  await page.goto("/research.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Pre-registered hypotheses/i })).toBeVisible({
    timeout: 15_000,
  });
  await page.getByTestId("research-filter-domain").selectOption("Hodge");
  await page.getByTestId("research-filter-verdict").selectOption("OPEN");
  await expectNoAxeViolations(page);
});

test("research status meets WCAG 2.2 AA with zero axe violations", async ({ page }) => {
  await page.goto("/research-status.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Research status/i })).toBeVisible({
    timeout: 15_000,
  });
  await expect(page.getByTestId("status-research-count")).toHaveText("160");
  await expect(page.getByTestId("status-falsification-count")).toHaveText("177");
  await expectNoAxeViolations(page);
});

test("trades board meets WCAG 2.2 AA with zero axe violations", async ({ page }) => {
  await page.goto("/trades.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Trade board/i })).toBeVisible({
    timeout: 15_000,
  });
  await expectNoAxeViolations(page);
});

test("keyboard-only skip link moves focus to overview", async ({ page }) => {
  await page.goto("/?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Macro command/i })).toBeVisible({
    timeout: 15_000,
  });
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#overview")).toBeFocused();
});

test("keyboard-only falsification filter is reachable and operable", async ({ page }) => {
  await page.goto("/falsification.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Falsification registry/i })).toBeVisible();

  let reachedLab = false;
  for (let i = 0; i < 80; i += 1) {
    await page.keyboard.press("Tab");
    const id = await page.evaluate(() => document.activeElement?.id ?? "");
    if (id === "falsification-filter-lab") {
      reachedLab = true;
      break;
    }
  }
  expect(reachedLab).toBeTruthy();
  await page.keyboard.press("Tab");
  await expect(page.getByTestId("falsification-filter-verdict")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByTestId("falsification-filter-method")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByTestId("falsification-filter-query")).toBeFocused();
  await page.keyboard.type("onesided-lag-idle");
  await expect(page.locator(".research-card")).toHaveCount(1);
  await page.getByTestId("falsification-open-kalshi-quoting-onesided-lag-idle-v1").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("falsification-drawer")).toBeVisible();
  await expect(page.getByTestId("falsification-copy-verify")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("falsification-drawer")).toBeHidden();
});

test("keyboard-only research page can reach a source PR", async ({ page }) => {
  await page.goto("/research.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Pre-registered hypotheses/i })).toBeVisible();

  let found = false;
  for (let i = 0; i < 240; i += 1) {
    await page.keyboard.press("Tab");
    const href = await page.evaluate(() => document.activeElement?.getAttribute?.("href") ?? "");
    if (/github\.com\/brendanbowers1-bit\/[^/]+\/pull\/\d+/.test(href)) {
      found = true;
      break;
    }
  }
  expect(found).toBeTruthy();
});

test("reduced motion skips the cinematic loader", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Macro command/i })).toBeVisible({
    timeout: 5_000,
  });
  await expect(page.locator(".br3n-loader")).toHaveCount(0);
  const scrollBehavior = await page.locator("html").evaluate((el) => getComputedStyle(el).scrollBehavior);
  expect(scrollBehavior).toBe("auto");
});
