import assert from "node:assert/strict";
import test from "node:test";
import registry from "../data/research/falsification.json" with { type: "json" };
import health from "../public/health.json" with { type: "json" };

test("falsification JSON is paper-only and not a trading edge", () => {
  assert.equal(registry.paperResearchOnly, true);
  assert.equal(registry.noTradeExecution, true);
  assert.equal(registry.noLiveOrders, true);
  assert.equal(registry.noTradingSignals, true);
  assert.equal(registry.noLiveFetchAtRuntime, true);
  assert.equal(registry.notATradingEdge, true);
  assert.match(registry.disclaimer, /not a trading edge/i);
});

test("display statuses cover FALSIFIED, FAIL-N, UNSCORED, and PASS", () => {
  assert.equal(registry.hypotheses.length >= 24, true);
  assert.equal(registry.statusCounts.FALSIFIED >= 13, true);
  assert.equal(registry.statusCounts["FAIL-N"] >= 4, true);
  assert.equal(registry.statusCounts.UNSCORED >= 3, true);
  assert.equal(registry.statusCounts.PASS >= 4, true);
  assert.equal(
    registry.hypotheses.length,
    registry.statusCounts.FALSIFIED +
      registry.statusCounts["FAIL-N"] +
      registry.statusCounts.UNSCORED +
      registry.statusCounts.PASS,
  );

  const byId = Object.fromEntries(registry.hypotheses.map((item) => [item.id, item]));
  const maker = byId["kalshi-maker-spread-queue-as-v1"];
  assert.equal(maker.displayStatus, "FAIL-N");
  assert.equal(maker.labVerdict, "FALSIFIED");
  assert.equal(maker.n, 327);
  assert.equal(maker.nTarget, 400);
  assert.match(maker.verdict, /FAIL-N/);

  const fade = byId["kalshi-fade-favorite-calibration-v1"];
  assert.equal(fade.displayStatus, "FALSIFIED");
  assert.equal(fade.n, 800);

  const buyFavorite = byId["kalshi-buy-favorite-v1"];
  assert.equal(buyFavorite.displayStatus, "UNSCORED");
  assert.equal(buyFavorite.n, null);

  const pass = byId["fx-rv-horizon-5-22-v1"];
  assert.equal(pass.displayStatus, "PASS");
  assert.match(pass.verdict, /not a trading edge/i);
  assert.match(pass.verdict, /Evidence advancement denied/i);

  const funding = byId["hl-funding-carry-after-fee-v1"];
  assert.equal(funding.displayStatus, "FAIL-N");
  assert.equal(funding.n, 16);
  assert.equal(funding.nTarget, 200);
  assert.match(funding.verdict, /FAIL-N/);

  const heavyTail = byId["fx-heavy-tail-var-99-v1"];
  assert.equal(heavyTail.displayStatus, "FALSIFIED");
  assert.equal(heavyTail.n, 40824);

  const harX = byId["fx-har-x-usd-spillover-v1"];
  assert.equal(harX.displayStatus, "PASS");
  assert.match(harX.verdict, /not a trading edge/i);

  const regime = byId["fx-regime-conditional-var-99-v1"];
  assert.equal(regime.displayStatus, "PASS");
  assert.match(regime.verdict, /4\/6/);

  const snb = byId["fx-eurchf-snb-dummy-garch-var-99-v1"];
  assert.equal(snb.displayStatus, "FALSIFIED");

  const harRs = byId["fx-har-rs-semivariance-v1"];
  assert.equal(harRs.displayStatus, "PASS");
  assert.match(harRs.verdict, /HAR-RS/);

  const shock = byId["kalshi-shock-reversal-volume-v1"];
  assert.equal(shock.displayStatus, "FAIL-N");
  assert.equal(shock.n, 169);

  const kalshiTape = byId["kalshi-maker-spread-n556"];
  assert.equal(kalshiTape.displayStatus, "UNSCORED");
  assert.equal(kalshiTape.n, 556);
  assert.match(kalshiTape.verdict, /−\$2\.04/);

  for (const item of registry.hypotheses) {
    assert.match(item.verdict, /not a trading edge/i);
    assert.equal(["FALSIFIED", "FAIL-N", "UNSCORED", "PASS"].includes(item.displayStatus), true);
  }
});

test("static health document mirrors registry counts without a DSN", () => {
  assert.equal(health.status, "ok");
  assert.equal(health.researchOnly, true);
  assert.equal(health.noTradeExecution, true);
  assert.equal(health.errorTrackerDsnConfigured, false);
  assert.equal(health.registry.hypothesisCount, registry.hypotheses.length);
  assert.equal(health.monitoring.noSecretRequired, true);
  assert.equal(health.monitoring.fallback, "session-ring+runtime-log+synthetic-uptime");
  assert.deepEqual(health.registry.statusCounts, registry.statusCounts);
  assert.equal(health.registry.route, "/research/falsification.json");
  assert.equal(health.registry.page, "/falsification.html");
});
