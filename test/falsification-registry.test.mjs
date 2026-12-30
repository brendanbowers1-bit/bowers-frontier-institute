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
  assert.equal(registry.hypotheses.length >= 84, true);
  assert.equal(registry.statusCounts.FALSIFIED >= 31, true);
  assert.equal(registry.statusCounts["FAIL-N"] >= 8, true);
  assert.equal(registry.statusCounts.UNSCORED >= 6, true);
  assert.equal(registry.statusCounts.PASS >= 39, true);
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
  assert.equal(shock.displayStatus, "FALSIFIED");
  assert.equal(shock.n, 200);

  const harRsV2 = byId["fx-har-rs-semivariance-v2"];
  assert.equal(harRsV2.displayStatus, "FALSIFIED");

  const nuFloor = byId["fx-regime-var-nu-floor-12-v1"];
  assert.equal(nuFloor.displayStatus, "PASS");
  assert.match(nuFloor.verdict, /5\/6/);

  const evtPot = byId["fx-eurchf-evt-pot-var-99-v1"];
  assert.equal(evtPot.displayStatus, "FALSIFIED");
  assert.equal(evtPot.n, 6804);

  const inventory = byId["kalshi-inventory-as-quoting-v1"];
  assert.equal(inventory.displayStatus, "FALSIFIED");
  assert.equal(inventory.labVerdict, "FAIL");
  assert.equal(inventory.n, 556);
  assert.match(inventory.verdict, /−\$1\.39/);

  const timeDecay = byId["kalshi-near-res-time-decay-v1"];
  assert.equal(timeDecay.displayStatus, "FALSIFIED");
  assert.equal(timeDecay.n, 200);

  const oracleLate = byId["pm-btc15m-spot-oracle-late-v1"];
  assert.equal(oracleLate.displayStatus, "FAIL-N");
  assert.equal(oracleLate.n, 22);

  const garchEvt = byId["fx-eurchf-garch-evt-pot-var-99-v1"];
  assert.equal(garchEvt.displayStatus, "PASS");
  assert.equal(garchEvt.n, 6804);

  const weekendGap = byId["fx-har-weekend-gap-v1"];
  assert.equal(weekendGap.displayStatus, "FALSIFIED");

  const harCf = byId["fx-har-common-factor-v1"];
  assert.equal(harCf.displayStatus, "PASS");

  const toxicity = byId["kalshi-quoting-toxicity-filter-v1"];
  assert.equal(toxicity.displayStatus, "FALSIFIED");
  assert.equal(toxicity.labVerdict, "FAIL");
  assert.equal(toxicity.n, 556);

  const lowvol = byId["kalshi-quoting-lowvol-regime-v1"];
  assert.equal(lowvol.displayStatus, "FALSIFIED");
  assert.equal(lowvol.n, 556);

  const robustness = byId["fx-eurchf-garch-evt-robustness-v1"];
  assert.equal(robustness.displayStatus, "PASS");
  assert.equal(robustness.n, 15);

  const harPca = byId["fx-har-pca-factor-v1"];
  assert.equal(harPca.displayStatus, "FALSIFIED");
  assert.equal(harPca.n, 40824);

  const resolutionRule = byId["cross-venue-resolution-rule-divergence-v1"];
  assert.equal(resolutionRule.displayStatus, "FAIL-N");
  assert.equal(resolutionRule.n, 0);

  const onesided = byId["kalshi-quoting-onesided-lag-idle-v1"];
  assert.equal(onesided.displayStatus, "FALSIFIED");
  assert.equal(onesided.labVerdict, "FAIL");
  assert.equal(onesided.n, 556);

  const paired = byId["kalshi-quoting-paired-flatten-v1"];
  assert.equal(paired.displayStatus, "FALSIFIED");
  assert.equal(paired.labVerdict, "FAIL");
  assert.equal(paired.n, 556);
  assert.equal(paired.unmergedStacked, true);

  const asymm = byId["fx-vrp-semivariance-asymm-v1"];
  assert.equal(asymm.displayStatus, "FALSIFIED");
  assert.equal(asymm.n, 13608);

  const joint = byId["fx-phase150-joint-rw-synthesis-v1"];
  assert.equal(joint.displayStatus, "PASS");
  assert.equal(joint.n, 41);

  const complement = byId["pm-yes-no-complement-lastprint-v1"];
  assert.equal(complement.displayStatus, "UNSCORED");
  assert.equal(complement.nTarget, 2854);

  const vrp = byId["fx-vrp-dispersion-proxy-v1"];
  assert.equal(vrp.displayStatus, "PASS");
  assert.equal(vrp.n, 40824);
  assert.equal(vrp.unmergedStacked, true);

  const shrink = byId["fx-har-shrink-factor-v1"];
  assert.equal(shrink.displayStatus, "FALSIFIED");
  assert.match(shrink.verdict, /0\.430542/);

  const eurcad = byId["fx-garch-evt-eurcad-overconservative-v1"];
  assert.equal(eurcad.displayStatus, "FALSIFIED");
  assert.equal(eurcad.n, 6804);
  assert.match(eurcad.note, /0\.001067/);

  const ledger = byId["fx-rounds-1-10-holm-bh-ledger-v1"];
  assert.equal(ledger.displayStatus, "UNSCORED");
  assert.equal(ledger.n, 48);

  const xiBound = byId["fx-garch-evt-xi-bound-v1"];
  assert.equal(xiBound.displayStatus, "FALSIFIED");
  assert.equal(xiBound.n, 40824);
  assert.equal(xiBound.unmergedStacked, true);
  assert.equal(xiBound.predecessorId, "fx-garch-evt-eurcad-overconservative-v1");
  assert.match(xiBound.note, /92/);

  const vrpPlacebo = byId["fx-vrp-robust-placebo-v1"];
  assert.equal(vrpPlacebo.displayStatus, "PASS");
  assert.equal(vrpPlacebo.n, 40824);
  assert.equal(vrpPlacebo.unmergedStacked, true);
  assert.match(vrpPlacebo.note, /116\/1194/);
  assert.match(vrpPlacebo.note, /0\.097152/);

  const oos = byId["fx-vrp-oos-spa-v1"];
  assert.equal(oos.displayStatus, "FALSIFIED");
  assert.equal(oos.n, 13608);
  assert.match(oos.note, /0\.19933/);

  const idio = byId["fx-vrp-idiosyncratic-resid-v1"];
  assert.equal(idio.displayStatus, "FALSIFIED");
  assert.match(idio.note, /0\.175879/);
  assert.match(idio.note, /0\.252094/);

  const rw = byId["fx-romano-wolf-ledger-v1"];
  assert.equal(rw.displayStatus, "PASS");
  assert.equal(rw.n, 90);
  assert.match(rw.note, /16\/44/);
  assert.match(rw.note, /1\/15/);

  const overhedge = byId["fx-overhedge-replication-v1"];
  assert.equal(overhedge.displayStatus, "PASS");
  assert.equal(overhedge.n, 3633);
  assert.match(overhedge.note, /max_abs_diff=0/);

  const academic = byId["fx-phase147-academic-ledger-v1"];
  assert.equal(academic.displayStatus, "PASS");
  assert.equal(academic.n, 22);
  assert.match(academic.note, /Holm<0\.05 0\/6/);
  assert.match(academic.note, /Holm<0\.05 1\/16/);

  const settledLock = byId["cross-venue-kalshi-pm-settled-lock-v1"];
  assert.equal(settledLock.displayStatus, "FAIL-N");
  assert.equal(settledLock.n, 0);

  const kalshiTape = byId["kalshi-maker-spread-n556"];
  assert.equal(kalshiTape.displayStatus, "UNSCORED");
  assert.equal(kalshiTape.n, 556);
  assert.match(kalshiTape.verdict, /−\$2\.04/);

  const orthoRobust = byId["fx-eurchf-ortho-robust-v1"];
  assert.equal(orthoRobust.displayStatus, "FALSIFIED");
  assert.equal(orthoRobust.n, 2268);
  assert.equal(orthoRobust.sourceSha, "881be6a5283fcf1158675595759c4da7fdbebd83");

  const prereg = byId["fx-phase157-2027-prereg-v1"];
  assert.equal(prereg.displayStatus, "UNSCORED");
  assert.match(prereg.verdict, /PRE-REG/);
  assert.match(prereg.registrationHash, /307d0a53a51fa4f96a86d4186bba8b5a/);

  const sogliaRegime = byId["soglia-fx-regime-sign-v1"];
  assert.equal(sogliaRegime.displayStatus, "PASS");
  assert.match(sogliaRegime.note, /24\/24/);

  const rv20 = byId["soglia-fx-xsection-rv20-v1"];
  assert.equal(rv20.displayStatus, "PASS");
  assert.match(rv20.note, /27\.23|27\.24/);

  const fundingMonitor = byId["pm-btc-funding-spread-monitor-v1"];
  assert.equal(fundingMonitor.displayStatus, "UNSCORED");
  assert.equal(fundingMonitor.n, 169);

  const scanner = byId["kalshi-structural-scanner-v1"];
  assert.equal(scanner.displayStatus, "UNSCORED");
  assert.equal(scanner.n, 136536);

  const subset = byId["kalshi-subset-select-bucket-grid-v1"];
  assert.equal(subset.displayStatus, "UNSCORED");
  assert.match(subset.registrationHash, /27772640870628c8/);

  const tarLstar = byId["fx-harx-tar-lstar-v1"];
  assert.equal(tarLstar.displayStatus, "FALSIFIED");
  assert.equal(tarLstar.sourceSha, "e510a37e30ba8d2a62cb08eb5ce5a277dc9acb28");

  const hashChain = byId["fx-hash-chain-provenance-v1"];
  assert.equal(hashChain.displayStatus, "PASS");
  assert.equal(hashChain.hashChainStatus, "pass");

  const c11Reconcile = byId["fx-phase159-c11-reconcile-v1"];
  assert.equal(c11Reconcile.displayStatus, "FALSIFIED");
  assert.match(c11Reconcile.note, /claim_upgraded=false/);

  const ewmaRegime = byId["fx-ewma-hedge-drag-regime-v1"];
  assert.equal(ewmaRegime.displayStatus, "FALSIFIED");
  assert.equal(ewmaRegime.n, 3);

  const hmlStitch = byId["fx-hml-fx-stitch-v1"];
  assert.equal(hmlStitch.displayStatus, "PASS");
  assert.match(hmlStitch.note, /is_just_dollar_factor=false/);

  const mcs = byId["soglia-fx-mcs-median12-v1"];
  assert.equal(mcs.displayStatus, "PASS");
  assert.match(mcs.note, /median-12/);

  const volTarget = byId["soglia-fx-vol-targeted-basket-v1"];
  assert.equal(volTarget.displayStatus, "FALSIFIED");

  const emHoldout = byId["soglia-fx-em-pre2015-holdout-v1"];
  assert.equal(emHoldout.displayStatus, "PASS");
  assert.equal(emHoldout.sealedHoldout, true);

  const ethSol = byId["pm-eth-sol-funding-spread-monitor-v1"];
  assert.equal(ethSol.displayStatus, "UNSCORED");
  assert.equal(ethSol.n, 169);

  const n80Replay = byId["pm-complement-n80-replay-v1"];
  assert.equal(n80Replay.displayStatus, "UNSCORED");
  assert.equal(n80Replay.n, 3);
  assert.equal(n80Replay.nTarget, 2854);

  const immediateCross = byId["kalshi-quoting-immediate-cross-complete-v1"];
  assert.equal(immediateCross.displayStatus, "FALSIFIED");
  assert.equal(immediateCross.n, 2016);

  const hmlPhase161 = byId["fx-hml-fx-phase161-v1"];
  assert.equal(hmlPhase161.displayStatus, "PASS");
  assert.equal(hmlPhase161.sourceSha, "3557bfaf4c568b63b549d18600b636b39cc61f07");
  assert.match(hmlPhase161.note, /4\.848750/);

  const nestedSpan = byId["fx-hml-fx-nested-span-v1"];
  assert.equal(nestedSpan.displayStatus, "PASS");
  assert.match(nestedSpan.note, /full_nest_spanned_at_05=true/);

  const ewmaMechanism = byId["fx-ewma-mechanism-holm-sign-v1"];
  assert.equal(ewmaMechanism.displayStatus, "FALSIFIED");
  assert.match(ewmaMechanism.note, /mechanism_explains_sign_flip=false/);

  const gfcN7 = byId["fx-gfc-n7-not-tested-v1"];
  assert.equal(gfcN7.displayStatus, "UNSCORED");
  assert.equal(gfcN7.n, 7);

  const ratedisp = byId["fx-ratedisp-ablation-v1"];
  assert.equal(ratedisp.displayStatus, "PASS");
  assert.equal(ratedisp.sourceSha, "a86c967b5e1ebd222e8c7eb85b108a52f920111e");

  const harxG10 = byId["fx-harx-ratedisp-g10-v1"];
  assert.equal(harxG10.displayStatus, "PASS");
  assert.match(harxG10.note, /3\/6/);

  const hashChainR17 = byId["fx-hash-chain-provenance-r17-v1"];
  assert.equal(hashChainR17.displayStatus, "PASS");
  assert.equal(hashChainR17.hashChainStatus, "pass");
  assert.equal(hashChainR17.hashChainArtifacts, 20);

  const asCaviar = byId["soglia-fx-as-caviar-v1"];
  assert.equal(asCaviar.displayStatus, "FALSIFIED");
  assert.match(asCaviar.note, /17\/18/);

  const turnover = byId["soglia-fx-turnover-genuine-null-v1"];
  assert.equal(turnover.displayStatus, "FALSIFIED");
  assert.match(turnover.note, /72\/72/);

  const crisis = byId["soglia-fx-crisis-invariance-v1"];
  assert.equal(crisis.displayStatus, "PASS");

  const noArb = byId["kalshi-no-arb-frontier-v1"];
  assert.equal(noArb.displayStatus, "PASS");
  assert.equal(noArb.n, 3);

  const pppNest = byId["fx-ppp-nfci-span-v1"];
  assert.equal(pppNest.displayStatus, "PASS");
  assert.match(pppNest.note, /ppp_nest_spanned_at_05=true/);

  const ewmaNfci = byId["fx-ewma-nfci-mechanism-v1"];
  assert.equal(ewmaNfci.displayStatus, "FALSIFIED");
  assert.match(ewmaNfci.note, /mechanism_explains_sign_flip=false/);

  const lmw = byId["fx-lmw-downside-capm-v1"];
  assert.equal(lmw.displayStatus, "FALSIFIED");
  assert.match(lmw.note, /hml_priced_by_downside_risk=false/);

  const crps = byId["fx-harq-dist-horizon-v1"];
  assert.equal(crps.displayStatus, "FALSIFIED");
  assert.match(crps.note, /0\/6/);

  const utility = byId["fx-vol-managed-utility-v1"];
  assert.equal(utility.displayStatus, "FALSIFIED");

  const hashChainR18 = byId["fx-hash-chain-provenance-r18-v1"];
  assert.equal(hashChainR18.displayStatus, "PASS");
  assert.equal(hashChainR18.hashChainArtifacts, 25);

  const nearMiss = byId["kalshi-near-miss-event-time-v1"];
  assert.equal(nearMiss.displayStatus, "PASS");
  assert.equal(nearMiss.n, 63);
  assert.equal(nearMiss.nTarget, 63);

  const fillSim = byId["kalshi-maker-queue-adverse-fill-sim-v1"];
  assert.equal(fillSim.displayStatus, "FALSIFIED");
  assert.equal(fillSim.labVerdict, "FAIL");
  assert.equal(fillSim.n, 586);

  const closedWindow = byId["pm-complement-closed-window-v1"];
  assert.equal(closedWindow.displayStatus, "UNSCORED");
  assert.equal(closedWindow.powerVerdict, "UNDERPOWERED_CLOSED_WINDOW");
  assert.equal(closedWindow.n, 3);

  const carryBasis = byId["deribit-hl-carry-basis-after-cost-v1"];
  assert.equal(carryBasis.displayStatus, "UNSCORED");
  assert.equal(carryBasis.n, 63);
  assert.equal(carryBasis.nTarget, 80);

  const gjr = byId["soglia-fx-gjr-fhs-msgarch-v1"];
  assert.equal(gjr.displayStatus, "FALSIFIED");
  assert.match(gjr.note, /18\/18/);

  for (const item of registry.hypotheses) {
    assert.match(item.verdict, /not a trading edge/i);
    assert.equal(["FALSIFIED", "FAIL-N", "UNSCORED", "PASS"].includes(item.displayStatus), true);
  }
});

test("multiple-testing panel reports tests, PASS count, and expected false positives at alpha 0.05", () => {
  const panel = registry.multipleTesting;
  assert.equal(panel.alpha, 0.05);
  assert.match(panel.note, /not a trading edge/i);
  const byLab = Object.fromEntries(panel.labs.map((lab) => [lab.lab, lab]));
  const finance = byLab["bfi-finance-lab"];
  assert.equal(finance.testsRun >= 67, true);
  assert.equal(finance.passCount >= 46, true);
  assert.equal(finance.expectedFalsePositives, Number((finance.testsRun * 0.05).toFixed(2)));
  assert.equal(finance.holmPassCount, 0);
  assert.equal(finance.bhFdrPassCount, 0);
  const published = panel.publishedLedgers.find((item) => item.sourcePr === 23);
  assert.equal(published.m, 48);
  assert.equal(published.families[0].holm5, 9);
  assert.equal(published.families[0].bh5, 12);
  assert.equal(published.families[1].holm5, 4);
  assert.equal(published.families[1].bh5, 6);
  assert.equal(published.romanoWolfComputed, false);
  const rwLedger = panel.publishedLedgers.find((item) => item.sourcePr === 29);
  assert.equal(rwLedger.families[0].rw5, 16);
  assert.equal(rwLedger.families[0].rwScored, 44);
  assert.equal(rwLedger.families[1].rw5, 1);
  assert.equal(rwLedger.families[1].rwScored, 15);
  assert.equal(rwLedger.romanoWolfComputed, true);
  const academicLedger = panel.publishedLedgers.find((item) => item.sourcePr === 30);
  assert.equal(academicLedger.nPapers, 55);
  assert.equal(academicLedger.nChallenges, 6);
  assert.equal(academicLedger.families[0].holm5, 0);
  assert.equal(academicLedger.families[1].holm5, 1);
  const phase150 = panel.publishedLedgers.find((item) => item.sourcePr === 35);
  assert.equal(phase150.grandJoint.rw5[10], 6);
  assert.equal(phase150.grandJoint.m, 41);
  const arb = byLab["bfi-arbitrage"];
  assert.equal(arb.testsRun, 29);
  assert.equal(arb.passCount, 0);
  assert.equal(arb.expectedFalsePositives, 1.45);
  const kalshi = byLab["bfi-kalshi-mm"];
  assert.equal(kalshi.testsRun, 15);
  assert.equal(kalshi.passCount, 2);
  assert.equal(kalshi.expectedFalsePositives, 0.75);
  const soglia = byLab["bfi-finance-agents"];
  assert.equal(soglia.testsRun, 19);
  assert.equal(soglia.passCount, 12);
  const passSum = panel.labs.reduce((sum, lab) => sum + lab.passCount, 0);
  assert.equal(passSum, registry.statusCounts.PASS);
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
