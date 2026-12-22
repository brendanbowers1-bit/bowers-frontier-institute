import { expect, test } from "@playwright/test";

test("static health document is research-only", async ({ request }) => {
  const response = await request.get("/health.json");
  expect(response.ok()).toBeTruthy();
  const payload = await response.json();
  expect(payload.status).toBe("ok");
  expect(payload.researchOnly).toBe(true);
  expect(payload.noTradeExecution).toBe(true);
  expect(payload.errorTrackerDsnConfigured).toBe(false);
  const counts = payload.registry.statusCounts;
  expect(payload.registry.hypothesisCount).toBe(
    counts.FALSIFIED + counts["FAIL-N"] + counts.UNSCORED + counts.PASS,
  );
  expect(payload.registry.hypothesisCount).toBeGreaterThanOrEqual(43);
  expect(counts.FALSIFIED).toBeGreaterThanOrEqual(22);
  expect(counts["FAIL-N"]).toBeGreaterThanOrEqual(7);
  expect(counts.PASS).toBeGreaterThanOrEqual(7);
  expect(payload.monitoring.noSecretRequired).toBe(true);
  expect(payload.registry.route).toBe("/research/falsification.json");
});

test("public registry.json matches UI research and falsification counts", async ({ request }) => {
  const [registryRes, hypothesesRes, falsificationRes, schemaRes] = await Promise.all([
    request.get("/registry.json"),
    request.get("/research/hypotheses.json"),
    request.get("/research/falsification.json"),
    request.get("/registry.schema.json"),
  ]);
  expect(registryRes.ok()).toBeTruthy();
  expect(schemaRes.ok()).toBeTruthy();
  const registry = await registryRes.json();
  const hypotheses = await hypothesesRes.json();
  const falsification = await falsificationRes.json();
  const schema = await schemaRes.json();
  expect(registry.paperResearchOnly).toBe(true);
  expect(registry.notATradingEdge).toBe(true);
  expect(registry.counts.research).toBe(hypotheses.hypotheses.length);
  expect(registry.counts.falsification).toBe(falsification.hypotheses.length);
  expect(registry.research).toHaveLength(hypotheses.hypotheses.length);
  expect(registry.falsification).toHaveLength(falsification.hypotheses.length);
  expect(registry.counts.statusCounts).toEqual(falsification.statusCounts);
  expect(schema.$id).toContain("public-registry.schema.json");
  const [csvRes, atomRes] = await Promise.all([request.get("/registry.csv"), request.get("/feed.xml")]);
  expect(csvRes.ok()).toBeTruthy();
  expect(atomRes.ok()).toBeTruthy();
  const csv = await csvRes.text();
  const atom = await atomRes.text();
  expect(csv.split("\n")[0]).toContain("predecessorId");
  expect(csv).toContain("fx-garch-evt-xi-bound");
  expect(atom).toContain("http://www.w3.org/2005/Atom");
  expect(atom).toContain("Not a trading feed");
  for (const row of [...registry.research, ...registry.falsification]) {
    expect(row.prUrl).toMatch(/^https:\/\/github.com\/.+\/pull\/\d+$/);
    expect(row.commitSha).toMatch(/^[0-9a-f]{40}$/);
    expect(["PASS", "FALSIFIED", "FAIL-N", "UNSCORED"]).toContain(row.displayStatus);
    expect(Boolean(row.provenanceHash || row.artifactPath)).toBe(true);
  }
});

test("static trades board is research-only", async ({ page }) => {
  await page.goto("/trades.html", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveTitle(/Credit Collar Trades/i);
  await expect(page.locator("body")).toContainText(/research/i);
});
