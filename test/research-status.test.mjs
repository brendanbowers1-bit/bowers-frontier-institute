import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { assertStatusMatchesRegistries, buildResearchStatus } from "../scripts/lib/research-status.mjs";

test("research-status.json matches the pinned research and falsification registries", async () => {
  const hypotheses = JSON.parse(await readFile("data/research/hypotheses.json", "utf8"));
  const falsification = JSON.parse(await readFile("data/research/falsification.json", "utf8"));
  const status = JSON.parse(await readFile("data/research/research-status.json", "utf8"));
  const publicStatus = JSON.parse(await readFile("public/research-status.json", "utf8"));

  assert.equal(status.paperResearchOnly, true);
  assert.equal(status.notATradingEdge, true);
  assert.equal(status.noLiveOrders, true);
  assert.deepEqual(status, publicStatus);
  assert.deepEqual(status, buildResearchStatus(hypotheses, falsification));

  const mismatches = assertStatusMatchesRegistries(status, hypotheses, falsification);
  assert.deepEqual(mismatches, []);
  assert.equal(status.research, hypotheses.hypotheses.length);
  assert.equal(status.falsification, falsification.hypotheses.length);
  assert.equal(status.falsified, falsification.statusCounts.FALSIFIED);
  assert.equal(status.open, falsification.statusCounts.UNSCORED);
});

test("research-status.html bakes registry counts and fails if they drift", async () => {
  const status = JSON.parse(await readFile("data/research/research-status.json", "utf8"));
  const html = await readFile("public/research-status.html", "utf8");

  assert.match(html, /lang="en"/);
  assert.match(html, /href="#research-status"/);
  assert.match(html, /<h1>Research status<\/h1>/);
  assert.match(html, /Paper \/ research only/);
  assert.match(html, /Not a trading edge/);
  assert.doesNotMatch(html, /fonts\.googleapis\.com/);
  assert.match(html, /font-display: swap/);

  assert.equal(html.includes(`data-research="${status.research}"`), true);
  assert.equal(html.includes(`data-falsification="${status.falsification}"`), true);
  assert.equal(html.includes(`data-testid="status-research-count">${status.research}<`), true);
  assert.equal(html.includes(`data-testid="status-falsification-count">${status.falsification}<`), true);
  assert.equal(html.includes(`data-testid="status-falsified-count">${status.falsified}<`), true);
  assert.equal(html.includes(`data-testid="status-open-count">${status.open}<`), true);
  assert.equal(html.includes(`data-testid="status-failn-count">${status.failN}<`), true);
  assert.equal(html.includes(`data-testid="status-pass-count">${status.pass}<`), true);
});
