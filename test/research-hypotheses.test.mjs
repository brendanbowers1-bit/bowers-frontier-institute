import assert from "node:assert/strict";
import test from "node:test";
import hypotheses from "../data/research/hypotheses.json" with { type: "json" };
import pin from "../vendor/labs/PIN.json" with { type: "json" };

test("canonical hypotheses pin matches vendor PIN.json", () => {
  assert.deepEqual(hypotheses.pin, pin);
});

test("research JSON is paper-only with no live trading surface", () => {
  assert.equal(hypotheses.paperResearchOnly, true);
  assert.equal(hypotheses.noTradeExecution, true);
  assert.equal(hypotheses.noLiveOrders, true);
  assert.equal(hypotheses.noRealFunds, true);
  assert.equal(hypotheses.noExchangeApiKeys, true);
  assert.equal(hypotheses.noTradingSignals, true);
});

test("falsified holdout verdicts stay published with source PRs", () => {
  assert.equal(hypotheses.noLiveFetchAtRuntime, true);
  assert.equal(hypotheses.hypotheses.length >= 63, true);
  const byId = Object.fromEntries(hypotheses.hypotheses.map((item) => [item.id, item]));

  const hodge = byId["hodge-picard-bound"];
  assert.equal(hodge.status, "open");
  assert.equal(hodge.n, 9);
  assert.equal(hodge.metrics[0].value, "[10, 13]");
  assert.match(hodge.verdict, /Hodge conjecture remains open/i);

  const endHdg = byId["hodge-end-hdg"];
  assert.equal(endHdg.status, "open");
  assert.equal(endHdg.n, 103);
  assert.equal(endHdg.metrics[0].value, "Q");
  assert.equal(endHdg.metrics[1].value, "103");
  assert.match(endHdg.verdict, /End_Hdg\(T\)=Q/);

  const fivefold = byId["hodge-fivefold-123"];
  assert.equal(fivefold.status, "open");
  assert.equal(fivefold.n, 123);
  assert.equal(fivefold.metrics[1].value, "123");

  const fermat = byId["hodge-fermat-404"];
  assert.equal(fermat.n, 404);
  assert.equal(fermat.metrics[0].value, "Q(i)");

  const weil = byId["hodge-hc-604-weil"];
  assert.equal(weil.n, 1);
  assert.match(weil.verdict, /not a counterexample/i);

  const harRsV2 = byId["fx-har-rs-v2"];
  assert.equal(harRsV2.status, "falsified");
  assert.match(harRsV2.metrics[0].value, /2\/6/);
  assert.match(harRsV2.verdict, /FALSIFIED/);

  const nuFloor = byId["fx-regime-var-nu-12"];
  assert.equal(nuFloor.status, "open");
  assert.match(nuFloor.metrics[0].value, /5\/6/);

  const evtPot = byId["fx-eurchf-evt-pot"];
  assert.equal(evtPot.status, "falsified");
  assert.equal(evtPot.metrics[0].value, "55");

  const inventory = byId["kalshi-inventory-quoting"];
  assert.equal(inventory.status, "falsified");
  assert.equal(inventory.n, 556);
  assert.match(inventory.metrics[2].value, /−\$1\.39/);
  assert.equal(inventory.prUrl, "https://github.com/brendanbowers1-bit/bfi-kalshi-mm/pull/8");

  const regime = byId["fx-regime-conditional-var"];
  assert.equal(regime.status, "open");
  assert.match(regime.metrics[0].value, /4\/6/);
  assert.equal(regime.prUrl, "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/13");

  const snb = byId["fx-eurchf-snb-garch"];
  assert.equal(snb.status, "falsified");
  assert.match(snb.verdict, /FALSIFIED/);

  const harRs = byId["fx-har-rs"];
  assert.equal(harRs.status, "open");
  assert.match(harRs.verdict, /did not beat HAR-RV/i);

  const kalshiTape = byId["kalshi-maker-spread-n556"];
  assert.equal(kalshiTape.n, 556);
  assert.match(kalshiTape.metrics[2].value, /−\$2\.04/);
  assert.match(kalshiTape.verdict, /UNSCORED/);

  const heavyTail = byId["fx-heavy-tail-var"];
  assert.equal(heavyTail.status, "falsified");
  assert.equal(heavyTail.n, 40824);
  assert.match(heavyTail.metrics[0].value, /3\/6/);
  assert.match(heavyTail.verdict, /Not a trading edge/);

  const funding = byId["hl-funding-carry"];
  assert.equal(funding.status, "falsified");
  assert.equal(funding.n, 16);
  assert.match(funding.verdict, /FAIL-N/);
  assert.match(funding.metrics[1].value, /16 \/ 200/);

  const maker = byId["kalshi-maker-spread"];
  assert.equal(maker.status, "falsified");
  assert.equal(maker.n, 327);
  assert.match(maker.metrics[0].value, /−111 bps/);
  assert.equal(maker.prUrl, "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/16");

  const fxRv = byId["fx-realized-vol"];
  assert.equal(fxRv.status, "falsified");
  assert.equal(fxRv.n, 40824);
  assert.match(fxRv.verdict, /No robust winner/i);
  assert.equal(fxRv.prUrl, "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/10");

  const fade = byId["fade-the-favorite"];
  assert.equal(fade.status, "falsified");
  assert.equal(fade.n, 800);
  assert.match(fade.metrics[0].value, /−706 bps/);
  assert.equal(fade.prUrl, "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/10");

  const leadLag = byId["pm-spot-lead-lag"];
  assert.equal(leadLag.status, "falsified");
  assert.equal(leadLag.n, 1057);
  assert.match(leadLag.metrics[0].value, /−20\.01 bps/);
  assert.equal(leadLag.prUrl, "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/13");

  const fx = byId["fx-reversal-vs-random-walk"];
  assert.equal(fx.status, "falsified");
  assert.equal(fx.n, 40824);
  assert.equal(fx.metrics[0].value, "0.0056835375");
  assert.equal(fx.metrics[1].value, "0.0039386066");
  assert.equal(fx.prUrl, "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/9");
  assert.match(fx.verdict, /worse than random walk/i);

  const walk = byId["ecb-usd-major-walk-forward"];
  assert.equal(walk.status, "falsified");
  assert.equal(walk.prUrl, "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/6");
  assert.match(walk.metrics[1].value, /48\.8%/);

  const robustness = byId["fx-eurchf-garch-evt-robustness"];
  assert.equal(robustness.status, "open");
  assert.match(robustness.metrics[0].value, /8\/15/);
  assert.equal(robustness.prUrl, "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/16");

  const harPca = byId["fx-har-pca-factor"];
  assert.equal(harPca.status, "falsified");
  assert.match(harPca.metrics[0].value, /4\/6/);
  assert.match(harPca.verdict, /FALSIFIED/);

  const pit = byId["fx-pit-phase144"];
  assert.equal(pit.status, "open");
  assert.equal(pit.n, 2);
  assert.match(pit.metrics[0].value, /c5e67f4273625235/);
  assert.equal(pit.prUrl, "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/18");

  const onesided = byId["kalshi-quoting-onesided-lag-idle"];
  assert.equal(onesided.status, "falsified");
  assert.equal(onesided.n, 556);
  assert.match(onesided.metrics[2].value, /−\$1\.59/);
  assert.equal(onesided.prUrl, "https://github.com/brendanbowers1-bit/bfi-kalshi-mm/pull/10");

  const vrp = byId["fx-vrp-dispersion-proxy"];
  assert.equal(vrp.status, "open");
  assert.equal(vrp.n, 40824);
  assert.match(vrp.metrics[0].value, /6\/6/);
  assert.equal(vrp.metrics[1].value, "0.001687");
  assert.equal(vrp.unmergedStacked, true);

  const prospective = byId["fx-phase144-prospective-lock"];
  assert.equal(prospective.n, 30);
  assert.match(prospective.metrics[1].value, /0\.311436/);
  assert.match(prospective.metrics[2].detail, /0\.115281/);

  const otherFive = byId["fx-garch-evt-other-five"];
  assert.equal(otherFive.n, 34020);
  assert.equal(otherFive.metrics[1].value, "43");
  assert.match(otherFive.metrics[2].value, /0\.001067/);

  const shrink = byId["fx-har-shrink-factor"];
  assert.equal(shrink.status, "falsified");
  assert.equal(shrink.metrics[2].value, "0.430542");

  const ledger = byId["fx-rounds-1-10-holm-bh-ledger"];
  assert.equal(ledger.n, 48);
  assert.match(ledger.metrics[0].value, /9 \/ 12/);
  assert.match(ledger.metrics[1].value, /4 \/ 6/);

  const hodge605 = byId["hodge-iter-605-product-formula"];
  assert.equal(hodge605.n, 3);
  assert.equal(hodge605.metrics[0].value, "103");
  assert.equal(hodge605.metrics[1].value, "123");
  assert.equal(hodge605.metrics[2].value, "404");

  const hodge606 = byId["hodge-iter-606-nonsplit-weil"];
  assert.equal(hodge606.n, 16);
  assert.match(hodge606.verdict, /not a counterexample/i);

  const hodge607 = byId["hodge-iter-607-mt-decomposition"];
  assert.equal(hodge607.n, 70);
  assert.match(hodge607.metrics[0].value, /70 \/ 36/);

  const xiBound = byId["fx-garch-evt-xi-bound"];
  assert.equal(xiBound.status, "falsified");
  assert.equal(xiBound.n, 40824);
  assert.equal(xiBound.metrics[0].value, "4/6 pairs");
  assert.equal(xiBound.metrics[1].value, "0");
  assert.equal(xiBound.metrics[2].value, "92");
  assert.equal(xiBound.unmergedStacked, true);
  assert.equal(xiBound.predecessorId, "fx-garch-evt-other-five");

  const vrpPlacebo = byId["fx-vrp-robust-placebo"];
  assert.equal(vrpPlacebo.n, 40824);
  assert.match(vrpPlacebo.metrics[1].value, /0\.097152/);
  assert.equal(vrpPlacebo.unmergedStacked, true);
  assert.equal(vrpPlacebo.predecessorId, "fx-vrp-dispersion-proxy");

  const hodge608 = byId["hodge-iter-608-k3-mt-kummer"];
  assert.equal(hodge608.n, 202);
  assert.equal(hodge608.metrics[0].value, "202");
  assert.equal(hodge608.metrics[1].value, "2 & 6");
  assert.equal(hodge608.unmergedStacked, true);
  assert.equal(hodge608.predecessorId, "hodge-iter-607-mt-decomposition");

  const oos = byId["fx-vrp-oos-spa"];
  assert.equal(oos.status, "falsified");
  assert.equal(oos.n, 13608);
  assert.match(oos.metrics[2].value, /0\.19933/);
  assert.equal(oos.predecessorId, "fx-vrp-robust-placebo");

  const idio = byId["fx-vrp-idiosyncratic-resid"];
  assert.equal(idio.status, "falsified");
  assert.match(idio.metrics[0].value, /5\/6/);
  assert.match(idio.verdict, /0\.252094/);

  const rw = byId["fx-romano-wolf-ledger"];
  assert.equal(rw.n, 90);
  assert.equal(rw.metrics[0].value, "16/44");
  assert.equal(rw.metrics[1].value, "1/15");

  const academic = byId["fx-phase147-academic-suite"];
  assert.equal(academic.n, 55);
  assert.equal(academic.metrics[0].value, "55 / 6");
  assert.equal(academic.metrics[1].value, "0 / 0");
  assert.equal(academic.metrics[2].value, "1 / 1");

  const hodge609 = byId["hodge-iter-609-schoen-qsqrt3"];
  assert.equal(hodge609.n, 3);
  assert.equal(hodge609.metrics[0].value, "Q(sqrt(-3))");
  assert.match(hodge609.verdict, /unrestricted Hodge remain open/i);

  const hodge610 = byId["hodge-iter-610-remaining-weil"];
  assert.equal(hodge610.n, 3);
  assert.equal(hodge610.metrics[1].value, "5 / 3 / 2");
  assert.match(hodge610.verdict, /not a cycle/i);
  assert.equal(hodge610.predecessorId, "hodge-iter-609-schoen-qsqrt3");

  const rwBlock = byId["fx-rw-block-sensitivity"];
  assert.equal(rwBlock.n, 16);
  assert.equal(rwBlock.metrics[0].value, "16/16");
  assert.equal(rwBlock.unmergedStacked, true);

  const asymm = byId["fx-vrp-semivariance-asymm"];
  assert.equal(asymm.status, "falsified");
  assert.match(asymm.verdict, /FALSIFIED/);
  assert.equal(asymm.predecessorId, "fx-vrp-cw-cost-regime-factor");

  const joint = byId["fx-phase150-grand-joint"];
  assert.equal(joint.n, 41);
  assert.equal(joint.metrics[0].value, "6/41");
  assert.match(joint.verdict, /not a trading edge/i);

  const hodge611 = byId["hodge-iter-611-van-geemen"];
  assert.equal(hodge611.n, 8);
  assert.equal(hodge611.metrics[0].value, "(2, 4, 2)");
  assert.match(hodge611.verdict, /unrestricted Hodge remains open/i);
  assert.equal(hodge611.predecessorId, "hodge-iter-610-remaining-weil");

  const power = byId["arb-power-audit-n2854"];
  assert.equal(power.n, 2854);
  assert.equal(power.metrics[0].value, "2,854");
  assert.match(power.verdict, /underpowered/i);

  const paired = byId["kalshi-quoting-paired-flatten"];
  assert.equal(paired.status, "falsified");
  assert.equal(paired.n, 556);
  assert.match(paired.metrics[0].value, /−\$1\.52/);

  const ortho = byId["fx-eurchf-ortho-lowvol-diag"];
  assert.equal(ortho.status, "falsified");
  assert.equal(ortho.n, 2268);
  assert.match(ortho.verdict, /FALSIFIED/);

  const utility = byId["fx-phase151-utility-frontier"];
  assert.equal(utility.n, 309);
  assert.equal(utility.metrics[0].value, "0/20");
  assert.match(utility.verdict, /not a trading edge/i);

  const hodge612 = byId["hodge-iter-612-type13"];
  assert.equal(hodge612.n, 8);
  assert.equal(hodge612.metrics[0].value, "(1, 6, 1)");
  assert.match(hodge612.verdict, /unrestricted Hodge remains open/i);
  assert.equal(hodge612.predecessorId, "hodge-iter-611-van-geemen");

  const soglia = byId["soglia-fx-size-cal"];
  assert.equal(soglia.n, 2816);
  assert.equal(soglia.metrics[2].value, "2");
  assert.match(soglia.verdict, /genuine_null/i);

  const orthoRobust = byId["fx-eurchf-ortho-robust"];
  assert.equal(orthoRobust.status, "falsified");
  assert.equal(orthoRobust.n, 2268);
  assert.match(orthoRobust.metrics[0].value, /4\/6/);

  const rateGap = byId["fx-c11-rate-gap-closed"];
  assert.equal(rateGap.status, "falsified");
  assert.match(rateGap.verdict, /FALSIFIED/);

  const prereg = byId["fx-phase157-2027-prereg"];
  assert.equal(prereg.n, 3);
  assert.match(prereg.verdict, /PRE-REG/);
  assert.match(prereg.metrics[0].value, /PRE-REG/);

  const hodge613 = byId["hodge-iter-613-type13-cm"];
  assert.equal(hodge613.n, 3);
  assert.equal(hodge613.metrics[0].value, "64 / 4 / 2500");
  assert.match(hodge613.verdict, /unrestricted Hodge remains open/i);

  const sogliaRegime = byId["soglia-fx-regime-sign"];
  assert.equal(sogliaRegime.n, 2816);
  assert.equal(sogliaRegime.metrics[2].value, "24/24");

  const rv20 = byId["soglia-fx-xsection-rv20"];
  assert.match(rv20.metrics[0].value, /27\.24/);

  const fundingMonitor = byId["pm-btc-funding-spread-monitor"];
  assert.equal(fundingMonitor.n, 169);
  assert.match(fundingMonitor.metrics[0].value, /0 \/ 169/);

  const scanner = byId["kalshi-structural-scanner"];
  assert.equal(scanner.n, 136536);
  assert.equal(scanner.metrics[1].value, "0");

  const subset = byId["kalshi-subset-select-bucket-grid"];
  assert.equal(subset.n, 556);
  assert.match(subset.metrics[0].value, /0 \/ 24/);

  const flip = byId["fx-eurchf-flip-decomp"];
  assert.equal(flip.n, 2268);
  assert.match(flip.metrics[0].value, /2\/6/);

  const c11Reconcile = byId["fx-phase159-c11-reconcile"];
  assert.equal(c11Reconcile.status, "falsified");
  assert.match(c11Reconcile.verdict, /claim_upgraded=false/);

  const ewmaRegime = byId["fx-ewma-hedge-drag-regime"];
  assert.equal(ewmaRegime.status, "falsified");
  assert.match(ewmaRegime.metrics[1].value, /false/);

  const hmlStitch = byId["fx-hml-fx-stitch"];
  assert.match(hmlStitch.metrics[0].value, /5\.51/);
  assert.match(hmlStitch.verdict, /not a new factor/i);

  const hodge614 = byId["hodge-iter-614-remaining-mt"];
  assert.equal(hodge614.n, 3);
  assert.equal(hodge614.metrics[0].value, "SU(2,2)");
  assert.match(hodge614.verdict, /unrestricted Hodge remains open/i);

  const mcs = byId["soglia-fx-mcs-median12"];
  assert.match(mcs.metrics[0].value, /median-12/);

  const emHoldout = byId["soglia-fx-em-pre2015-holdout"];
  assert.match(emHoldout.metrics[0].value, /34\.70/);

  const ethSol = byId["pm-eth-sol-funding-spread-monitor"];
  assert.equal(ethSol.n, 169);
  assert.match(ethSol.verdict, /UNSCORED/);

  const complement = byId["pm-complement-n80-replay"];
  assert.equal(complement.n, 3);
  assert.match(complement.metrics[0].value, /3 \/ 2,854/);

  const immediateCross = byId["kalshi-quoting-immediate-cross-complete"];
  assert.equal(immediateCross.n, 2016);
  assert.equal(immediateCross.status, "falsified");

  const hmlPhase161 = byId["fx-hml-fx-phase161"];
  assert.equal(hmlPhase161.n, 337);
  assert.match(hmlPhase161.metrics[0].value, /4\.85/);

  const nestedSpan = byId["fx-hml-fx-nested-span"];
  assert.equal(nestedSpan.metrics[2].value, "true");

  const hashChainR17 = byId["fx-hash-chain-provenance-r17"];
  assert.equal(hashChainR17.n, 20);
  assert.match(hashChainR17.metrics[0].value, /20\/20/);

  const hodge615 = byId["hodge-iter-615-weierstrass"];
  assert.equal(hodge615.n, 2);
  assert.equal(hodge615.metrics[0].value, "II*+I0*+8I1");
  assert.match(hodge615.verdict, /unrestricted Hodge remains open/i);

  const asCaviar = byId["soglia-fx-as-caviar"];
  assert.equal(asCaviar.status, "falsified");
  assert.match(asCaviar.metrics[1].value, /17\/18/);

  const noArb = byId["kalshi-no-arb-frontier"];
  assert.equal(noArb.n, 3);
  assert.match(noArb.verdict, /NO_ARB/);

  const pppNest = byId["fx-ppp-nfci-span"];
  assert.match(pppNest.verdict, /ppp_nest_spanned_at_05=true/);

  const hashChainR18 = byId["fx-hash-chain-provenance-r18"];
  assert.equal(hashChainR18.n, 25);
  assert.match(hashChainR18.metrics[0].value, /25\/25/);

  const hodge616 = byId["hodge-iter-616-lmhs"];
  assert.equal(hodge616.n, 2);
  assert.match(hodge616.verdict, /not admissible/i);
  assert.match(hodge616.verdict, /unrestricted Hodge remains open/i);

  const hodge617 = byId["hodge-iter-617-lefschetz"];
  assert.equal(hodge617.n, 3);
  assert.match(hodge617.verdict, /unrestricted Hodge remains open/i);
  assert.match(hodge617.verdict, /Disc-64 MW=0 is not claimed/i);
  assert.match(hodge617.metrics[1].value, /not a lab cycle/i);

  const fillSim = byId["kalshi-maker-queue-adverse-fill-sim"];
  assert.equal(fillSim.status, "falsified");
  assert.equal(fillSim.n, 586);

  const closedWindow = byId["pm-complement-closed-window"];
  assert.match(closedWindow.verdict, /UNDERPOWERED_CLOSED_WINDOW/);

  const hashChainR19 = byId["fx-hash-chain-provenance-r19"];
  assert.equal(hashChainR19.n, 31);
  assert.match(hashChainR19.metrics[0].value, /31\/31/);
});
