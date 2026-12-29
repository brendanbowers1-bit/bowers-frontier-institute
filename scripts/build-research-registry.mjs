import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { attachLineage } from "../src/lib/lineage.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const vendorRoot = join(root, "vendor/labs");
const outPath = join(root, "data/research/hypotheses.json");
const check = process.argv.includes("--check");

const pin = JSON.parse(await readFile(join(vendorRoot, "PIN.json"), "utf8"));
const schema = JSON.parse(await readFile(join(root, "schemas/research-hypotheses.schema.json"), "utf8"));
assertPin(pin);

const makerSpec = await readJson("bfi-arbitrage/pm_maker/frozen_spec.json");
const makerSnap = await readJson("bfi-arbitrage/pm_maker/snapshot.summary.json");
const calibSpec = await readJson("bfi-arbitrage/pm_calib/frozen_spec.json");
const calibSnap = await readJson("bfi-arbitrage/pm_calib/snapshot.summary.json");
const leadSpec = await readJson("bfi-arbitrage/pm_leadlag/frozen_spec.json");
const leadSnap = await readJson("bfi-arbitrage/pm_leadlag/snapshot.summary.json");
const fxRv = await readJson("bfi-finance-lab/fx_realized_vol_wf.json");
const fxRev = await readJson("bfi-finance-lab/fx_reversal_calendar_wf.json");
const ecb = await readJson("bowers-frontier-institute/ecb_usd_major_walk_forward.json");
const financeRegistry = await readJson("bfi-finance-lab/research/falsification/registry.json");
const arbRegistry = await readJson("bfi-arbitrage/research/falsification/registry.v1.json");
const hodge = await readJson("hodge-research/picard-bound.json");
const hodgeEndHdg = await readJson("hodge-research/end-hdg.json");
const hodgeFivefold = await readJson("hodge-research/fivefold-123.json");
const hodgeFermat = await readJson("hodge-research/fermat-404.json");
const hodgeWeil = await readJson("hodge-research/hc-604-weil.json");
const kalshiN556 = await readJson("bfi-kalshi-mm/maker-spread-n556.json");
const kalshiInventory = await readJson("bfi-kalshi-mm/inventory-quoting-n556.json");
const kalshiToxicity = await readJson("bfi-kalshi-mm/quoting-toxicity-n556.json");
const kalshiLowvol = await readJson("bfi-kalshi-mm/quoting-lowvol-n556.json");
const kalshiOnesided = await readJson("bfi-kalshi-mm/quoting-onesided-lag-idle-n556.json");
const pitVersions = await readJson("bfi-finance-lab/pit_capture_versions.json");
const vrpDispersion = await readJson("bfi-finance-lab/round10-vrp-dispersion.json");
const prospective144 = await readJson("bfi-finance-lab/round10-phase144-prospective.json");
const otherFiveEvt = await readJson("bfi-finance-lab/round10-garch-evt-other-five.json");
const harShrink = await readJson("bfi-finance-lab/round10-har-shrink-factor.json");
const holmBhLedger = await readJson("bfi-finance-lab/round10-holm-bh-ledger.json");
const xiBoundDoc = await readJson("bfi-finance-lab/round11-garch-evt-xi-bound.json");
const vrpPlaceboDoc = await readJson("bfi-finance-lab/round11-vrp-robust-placebo.json");
const vrpOosDoc = await readJson("bfi-finance-lab/round12-vrp-oos-spa.json");
const vrpIdioDoc = await readJson("bfi-finance-lab/round12-vrp-idio-resid.json");
const romanoWolfDoc = await readJson("bfi-finance-lab/round12-romano-wolf-ledger.json");
const academicDoc = await readJson("bfi-finance-lab/round12-phase147-academic.json");
const rwSensitivityDoc = await readJson("bfi-finance-lab/round13-rw-sensitivity.json");
const phase148Doc = await readJson("bfi-finance-lab/round13-academic-rw-stress.json");
const phase149Doc = await readJson("bfi-finance-lab/round14-ewma-decomp.json");
const phase150Doc = await readJson("bfi-finance-lab/round15-joint-rw.json");
const phase151Doc = await readJson("bfi-finance-lab/round16-phase151.json");
const eurchfHarDoc = await readJson("bfi-finance-lab/round14-eurchf-har-rw.json");
const arbHolmDsr = await readJson("bfi-arbitrage/round9-holm-bh-dsr-ledger.json");
const arbPowerAudit = await readJson("bfi-arbitrage/round9-power-audit.json");
const arbRound10Holm = await readJson("bfi-arbitrage/round10-holm-bh-dsr-ledger.json");
const arbLateOracle = await readJson("bfi-arbitrage/round10-late-oracle-family.json");
const arbCompHarness = await readJson("bfi-arbitrage/round10-comp-harness.json");
const kalshiPairedFlatten = await readJson("bfi-kalshi-mm/quoting-paired-flatten-n556.json");
const kalshiRegime = await readJson("bfi-kalshi-mm/regime-archetype-n556.json");
const kalshiTimestamp = await readJson("bfi-kalshi-mm/quoting-intra-window-timestamp-n556.json");
const sogliaAudit = await readJson("bfi-finance-agents/round6-soglia-fx-audit.json");
const sogliaSize = await readJson("bfi-finance-agents/round7-soglia-fx-size.json");
const hodge605 = await readJson("hodge-research/iter-605-regression.json");
const hodge606 = await readJson("hodge-research/iter-606-nonsplit.json");
const hodge607 = await readJson("hodge-research/iter-607-mt-decomposition.json");
const hodge608 = await readJson("hodge-research/iter-608-k3-mt-kummer.json");
const hodge609 = await readJson("hodge-research/iter-609-schoen-qsqrt3.json");
const hodge610 = await readJson("hodge-research/iter-610-remaining-weil.json");
const hodge611 = await readJson("hodge-research/iter-611-van-geemen.json");
const hodge612 = await readJson("hodge-research/iter-612-type13.json");
const vrpRow = vrpDispersion.hypotheses.find((item) => item.id === "fx-vrp-dispersion-proxy-v1");
const prospectiveHarCf = prospective144.hypotheses.find((item) => item.id === "fx-phase144-prospective-har-cf-v1");
const prospectiveEvt = prospective144.hypotheses.find((item) => item.id === "fx-phase144-prospective-garch-evt-v1");
const prospectiveVrp = prospective144.hypotheses.find((item) => item.id === "fx-phase144-prospective-vrp-v1");
const otherFiveRow = otherFiveEvt.hypotheses.find((item) => item.id === "fx-garch-evt-other-five-v1");
const eurcadRow = otherFiveEvt.hypotheses.find((item) => item.id === "fx-garch-evt-eurcad-overconservative-v1");
const harShrinkRow = harShrink.hypotheses.find((item) => item.id === "fx-har-shrink-factor-v1");
const holmBhRow = holmBhLedger.hypotheses.find((item) => item.id === "fx-rounds-1-10-holm-bh-ledger-v1");
const xiBoundRow = xiBoundDoc.hypotheses.find((item) => item.id === "fx-garch-evt-xi-bound-v1");
const vrpPlaceboRow = vrpPlaceboDoc.hypotheses.find((item) => item.id === "fx-vrp-robust-placebo-v1");
const vrpOosRow = vrpOosDoc.hypotheses.find((item) => item.id === "fx-vrp-oos-spa-v1");
const vrpIdioRow = vrpIdioDoc.hypotheses.find((item) => item.id === "fx-vrp-idiosyncratic-resid-v1");
const romanoWolfRow = romanoWolfDoc.hypotheses.find((item) => item.id === "fx-romano-wolf-ledger-v1");
const academicLedgerRow = academicDoc.hypotheses.find((item) => item.id === "fx-phase147-academic-ledger-v1");
const overhedgeRow = academicDoc.hypotheses.find((item) => item.id === "fx-overhedge-replication-v1");
const rwBlockRow = rwSensitivityDoc.hypotheses.find((item) => item.id === "fx-rw-block-sensitivity-v1");
const cwCostRow = rwSensitivityDoc.hypotheses.find((item) => item.id === "fx-vrp-cw-cost-regime-factor-v1");
const asymmRow = rwSensitivityDoc.hypotheses.find((item) => item.id === "fx-vrp-semivariance-asymm-v1");
const phase148Row = phase148Doc.hypotheses.find((item) => item.id === "fx-phase148-romano-wolf-ledger-v1");
const phase149Row = phase149Doc.hypotheses.find((item) => item.id === "fx-phase149-academic-ledger-v1");
const jointRow = phase150Doc.hypotheses.find((item) => item.id === "fx-phase150-joint-rw-synthesis-v1");
const eurchfOrthoRow = eurchfHarDoc.hypotheses.find((item) => item.id === "fx-eurchf-ortho-lowvol-diag-v1");
const harSlopeRow = eurchfHarDoc.hypotheses.find((item) => item.id === "fx-har-term-slope-dispersion-v1");
const rwSurvivorRow = eurchfHarDoc.hypotheses.find((item) => item.id === "fx-rw-survivor-regime-stability-v1");
const utilityRow = phase151Doc.hypotheses.find((item) => item.id === "fx-utility-frontier-v1");
const c10PowerRow = phase151Doc.hypotheses.find((item) => item.id === "fx-c10-joint-power-mde-v1");
const phase151Row = phase151Doc.hypotheses.find((item) => item.id === "fx-phase151-academic-ledger-v1");
const sogliaAuditRow = sogliaAudit.hypotheses.find((item) => item.id === "soglia-fx-real-audit-v1");
const sogliaSizeRow = sogliaSize.hypotheses.find((item) => item.id === "soglia-fx-size-cal-v1");
const heavyTail = financeRegistry.hypotheses.find((item) => item.id === "fx-heavy-tail-var-99-v1");
const harX = financeRegistry.hypotheses.find((item) => item.id === "fx-har-x-usd-spillover-v1");
const regimeVar = financeRegistry.hypotheses.find((item) => item.id === "fx-regime-conditional-var-99-v1");
const snbGarch = financeRegistry.hypotheses.find((item) => item.id === "fx-eurchf-snb-dummy-garch-var-99-v1");
const harRs = financeRegistry.hypotheses.find((item) => item.id === "fx-har-rs-semivariance-v1");
const harRsV2 = financeRegistry.hypotheses.find((item) => item.id === "fx-har-rs-semivariance-v2");
const nuFloor = financeRegistry.hypotheses.find((item) => item.id === "fx-regime-var-nu-floor-12-v1");
const evtPot = financeRegistry.hypotheses.find((item) => item.id === "fx-eurchf-evt-pot-var-99-v1");
const garchEvt = financeRegistry.hypotheses.find((item) => item.id === "fx-eurchf-garch-evt-pot-var-99-v1");
const weekendGap = financeRegistry.hypotheses.find((item) => item.id === "fx-har-weekend-gap-v1");
const harCf = financeRegistry.hypotheses.find((item) => item.id === "fx-har-common-factor-v1");
const garchEvtRobust = financeRegistry.hypotheses.find((item) => item.id === "fx-eurchf-garch-evt-robustness-v1");
const harPca = financeRegistry.hypotheses.find((item) => item.id === "fx-har-pca-factor-v1");
const resolutionRule = arbRegistry.hypotheses.find((item) => item.id === "cross-venue-resolution-rule-divergence-v1");
const fundingCarry = arbRegistry.hypotheses.find((item) => item.id === "hl-funding-carry-after-fee-v1");
const shockReversal = arbRegistry.hypotheses.find((item) => item.id === "kalshi-shock-reversal-volume-v1");
const momentumCategory = arbRegistry.hypotheses.find((item) => item.id === "kalshi-momentum-category-v1");
const overreaction = arbRegistry.hypotheses.find((item) => item.id === "pm-btc15m-overreaction-volregime-v1");
const timeDecay = arbRegistry.hypotheses.find((item) => item.id === "kalshi-near-res-time-decay-v1");
const oracleLate = arbRegistry.hypotheses.find((item) => item.id === "pm-btc15m-spot-oracle-late-v1");
const settledLock = arbRegistry.hypotheses.find((item) => item.id === "cross-venue-kalshi-pm-settled-lock-v1");
const termStructure = arbRegistry.hypotheses.find((item) => item.id === "kalshi-term-structure-inversion-v1");
const nestedConsistency = arbRegistry.hypotheses.find((item) => item.id === "cross-market-nested-consistency-v1");
if (!heavyTail || heavyTail.result?.verdict !== "FALSIFIED") {
  throw new Error("Finance Round 5 heavy-tail VaR must be pinned as FALSIFIED.");
}
if (!harX || harX.result?.verdict !== "PASS") {
  throw new Error("Finance Round 5 HAR-X must be pinned as a statistical PASS.");
}
if (!regimeVar || regimeVar.result?.verdict !== "PASS" || regimeVar.result.student_t_ewma_99_high_vol_adequate_pairs !== 4) {
  throw new Error("Finance Round 6 regime VaR must be pinned PASS on 4/6 pairs.");
}
if (!snbGarch || snbGarch.result?.verdict !== "FALSIFIED") {
  throw new Error("Finance Round 6 EURCHF SNB GARCH must be pinned FALSIFIED.");
}
if (!harRs || harRs.result?.verdict !== "PASS" || harRs.result.har_rs_qlike <= harRs.result.har_rv_qlike) {
  throw new Error("Finance Round 6 HAR-RS must PASS MCS-inclusion without beating HAR-RV QLIKE.");
}
if (!fundingCarry || fundingCarry.n !== 16 || fundingCarry.n_target !== 200) {
  throw new Error("Crypto-lab funding-carry must be pinned FAIL-N at n=16 / n_target=200.");
}
if (!harRsV2 || harRsV2.result?.verdict !== "FALSIFIED" || harRsV2.result.har_rs_in_mcs !== false) {
  throw new Error("Finance #14 HAR-RS v2 must be pinned FALSIFIED (MCS 2/6).");
}
if (!nuFloor || nuFloor.result?.verdict !== "PASS" || nuFloor.result.student_t_ewma_99_high_vol_adequate_pairs !== 5) {
  throw new Error("Finance #14 ν≥12 VaR must be pinned PASS on 5/6 pairs.");
}
if (!evtPot || evtPot.result?.verdict !== "FALSIFIED" || evtPot.result.exceptions !== 55) {
  throw new Error("Finance #14 EURCHF EVT-POT must be pinned FALSIFIED at 55 exceptions.");
}
if (!shockReversal || shockReversal.n !== 200 || shockReversal.verdict !== "FALSIFIED") {
  throw new Error("Arb #29 shock-reversal must be pinned FALSIFIED at n=200.");
}
if (!momentumCategory || momentumCategory.n !== 6 || momentumCategory.verdict !== "FAIL-N") {
  throw new Error("Arb #26 momentum-category must be pinned FAIL-N at n=6.");
}
if (!overreaction || overreaction.n !== 473 || overreaction.verdict !== "FALSIFIED") {
  throw new Error("Arb #26 BTC 15m overreaction must be pinned FALSIFIED at n=473.");
}
if (!Array.isArray(hodge.bound) || hodge.bound[0] !== 10 || hodge.bound[1] !== 13 || hodge.pr !== 35) {
  throw new Error("Hodge Picard bound must be pinned as [10, 13] from PR #35.");
}
if (
  !hodgeEndHdg ||
  hodgeEndHdg.endHdg !== "Q" ||
  hodgeEndHdg.algebraicClasses !== 103 ||
  hodgeEndHdg.pr !== 41
) {
  throw new Error("Hodge #41 End_Hdg(T)=Q with 103 algebraic classes must be pinned.");
}
if (kalshiN556.n !== 556 || kalshiN556.verdict !== "UNSCORED") {
  throw new Error("Kalshi #7 confirmatory tape must be pinned UNSCORED at n=556.");
}
if (kalshiInventory.n !== 556 || kalshiInventory.verdict !== "FAIL") {
  throw new Error("Kalshi #8 inventory quoting must be pinned FAIL at n=556.");
}
if (!timeDecay || timeDecay.n !== 200 || timeDecay.verdict !== "FALSIFIED") {
  throw new Error("Arb #36 near-resolution time decay must be pinned FALSIFIED at n=200.");
}
if (!oracleLate || oracleLate.n !== 22 || oracleLate.verdict !== "FAIL-N") {
  throw new Error("Arb #37 BTC 15m spot-oracle-late must be pinned FAIL-N at n=22.");
}
if (!settledLock || settledLock.n !== 0 || settledLock.verdict !== "FAIL-N") {
  throw new Error("Arb #31 cross-venue settled lock must be pinned FAIL-N at n=0.");
}
if (!termStructure || termStructure.n !== 0 || termStructure.verdict !== "FAIL-N") {
  throw new Error("Arb #32 term-structure inversion must be pinned FAIL-N at n=0.");
}
if (!nestedConsistency || nestedConsistency.n !== 0 || nestedConsistency.verdict !== "FAIL-N") {
  throw new Error("Arb #32 nested consistency must be pinned FAIL-N at n=0.");
}
if (!garchEvt || garchEvt.result?.verdict !== "PASS" || garchEvt.result.exceptions !== 66) {
  throw new Error("Finance #15 GARCH-EVT must be pinned PASS at 66 exceptions.");
}
if (!weekendGap || weekendGap.result?.verdict !== "FALSIFIED" || weekendGap.result.har_gap_in_mcs !== false) {
  throw new Error("Finance #15 weekend-gap HAR must be pinned FALSIFIED (MCS 2/6).");
}
if (!harCf || harCf.result?.verdict !== "PASS" || harCf.result.har_cf_in_mcs !== true) {
  throw new Error("Finance #15 common-factor HAR must be pinned PASS (MCS 4/6).");
}
if (
  !hodgeFivefold ||
  hodgeFivefold.corrected !== 123 ||
  hodgeFivefold.archivedClaim !== 126 ||
  hodgeFivefold.pr !== 42
) {
  throw new Error("Hodge #42 fivefold correction 126→123 must be pinned.");
}
if (!hodgeFermat || hodgeFermat.hodgeClasses !== 404 || hodgeFermat.endHdg !== "Q(i)" || hodgeFermat.pr !== 42) {
  throw new Error("Hodge #42 Fermat×Fermat 404 Hodge classes must be pinned.");
}
if (!hodgeWeil || hodgeWeil.counterexampleToHC !== false || hodgeWeil.cycleConstructed !== false) {
  throw new Error("Hodge #42 HC-604-Weil must stay a registered open test, not a counterexample.");
}
if (kalshiToxicity.n !== 556 || kalshiToxicity.verdict !== "FAIL") {
  throw new Error("Kalshi #9 toxicity-filter quoting must be pinned FAIL at n=556.");
}
if (kalshiLowvol.n !== 556 || kalshiLowvol.verdict !== "FAIL") {
  throw new Error("Kalshi #9 low-vol-regime quoting must be pinned FAIL at n=556.");
}
if (
  !garchEvtRobust ||
  garchEvtRobust.result?.verdict !== "PASS" ||
  garchEvtRobust.result.n_configs_adequate !== 8 ||
  garchEvtRobust.result.n_configs !== 15
) {
  throw new Error("Finance #16 GARCH-EVT robustness must be pinned PASS at 8/15 configs.");
}
if (
  !harPca ||
  harPca.result?.verdict !== "FALSIFIED" ||
  harPca.result.har_pca_in_mcs !== true ||
  harPca.result.dm_hac_beats_har_rv !== false
) {
  throw new Error("Finance #17 HAR-PCA must be pinned FALSIFIED (MCS 4/6, DM-HAC does not beat HAR-RV).");
}
if (
  pitVersions.locked_capture_id !== "phase133" ||
  pitVersions.locked_capture_sha256 !==
    "c5e67f427362523541b041d0d2971791e6a65f16fdbf212ced649f006e41d67b" ||
  pitVersions.pr !== 18
) {
  throw new Error("Finance #18 must pin frozen phase133 SHA-256 and versioned phase144 PIT.");
}
if (!resolutionRule || resolutionRule.n !== 0 || resolutionRule.verdict !== "FAIL-N") {
  throw new Error("Arb #38 resolution-rule divergence must be pinned FAIL-N at n=0.");
}
if (kalshiOnesided.n !== 556 || kalshiOnesided.verdict !== "FAIL") {
  throw new Error("Kalshi #10 onesided-lag-idle quoting must be pinned FAIL at n=556.");
}
if (!vrpRow || vrpRow.result?.verdict !== "PASS" || vrpRow.result.pairs_pass !== 6 || vrpRow.result.n !== 40824) {
  throw new Error("Finance #19 VRP dispersion must be pinned PASS 6/6 at pooled n=40824.");
}
if (vrpRow.result.eurusd_one_sided_p !== 0.001687) {
  throw new Error("Finance #19 EURUSD one-sided HAC p must be 0.001687.");
}
if (
  !prospectiveHarCf ||
  prospectiveHarCf.result?.verdict !== "PASS" ||
  prospectiveHarCf.result.pairs_mcs !== 5 ||
  prospective144.phase144_sha256 !== "d5153a654a4c0c9409594a87a338f48f8508e35903e3cc50497cb0c672c48a53"
) {
  throw new Error("Finance #20 prospective HAR-CF must be pinned PASS MCS 5/6 on phase144 sha256 d5153a65….");
}
if (
  !prospectiveEvt ||
  prospectiveEvt.result?.kupiec_p !== 0.311436 ||
  prospectiveEvt.result.cc_p !== 0.578099 ||
  prospectiveEvt.result.z2_p !== 0.258452
) {
  throw new Error("Finance #20 prospective GARCH-EVT must pin Kupiec 0.311436 / CC 0.578099 / Z2 0.258452.");
}
if (!prospectiveVrp || prospectiveVrp.result?.pairs_pass !== 5 || prospectiveVrp.result.eurgbp_one_sided_p !== 0.115281) {
  throw new Error("Finance #20 prospective VRP must be pinned 5/6 with EURGBP p=0.115281.");
}
if (!otherFiveRow || otherFiveRow.result?.pairs_pass !== 4 || otherFiveRow.result.n !== 34020) {
  throw new Error("Finance #21 other-five GARCH-EVT must be pinned PASS 4/5 at pooled n=34020.");
}
if (
  !eurcadRow ||
  eurcadRow.result?.verdict !== "FALSIFIED" ||
  eurcadRow.result.exceptions !== 43 ||
  eurcadRow.result.kupiec_p !== 0.001067 ||
  eurcadRow.result.cc_p !== 0.003598
) {
  throw new Error("Finance #21 EURCAD must be pinned FALSIFIED at 43 exceptions, Kupiec 0.001067, CC 0.003598.");
}
if (
  !harShrinkRow ||
  harShrinkRow.result?.verdict !== "FALSIFIED" ||
  harShrinkRow.result.dm_two_sided_p !== 0.430542
) {
  throw new Error("Finance #22 HAR-shrink must be pinned FALSIFIED with DM two-sided p=0.430542.");
}
if (
  !holmBhRow ||
  holmBhLedger.publishedLedger?.families?.[0]?.holm5 !== 9 ||
  holmBhLedger.publishedLedger?.families?.[0]?.bh5 !== 12 ||
  holmBhLedger.publishedLedger?.families?.[1]?.holm5 !== 4 ||
  holmBhLedger.publishedLedger?.families?.[1]?.bh5 !== 6 ||
  holmBhLedger.publishedLedger?.m !== 48
) {
  throw new Error("Finance #23 Holm/BH ledger must pin Discovery 9/12 and Calibration 4/6 at m=48.");
}
if (!hodge605 || hodge605.S3xS3 !== 103 || hodge605.S3xS3xP1 !== 123 || hodge605.FxF !== 404 || hodge605.pr !== 57) {
  throw new Error("Hodge #57 iteration 605 must pin product formula 103/123/404.");
}
if (
  !hodge606 ||
  hodge606.rejected_signatures !== 16 ||
  hodge606.nonsplit_count !== 3 ||
  hodge606.counterexampleToHC !== false ||
  hodge606.pr !== 58
) {
  throw new Error("Hodge #58 HC-606-nonsplit must pin 16 rejected signatures and stay not a counterexample.");
}
if (!hodge607 || hodge607.b4 !== 70 || hodge607.h22 !== 36 || hodge607.unrestricted_HC !== "open" || hodge607.pr !== 61) {
  throw new Error("Hodge #61 iteration 607 must pin b4=70 / h22=36 with unrestricted Hodge open.");
}
if (
  !xiBoundRow ||
  xiBoundRow.result?.verdict !== "FALSIFIED" ||
  xiBoundRow.result.pairs_pass !== 4 ||
  xiBoundRow.result.pairs_total !== 6 ||
  xiBoundRow.result.cad_xi_raw !== 0 ||
  xiBoundRow.result.eurchf_exceptions !== 92 ||
  xiBoundRow.result.eurchf_kupiec_p !== 0.005594 ||
  xiBoundRow.result.n !== 40824
) {
  throw new Error("Finance #24 ξ-bound must pin FALSIFIED 4/6, CAD ξ=0, EURCHF 92 exceptions, Kupiec 0.005594.");
}
if (
  !vrpPlaceboRow ||
  vrpPlaceboRow.result?.verdict !== "PASS" ||
  vrpPlaceboRow.result.pairs_pass !== 6 ||
  vrpPlaceboRow.result.placebo_rejections !== 116 ||
  vrpPlaceboRow.result.placebo_draws !== 1194 ||
  vrpPlaceboRow.result.placebo_rejection_rate_10pct !== 0.097152 ||
  vrpPlaceboRow.result.n !== 40824
) {
  throw new Error("Finance #25 VRP placebo must pin PASS 6/6, n=40824, placebo 116/1194 = 0.097152.");
}
if (
  !hodge608 ||
  hodge608.s3xf !== 202 ||
  hodge608.k3hilb2_disc !== 2 ||
  hodge608.kummer2_disc !== 6 ||
  hodge608.S3xS3 !== 103 ||
  hodge608.S3xS3xP1 !== 123 ||
  hodge608.FxF !== 404 ||
  hodge608.pr !== 64
) {
  throw new Error("Hodge #64 iteration 608 must pin S₃×F=202, BBF discs 2 & 6, and 103/123/404.");
}
if (
  !vrpOosRow ||
  vrpOosRow.result?.verdict !== "FALSIFIED" ||
  vrpOosRow.result.n !== 13608 ||
  vrpOosRow.result.pairs_expanding_cw_10pct !== 6 ||
  vrpOosRow.result.cross_asset_rejection_rate_10pct !== 0.19933 ||
  vrpOosRow.result.time_shift_rejection_rate_10pct !== 0.100503 ||
  vrpOosRow.result.spa_p_value !== 0.0
) {
  throw new Error("Finance #27 VRP OOS SPA must pin FALSIFIED n=13608, expanding 6/6, SPA p=0.0, time-shift 0.100503, cross-asset 0.19933.");
}
if (
  !vrpIdioRow ||
  vrpIdioRow.result?.verdict !== "FALSIFIED" ||
  vrpIdioRow.result.n !== 13608 ||
  vrpIdioRow.result.mean_pairs_expanding_cw_10pct !== 5 ||
  vrpIdioRow.result.mean_cross_asset_rejection_rate_10pct !== 0.175879 ||
  vrpIdioRow.result.pc1_pairs_expanding_cw_10pct !== 6 ||
  vrpIdioRow.result.pc1_cross_asset_rejection_rate_10pct !== 0.252094 ||
  vrpIdioRow.result.holm_rejections_0p05 !== 23
) {
  throw new Error("Finance #28 idiosyncratic VRP must pin FALSIFIED mean 5/6, mean cross-asset 0.175879, PC1 6/6, PC1 cross-asset 0.252094, Holm 23.");
}
if (
  !romanoWolfRow ||
  romanoWolfDoc.publishedLedger?.families?.[0]?.rw5 !== 16 ||
  romanoWolfDoc.publishedLedger?.families?.[0]?.rwScored !== 44 ||
  romanoWolfDoc.publishedLedger?.families?.[1]?.rw5 !== 1 ||
  romanoWolfDoc.publishedLedger?.families?.[1]?.rwScored !== 15 ||
  romanoWolfDoc.publishedLedger?.romanoWolfComputed !== true
) {
  throw new Error("Finance #29 Romano-Wolf ledger must pin Discovery RW 16/44 and Calibration Kupiec RW 1/15.");
}
if (
  !academicLedgerRow ||
  academicLedgerRow.result?.n !== 22 ||
  academicLedgerRow.result.family_A_holm5 !== 0 ||
  academicLedgerRow.result.family_B_holm5 !== 1 ||
  academicDoc.publishedLedger?.nPapers !== 55 ||
  academicDoc.publishedLedger?.nChallenges !== 6 ||
  overhedgeRow?.result?.n !== 3633 ||
  overhedgeRow?.result?.max_abs_diff !== 0.0 ||
  academicDoc.hypotheses.length !== 8
) {
  throw new Error("Finance #30 academic suite must pin 55 papers, 6 challenges, overhedge n=3633 exact, Family A Holm 0/6, Family B Holm 1/16.");
}
if (
  !hodge609 ||
  hodge609.field !== "Q(sqrt(-3))" ||
  hodge609.hom_cups_succeed_on_Q_i !== true ||
  hodge609.hom_cups_fail_on_schoen_field !== true ||
  hodge609.lab_cycle !== false ||
  hodge609.unrestricted_HC !== "open" ||
  hodge609.pr !== 66
) {
  throw new Error("Hodge #66 iteration 609 must pin Q(sqrt(-3)) Hom-cups miss, no lab cycle, unrestricted Hodge open.");
}
if (
  !hodge610 ||
  hodge610.remaining_fields?.length !== 3 ||
  hodge610.hermitian_dets?.[0] !== 5 ||
  hodge610.lab_cycle !== false ||
  hodge610.that_numerical_match_is_a_cycle !== false ||
  hodge610.unrestricted_HC !== "open" ||
  hodge610.pr !== 67
) {
  throw new Error("Hodge #67 iteration 610 must pin remaining discs 5/3/2 with no lab cycle and unrestricted Hodge open.");
}
if (
  !rwBlockRow ||
  rwBlockRow.result?.verdict !== "PASS" ||
  rwBlockRow.result?.n_invariant_survivors !== 16 ||
  cwCostRow?.result?.verdict !== "PASS" ||
  cwCostRow?.result?.oos_breakeven_bps !== 50 ||
  asymmRow?.result?.verdict !== "FALSIFIED" ||
  asymmRow?.result?.up_pairs_expanding_cw_10pct !== 6 ||
  rwSensitivityDoc.hypotheses.length !== 3
) {
  throw new Error("Finance #31 must pin RW block-sensitivity 16/16 PASS, cost-regime PASS breakeven 50 bps, and asymmetric VRP FALSIFIED.");
}
if (
  !phase148Row ||
  phase148Doc.publishedLedger?.families?.[0]?.rw5 !== 0 ||
  phase148Doc.publishedLedger?.families?.[1]?.rw5 !== 1 ||
  phase148Doc.publishedLedger?.families?.[2]?.rw5 !== 0 ||
  phase148Doc.hypotheses.length !== 5
) {
  throw new Error("Finance #32 Phase 148 must pin Family A RW 0/6, B RW 1/16, C RW 0/6.");
}
if (
  !phase149Row ||
  phase149Doc.publishedLedger?.families?.[0]?.rw5 !== 7 ||
  phase149Doc.publishedLedger?.families?.[1]?.rw5 !== 1 ||
  phase149Doc.hypotheses.length !== 5
) {
  throw new Error("Finance #34 Phase 149 must pin Family D RW 7/7 and Family E RW 1/6.");
}
if (
  !jointRow ||
  phase150Doc.publishedLedger?.grandJoint?.rw5?.[10] !== 6 ||
  phase150Doc.publishedLedger?.grandJoint?.m !== 41 ||
  phase150Doc.publishedLedger?.families?.[0]?.rw5 !== 12 ||
  phase150Doc.hypotheses.length !== 4
) {
  throw new Error("Finance #35 must pin Family F RW 12/12 and grand joint 6/41 at b=10.");
}
if (
  !hodge611 ||
  hodge611.hodge_numbers?.[0] !== 2 ||
  hodge611.hodge_numbers?.[1] !== 4 ||
  hodge611.k3_type !== false ||
  hodge611.lab_cycle !== false ||
  hodge611.unrestricted_HC !== "open" ||
  hodge611.pr !== 69
) {
  throw new Error("Hodge #69 iteration 611 must pin Hodge numbers (2,4,2), not K3 type, no lab cycle, unrestricted Hodge open.");
}
if (arbHolmDsr.n !== 14 || arbHolmDsr.verdict !== "UNSCORED" || arbPowerAudit.n_target !== 2854) {
  throw new Error("Arb #39/#40 must pin Holm/DSR ledger n=14 UNSCORED and power-audit n80=2854.");
}
if (kalshiPairedFlatten.n !== 556 || kalshiPairedFlatten.verdict !== "FAIL") {
  throw new Error("Kalshi #11 paired-flatten must be pinned FAIL at n=556.");
}

for (const doc of [makerSpec, makerSnap, calibSpec, calibSnap, leadSpec, leadSnap]) {
  assertPaper(doc);
}
for (const doc of [fxRv, fxRev]) {
  if (doc.quality_gate?.trading_signal_allowed !== false || doc.metadata?.mode !== "research_only") {
    throw new Error("Finance registry file is not marked research-only.");
  }
}
if (makerSnap.n_holdout !== 327) {
  throw new Error(`Maker snapshot n_holdout must be 327, got ${makerSnap.n_holdout}.`);
}
if (Math.round(makerSnap.holdout.holdout_mean_net_bps) !== -111) {
  throw new Error("Maker snapshot mean EV must round to −111 bps.");
}
if (fxRv.quality_gate?.robust_finding_supported !== false || fxRv.run_summary?.robust_finding_supported !== false) {
  throw new Error("FX realized-vol registry must remain a non-robust finding.");
}

const registry = {
  schemaVersion: "1.0.0",
  paperResearchOnly: true,
  noTradeExecution: true,
  noLiveOrders: true,
  noRealFunds: true,
  noExchangeApiKeys: true,
  noTradingSignals: true,
  noLiveFetchAtRuntime: true,
  updated: "2026-12-22",
  pin,
  disclaimer:
    "Pre-registered lab hypotheses and holdout verdicts from pinned vendored registry files. Falsified results stay published. Nothing here is a live order, a trading signal, or advice.",
  hypotheses: [
    hypothesis({
      id: "hodge-picard-bound",
      title: hodge.title,
      lab: "hodge-research",
      prUrl: hodge.prUrl,
      prLabel: hodge.prLabel,
      status: "open",
      hypothesis: hodge.hypothesis,
      holdout: hodge.holdout,
      n: hodge.n,
      registrationHash: `sha256:${hodge.sha}`,
      metrics: [
        { label: "Picard bound", value: "[10, 13]", detail: hodge.statement },
        {
          label: "Good primes",
          value: hodge.primes.join(", "),
          detail: "geometric Picard number 14 at 7, 11, 17; extra traces 19–41",
        },
        { label: "Integer", value: "unidentified", detail: "Van Luijk excludes 14" },
      ],
      verdict: hodge.verdict,
    }),
    hypothesis({
      id: "hodge-end-hdg",
      title: hodgeEndHdg.title,
      lab: "hodge-research",
      prUrl: hodgeEndHdg.prUrl,
      prLabel: hodgeEndHdg.prLabel,
      status: "open",
      hypothesis: hodgeEndHdg.hypothesis,
      holdout: hodgeEndHdg.holdout,
      n: hodgeEndHdg.n,
      registrationHash: `sha256:${hodgeEndHdg.sha}`,
      metrics: [
        { label: "End_Hdg(T)", value: "Q", detail: hodgeEndHdg.statement },
        { label: "Algebraic classes on S₃×S₃", value: "103", detail: "dim = 2 + 10² + 1; all algebraic" },
        { label: "Unrestricted Hodge conjecture", value: "open", detail: "Picard bound still [10, 13]" },
      ],
      verdict: hodgeEndHdg.verdict,
    }),
    hypothesis({
      id: "hodge-fivefold-123",
      title: hodgeFivefold.title,
      lab: "hodge-research",
      prUrl: hodgeFivefold.prUrl,
      prLabel: hodgeFivefold.prLabel,
      status: "open",
      hypothesis: hodgeFivefold.hypothesis,
      holdout: hodgeFivefold.holdout,
      n: hodgeFivefold.n,
      registrationHash: `sha256:${hodgeFivefold.sha}`,
      metrics: [
        { label: "Archived count", value: "126", detail: "false degree-4 RM on S₃×S₃×P¹" },
        { label: "Corrected dim Hdg⁴", value: "123", detail: hodgeFivefold.formulaCorrected },
        { label: "Unrestricted Hodge conjecture", value: "open", detail: "error of 3 non-identity embeddings" },
      ],
      verdict: hodgeFivefold.verdict,
    }),
    hypothesis({
      id: "hodge-fermat-404",
      title: hodgeFermat.title,
      lab: "hodge-research",
      prUrl: hodgeFermat.prUrl,
      prLabel: hodgeFermat.prLabel,
      status: "open",
      hypothesis: hodgeFermat.hypothesis,
      holdout: hodgeFermat.holdout,
      n: hodgeFermat.n,
      registrationHash: `sha256:${hodgeFermat.sha}`,
      metrics: [
        { label: "End_Hdg(T)", value: "Q(i)", detail: "Fermat quartic automorphism ψ*ω = iω" },
        { label: "Hodge classes on F×F", value: "404", detail: hodgeFermat.formula },
        { label: "Extra classes", value: "algebraic", detail: hodgeFermat.extraClasses },
      ],
      verdict: hodgeFermat.verdict,
    }),
    hypothesis({
      id: "hodge-hc-604-weil",
      title: hodgeWeil.title,
      lab: "hodge-research",
      prUrl: hodgeWeil.prUrl,
      prLabel: hodgeWeil.prLabel,
      status: "open",
      hypothesis: hodgeWeil.hypothesis,
      holdout: hodgeWeil.holdout,
      n: hodgeWeil.n,
      registrationHash: `sha256:${hodgeWeil.sha}`,
      metrics: [
        { label: "Registration", value: "HC-604-Weil", detail: "general abelian fourfold of Weil type" },
        { label: "In NS∪NS", value: "false", detail: "certified outside divisor products" },
        { label: "Counterexample", value: "no", detail: "no cycle constructed; algebraicity open" },
      ],
      verdict: hodgeWeil.verdict,
    }),
    hypothesis({
      id: "hodge-iter-605-product-formula",
      title: hodge605.title,
      lab: "hodge-research",
      prUrl: hodge605.prUrl,
      prLabel: hodge605.prLabel,
      status: "open",
      hypothesis: hodge605.hypothesis,
      holdout: hodge605.holdout,
      n: hodge605.n,
      registrationHash: `sha256:${hodge605.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "S₃×S₃ algebraic classes", value: "103", detail: hodge605.formula },
        { label: "S₃×S₃×P¹ dim Hdg⁴", value: "123", detail: "error_3 remains 3" },
        { label: "F×F Hodge classes", value: "404", detail: "split disc-1 Weil plane rank 2 type (2,2)" },
      ],
      verdict: hodge605.verdict,
    }),
    hypothesis({
      id: "hodge-iter-606-nonsplit-weil",
      title: hodge606.title,
      lab: "hodge-research",
      prUrl: hodge606.prUrl,
      prLabel: hodge606.prLabel,
      status: "open",
      hypothesis: hodge606.hypothesis,
      holdout: hodge606.holdout,
      n: hodge606.n,
      registrationHash: `sha256:${hodge606.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "Registration", value: "HC-606-nonsplit", detail: "non-split Weil fourfolds d in {2,3,5}" },
        { label: "Rejected signatures", value: "16", detail: "wrong Hodge types rejected" },
        { label: "Counterexample", value: "no", detail: "cycle not constructed; algebraicity open" },
      ],
      verdict: hodge606.verdict,
    }),
    hypothesis({
      id: "hodge-iter-607-mt-decomposition",
      title: hodge607.title,
      lab: "hodge-research",
      prUrl: hodge607.prUrl,
      prLabel: hodge607.prLabel,
      status: "open",
      hypothesis: hodge607.hypothesis,
      holdout: hodge607.holdout,
      n: hodge607.n,
      registrationHash: `sha256:${hodge607.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "b₄ / h²²", value: "70 / 36", detail: "h⁴⁰=1, h³¹=16" },
        { label: "Generic rational Hdg²²", value: "3", detail: "dim Sym² NS + dim W_K = 1+2" },
        { label: "Unrestricted Hodge conjecture", value: "open", detail: "non-split algebraicity open" },
      ],
      verdict: hodge607.verdict,
    }),
    hypothesis({
      id: "hodge-iter-608-k3-mt-kummer",
      title: hodge608.title,
      lab: "hodge-research",
      prUrl: hodge608.prUrl,
      prLabel: hodge608.prLabel,
      status: "open",
      hypothesis: hodge608.hypothesis,
      holdout: hodge608.holdout,
      n: hodge608.n,
      registrationHash: `sha256:${hodge608.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "S₃×F dim H^{2,2}", value: "202", detail: "Hom=0; all algebraic" },
        { label: "BBF discs", value: "2 & 6", detail: "K3^[2] disc 2; K₂(A) disc 6" },
        { label: "Prior locks", value: "103 / 123 / 404", detail: "unrestricted Hodge remains open" },
      ],
      verdict: hodge608.verdict,
    }),
    hypothesis({
      id: "hodge-iter-609-schoen-qsqrt3",
      title: hodge609.title,
      lab: "hodge-research",
      prUrl: hodge609.prUrl,
      prLabel: hodge609.prLabel,
      status: "open",
      hypothesis: hodge609.hypothesis,
      holdout: hodge609.holdout,
      n: hodge609.n,
      registrationHash: `sha256:${hodge609.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "Field", value: "Q(sqrt(-3))", detail: "not Q(sqrt(3)); Gram(d=1)=diag(24,8,8)" },
        { label: "Hom-cups", value: "hit Q(i) / miss Schoen field", detail: "no lab 4-cycle" },
        { label: "Unrestricted Hodge", value: "open", detail: "algebraicity of the non-split member stays open" },
      ],
      verdict: hodge609.verdict,
    }),
    hypothesis({
      id: "hodge-iter-610-remaining-weil",
      title: hodge610.title,
      lab: "hodge-research",
      prUrl: hodge610.prUrl,
      prLabel: hodge610.prLabel,
      status: "open",
      hypothesis: hodge610.hypothesis,
      holdout: hodge610.holdout,
      n: hodge610.n,
      registrationHash: `sha256:${hodge610.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "Remaining members", value: "3", detail: "Q(sqrt(-2)), Q(i) disc 3, Q(sqrt(-5))" },
        { label: "Hermitian discs", value: "5 / 3 / 2", detail: "outside Schoen/Markman/Hom-cups" },
        { label: "Unrestricted Hodge", value: "open", detail: "numerical Poincaré d=2 = BBF 2 is not a cycle" },
      ],
      verdict: hodge610.verdict,
    }),
    hypothesis({
      id: "hodge-iter-611-van-geemen",
      title: hodge611.title,
      lab: "hodge-research",
      prUrl: hodge611.prUrl,
      prLabel: hodge611.prLabel,
      status: "open",
      hypothesis: hodge611.hypothesis,
      holdout: hodge611.holdout,
      n: hodge611.n,
      registrationHash: `sha256:${hodge611.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "Hodge numbers", value: "(2, 4, 2)", detail: "rank 8; not K3 type (h^{2,0}=1)" },
        { label: "Trace form", value: "(4, 4)", detail: "disc class 1, odd, c₂=−1" },
        { label: "Unrestricted Hodge", value: "open", detail: "no lab cycle; locks 103/123/404/202" },
      ],
      verdict: hodge611.verdict,
    }),
    hypothesis({
      id: "fx-rw-block-sensitivity",
      title: rwBlockRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/31",
      prLabel: "bfi-finance-lab#31",
      status: "open",
      hypothesis: rwBlockRow.hypothesis,
      holdout: rwBlockRow.holdout,
      n: rwBlockRow.result.n,
      registrationHash: `sha256:${rwBlockRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Invariant RW 5% survivors", value: "16/16", detail: "b=5/10/20 and Politis–White block 20" },
        { label: "Dropped", value: "0", detail: "B=1000 seed 20261222" },
        { label: "Settings scored", value: "4", detail: "origin 109 frozen; unmerged stacked PR" },
      ],
      verdict:
        "OPEN as a statistical PASS of Romano–Wolf block-length sensitivity 16/16. Unmerged stacked PR #31. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-vrp-cw-cost-regime-factor",
      title: cwCostRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/31",
      prLabel: "bfi-finance-lab#31",
      status: "open",
      hypothesis: cwCostRow.hypothesis,
      holdout: cwCostRow.holdout,
      n: cwCostRow.result.n,
      registrationHash: `sha256:${cwCostRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "OOS dead-zone CW 5/10/25 bps", value: "6/6", detail: "breakeven 50 bps scan ceiling" },
        { label: "High-vol / ortho", value: "6/6 / 5/6", detail: "CS-mean 5/6; PC1 6/6" },
        { label: "Pooled n", value: "13,608", detail: "origin 109 frozen; unmerged stacked PR" },
      ],
      verdict:
        "OPEN as a statistical PASS of VRP Clark-West cost/regime/factor stress. OOS 6/6 at 5/10/25 bps, breakeven 50 bps. Unmerged stacked PR #31. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-vrp-semivariance-asymm",
      title: asymmRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/31",
      prLabel: "bfi-finance-lab#31",
      status: "falsified",
      hypothesis: asymmRow.hypothesis,
      holdout: asymmRow.holdout,
      n: asymmRow.result.n,
      registrationHash: `sha256:${asymmRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Downside RS⁻ expanding", value: "6/6", detail: "SPA p=0; RW 6/6" },
        { label: "Upside RS⁺ expanding", value: "6/6", detail: "also clears ≥4/6" },
        { label: "Pooled n", value: "13,608", detail: "asymmetric claim FALSIFIED" },
      ],
      verdict:
        "FALSIFIED. Downside RS⁻ expanding/rolling 6/6, SPA p=0, RW 6/6. Upside RS⁺ also expanding 6/6, SPA p=0, RW 6/6. Unmerged stacked PR #31. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase148-academic-rw",
      title: "Phase 148 studentized Romano–Wolf academic ledger",
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/32",
      prLabel: "bfi-finance-lab#32",
      status: "open",
      hypothesis: phase148Row.hypothesis,
      holdout: phase148Row.holdout,
      n: phase148Row.result.n,
      registrationHash: `sha256:${phase148Row.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Family A RW 5%", value: "0/6", detail: "b=5/10/20 all 0/6" },
        { label: "Family B RW 5%", value: "1/16", detail: "c4_ewma_dynamic_g10_5bp p=0.0117; 2/16 at b=20" },
        { label: "Family C RW 5%", value: "0/6", detail: "C7/C8 Holm/BH/RW 0/6" },
      ],
      verdict:
        "OPEN as a published Romano–Wolf academic ledger pin. Family A RW 0/6, B RW 1/16, C RW 0/6. Unmerged stacked PR #32. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase149-ewma-decomp",
      title: "Phase 149 EWMA G10 decomposition and C9/C10",
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/34",
      prLabel: "bfi-finance-lab#34",
      status: "open",
      hypothesis: phase149Row.hypothesis,
      holdout: phase149Row.holdout,
      n: phase149Row.result.n,
      registrationHash: `sha256:${phase149Row.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Family D RW 5%", value: "7/7", detail: "all worse than static 100%; CE −182.8763" },
        { label: "Family E RW 5%", value: "1/6", detail: "c10_hml_beta_dvol; 0/6 at b=5" },
        { label: "Carry forfeiture", value: "−186.3851", detail: "LRV carry fails at 5 bp" },
      ],
      verdict:
        "OPEN as a published EWMA decomposition pin. Family D RW 7/7 remain worse than static. Family E RW 1/6. Unmerged stacked PR #34. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase150-grand-joint",
      title: "Grand joint Romano–Wolf synthesis of Families A–E",
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/35",
      prLabel: "bfi-finance-lab#35",
      status: "open",
      hypothesis: jointRow.hypothesis,
      holdout: jointRow.holdout,
      n: jointRow.result.n,
      registrationHash: `sha256:${jointRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Grand joint RW b=10", value: "6/41", detail: "b=5 7/41; b=20 10/41" },
        { label: "Family F vs static 100%", value: "0/12", detail: "RW 12/12 remain worse" },
        { label: "Joint by family at b=10", value: "A 0/6 · B 1/16 · C 0/6 · D 5/7 · E 0/6", detail: "c10 does not survive jointly" },
      ],
      verdict:
        "OPEN as a published grand-joint Romano–Wolf pin, not a confirmatory holdout. Primary b=10 RW 6/41. Family F 0/12 beat static 100%. Unmerged stacked PR #35. Not a trading edge.",
    }),
    hypothesis({
      id: "arb-holm-bh-dsr-ledger",
      title: arbHolmDsr.title,
      lab: "bfi-arbitrage",
      prUrl: arbHolmDsr.pr_url,
      prLabel: "bfi-arbitrage#39",
      status: "open",
      hypothesis: arbHolmDsr.hypothesis,
      holdout: arbHolmDsr.holdout.note,
      n: arbHolmDsr.n,
      registrationHash: `sha256:${arbHolmDsr.freeze_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "tests-run", value: "14", detail: "unadjusted expected FP 0.35" },
        { label: "Holm ∩ PASS-bar", value: "none", detail: "DSR>0.95: FLB, maker-skew" },
        { label: "Confirmed after-fee edge", value: "no", detail: "multiplicity diagnostics, not a PASS" },
      ],
      verdict:
        "UNSCORED as a published Holm/BH/DSR diagnostic ledger. Holm ∩ PASS-bar none. Confirmed after-fee edge: no. Unmerged stacked PR #39. Not a trading edge.",
    }),
    hypothesis({
      id: "arb-power-audit-n2854",
      title: arbPowerAudit.title,
      lab: "bfi-arbitrage",
      prUrl: arbPowerAudit.pr_url,
      prLabel: "bfi-arbitrage#40",
      status: "open",
      hypothesis: arbPowerAudit.hypothesis,
      holdout: arbPowerAudit.holdout.note,
      n: arbPowerAudit.n_target,
      registrationHash: `sha256:${arbPowerAudit.freeze_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "n80 at 170.5 bps", value: "2,854", detail: "MDE 80% $1.7048 / 100" },
        { label: "Historical n=80 MDE", value: "$10.18 / 100", detail: "underpowered; no family is sufficient" },
        { label: "Complement hyp", value: "UNSCORED", detail: "n=0 / n_target=2,854; not collected" },
      ],
      verdict:
        "UNSCORED. Power/MDE audit pins n80=2854 to clear 170.5 bps. Historical n=80/200/800 are underpowered. Complement hyp frozen unscored. Unmerged stacked PR #40. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-quoting-paired-flatten",
      title: kalshiPairedFlatten.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiPairedFlatten.pr_url,
      prLabel: "bfi-kalshi-mm#11",
      status: "falsified",
      hypothesis: kalshiPairedFlatten.hypothesis,
      holdout: "Paper tape n=556; second holdout sealed. Distinct from onesided-lag-idle FAIL.",
      n: kalshiPairedFlatten.n,
      registrationHash: `sha256:${kalshiPairedFlatten.freeze_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Mean after-fee EV", value: "−$1.52 / $100", detail: "lab verdict FAIL" },
        { label: "n / n_target", value: "556 / 400", detail: "n met; CI entirely negative" },
        { label: "95% CI after fees", value: "[−$2.10, −$1.04]", detail: "per $100 notional" },
      ],
      verdict:
        "FALSIFIED. n=556. After-fee mean −$1.52 / 100. CI [−$2.10, −$1.04]. DSR 0.00. Unmerged stacked PR #11. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-eurchf-ortho-lowvol-diag",
      title: eurchfOrthoRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/36",
      prLabel: "bfi-finance-lab#36",
      status: "falsified",
      hypothesis: eurchfOrthoRow.hypothesis,
      holdout: eurchfOrthoRow.holdout,
      n: eurchfOrthoRow.result.n,
      registrationHash: `sha256:${eurchfOrthoRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "EURCHF ortho p", value: "0.473549", detail: "0 SNB floor days in confirm window" },
        { label: "Low-vol attenuation", value: "holds", detail: "EURUSD and EURGBP fails" },
        { label: "Joint claim", value: "FALSIFIED", detail: "SNB clause fails; unmerged stacked PR" },
      ],
      verdict:
        "FALSIFIED. SNB peg/floor does not explain EURCHF orthogonality after 2017. Unmerged stacked PR #36. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-term-slope-dispersion",
      title: harSlopeRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/36",
      prLabel: "bfi-finance-lab#36",
      status: "open",
      hypothesis: harSlopeRow.hypothesis,
      holdout: harSlopeRow.holdout,
      n: harSlopeRow.result.n,
      registrationHash: `sha256:${harSlopeRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "HAR term slope CW/RW", value: "6/6", detail: "SPA p=0; placebo FPR 0.055" },
        { label: "CS RV dispersion CW/RW", value: "6/6", detail: "SPA p=0; placebo FPR 0.107" },
        { label: "Pooled n", value: "13,608", detail: "origin 109 frozen; unmerged stacked PR" },
      ],
      verdict:
        "OPEN as a statistical PASS of HAR term-slope plus CS RV dispersion. Unmerged stacked PR #36. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-rw-survivor-regime-stability",
      title: rwSurvivorRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/36",
      prLabel: "bfi-finance-lab#36",
      status: "open",
      hypothesis: rwSurvivorRow.hypothesis,
      holdout: rwSurvivorRow.holdout,
      n: rwSurvivorRow.result.n,
      registrationHash: `sha256:${rwSurvivorRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Andrews p>0.05", value: "15/16", detail: "one EURCAD rejection p=0.035176" },
        { label: "CW 10% calm / hike", value: "16/16", detail: "crisis 15/16" },
        { label: "phase148 discovery RW", value: "16/44", detail: "unchanged; not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of RW-survivor regime stability 15/16 Andrews. Unmerged stacked PR #36. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase151-utility-frontier",
      title: utilityRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/37",
      prLabel: "bfi-finance-lab#37",
      status: "open",
      hypothesis: utilityRow.hypothesis,
      holdout: utilityRow.holdout,
      n: utilityRow.result.n,
      registrationHash: `sha256:${utilityRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Beat static 100% CE", value: "0/20", detail: "impossibility_frontier true" },
        { label: "Family G RW 5%", value: "27/27", detail: "all worse than static; CE −182.8763 at γ=4 5bp" },
        { label: "Exact replication", value: "max_abs_diff=0", detail: "origin 109 frozen" },
      ],
      verdict:
        "OPEN as a published impossibility-frontier pin, not a confirmatory holdout. 0/20 cells beat static 100%. Unmerged stacked PR #37. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-c10-joint-power-mde",
      title: c10PowerRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/37",
      prLabel: "bfi-finance-lab#37",
      status: "open",
      hypothesis: c10PowerRow.hypothesis,
      holdout: c10PowerRow.holdout,
      n: c10PowerRow.result.n,
      registrationHash: `sha256:${c10PowerRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Power badge", value: "underpowered_for_joint_control", detail: "not genuine_null" },
        { label: "Joint RW p at b=10", value: "0.0917", detail: "MDE 0.956; |β|/MDE 0.913; power 0.395" },
        { label: "A–F joint RW", value: "10/53", detail: "6 EWMA G10 drag + 4 Family F" },
      ],
      verdict:
        "OPEN as a published power/MDE pin. c10 is underpowered for joint control, not a genuine null. Unmerged stacked PR #37. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase151-academic-ledger",
      title: "Phase 151 Holm/BH/Romano–Wolf academic ledger",
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/37",
      prLabel: "bfi-finance-lab#37",
      status: "open",
      hypothesis: phase151Row.hypothesis,
      holdout: phase151Row.holdout,
      n: phase151Row.result.n,
      registrationHash: `sha256:${phase151Row.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Family G RW 5%", value: "27/27", detail: "0/20 CE cells positive" },
        { label: "Family H RW 5%", value: "1/6", detail: "c11_imbalance_hml +5.88%" },
        { label: "A–F joint RW b=10", value: "10/53", detail: "phase147–150 ledgers untouched" },
      ],
      verdict:
        "OPEN as a published Phase 151 ledger pin. Family G 27/27 worse than static. Family H 1/6. A–F joint 10/53. Unmerged stacked PR #37. Not a trading edge.",
    }),
    hypothesis({
      id: "hodge-iter-612-type13",
      title: hodge612.title,
      lab: "hodge-research",
      prUrl: hodge612.prUrl,
      prLabel: hodge612.prLabel,
      status: "open",
      hypothesis: hodge612.hypothesis,
      holdout: hodge612.holdout,
      n: hodge612.n,
      registrationHash: `sha256:${hodge612.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "Type (1,3) Hodge numbers", value: "(1, 6, 1)", detail: "K3 type; signature (2,6); disc 4" },
        { label: "Remaining Weil HT", value: "(2, 4, 2)", detail: "not IHS; not isometric to U⁴ at Q₂" },
        { label: "Unrestricted Hodge", value: "open", detail: "not claimed; locks 103/123/404/202" },
      ],
      verdict: hodge612.verdict,
    }),
    hypothesis({
      id: "soglia-fx-real-audit",
      title: sogliaAuditRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/6",
      prLabel: "bfi-finance-agents#6",
      status: "falsified",
      hypothesis: sogliaAuditRow.hypothesis,
      holdout: sogliaAuditRow.holdout,
      n: sogliaAuditRow.result.n,
      registrationHash: `sha256:${sogliaAuditRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Ridge Holm/BH/RW", value: "0/20", detail: "model-class 0/16" },
        { label: "Placebo FPR", value: "1.00 / 0.76", detail: "fails size band; CW oversize" },
        { label: "Days", value: "512", detail: "public FX fixture; not a trading edge" },
      ],
      verdict:
        "FALSIFIED. Placebo FPR fails the pre-registered size band. Zero after-cost rejections are not an edge. Unmerged stacked PR #6. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-size-cal",
      title: sogliaSizeRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/7",
      prLabel: "bfi-finance-agents#7",
      status: "open",
      hypothesis: sogliaSizeRow.hypothesis,
      holdout: sogliaSizeRow.holdout,
      n: sogliaSizeRow.result.n,
      registrationHash: `sha256:${sogliaSizeRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Placebo FPR", value: "0.08 / 0.16", detail: "inside [0.00, 0.20]" },
        { label: "Family rejections", value: "0", detail: "20+16+4 families" },
        { label: "genuine_null", value: "2", detail: "GBPUSD and USDMXN at 2 bp; published #7" },
      ],
      verdict:
        "OPEN as a published size-calibration PASS. GBPUSD/USDMXN 2 bp genuine_null. Zero rejections is not a trading edge. Unmerged stacked PR #7.",
    }),
    hypothesis({
      id: "arb-round10-holm-ledger",
      title: arbRound10Holm.title,
      lab: "bfi-arbitrage",
      prUrl: arbRound10Holm.pr_url,
      prLabel: "bfi-arbitrage#41",
      status: "open",
      hypothesis: arbRound10Holm.hypothesis,
      holdout: arbRound10Holm.holdout.note,
      n: arbRound10Holm.n,
      registrationHash: `sha256:${arbRound10Holm.freeze_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "tests-run", value: "18", detail: "unadjusted expected FP 0.45" },
        { label: "Holm ∩ PASS-bar", value: "none", detail: "DSR>0.95: FLB, maker-skew" },
        { label: "Confirmed after-fee edge", value: "no", detail: "multiplicity diagnostics, not a PASS" },
      ],
      verdict:
        "UNSCORED as a published Holm/BH/DSR diagnostic ledger. Holm ∩ PASS-bar none. Confirmed after-fee edge: no. Unmerged stacked PR #41. Not a trading edge.",
    }),
    hypothesis({
      id: "arb-late-oracle-family",
      title: arbLateOracle.title,
      lab: "bfi-arbitrage",
      prUrl: arbLateOracle.pr_url,
      prLabel: "bfi-arbitrage#42",
      status: "open",
      hypothesis: arbLateOracle.hypothesis,
      holdout: arbLateOracle.holdout.note,
      n: arbLateOracle.n,
      registrationHash: `sha256:${arbLateOracle.freeze_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Headline n", value: "22 / 200", detail: "bp15_p082; FAIL-N" },
        { label: "MDE 80%", value: "$30.87 / 100", detail: "bar $1.705 / 100; Holm none" },
        { label: "Confirmed after-fee edge", value: "no", detail: "do not unseal" },
      ],
      verdict:
        "FAIL-N. n=22 missed n_target=200. Holm rejects none. Unmerged stacked PR #42. Not a trading edge.",
    }),
    hypothesis({
      id: "arb-comp-collection-harness",
      title: arbCompHarness.title,
      lab: "bfi-arbitrage",
      prUrl: arbCompHarness.pr_url,
      prLabel: "bfi-arbitrage#43",
      status: "open",
      hypothesis: arbCompHarness.hypothesis,
      holdout: arbCompHarness.holdout.note,
      n: arbCompHarness.n_target,
      registrationHash: `sha256:${arbCompHarness.freeze_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "n holdout eligible", value: "0 / 2,854", detail: "n80 gap 2854" },
        { label: "P&L", value: "UNSCORED", detail: "does not freeze xvenue/rule-divergence" },
        { label: "Confirmed after-fee edge", value: "no", detail: "collection harness only" },
      ],
      verdict:
        "UNSCORED. Collection harness; no freeze. n=0 toward n80=2854. Unmerged stacked PR #43. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-regime-archetype",
      title: kalshiRegime.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiRegime.pr_url,
      prLabel: "bfi-kalshi-mm#12",
      status: "open",
      hypothesis: kalshiRegime.hypothesis,
      holdout: kalshiRegime.holdout.note,
      n: kalshiRegime.n,
      registrationHash: `sha256:${kalshiRegime.freeze_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Cells CI-low ≥55%", value: "0 / 24", detail: "diagnostic, not a fishing PASS" },
        { label: "Best powered completion", value: "42.4%", detail: "[25.8%, 59.4%] vs local BE 90.9%" },
        { label: "Quoting P&L", value: "not looked at", detail: "second holdout sealed" },
      ],
      verdict:
        "UNSCORED. Diagnostic does not license a leftover-marking hyp. Unmerged stacked PR #12. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-quoting-intra-window-timestamp",
      title: kalshiTimestamp.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiTimestamp.pr_url,
      prLabel: "bfi-kalshi-mm#12",
      status: "open",
      hypothesis: kalshiTimestamp.hypothesis,
      holdout: kalshiTimestamp.holdout.note,
      n: kalshiTimestamp.n,
      registrationHash: `sha256:${kalshiTimestamp.freeze_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "score_on_this_tape", value: "false", detail: "pnl_looked_at=false" },
        { label: "n", value: "556", detail: "needs fill timestamps + 1s last-print" },
        { label: "Second holdout", value: "sealed", detail: "not leftover-marking" },
      ],
      verdict:
        "UNSCORED. Frozen before any look at this variant's P&L. Unmerged stacked PR #12. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-rs-v2",
      title: harRsV2.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/14",
      prLabel: "bfi-finance-lab#14",
      status: "falsified",
      hypothesis: harRsV2.hypothesis,
      holdout: "Six ECB euro pairs, pooled n=40,824; origin 109 frozen. Source: ECB statistics.",
      n: harRsV2.result.n,
      registrationHash: `sha256:${harRsV2.spec_hash}`,
      metrics: [
        { label: "HAR-RS v2 MCS inclusion", value: "2/6 pairs", detail: "pre-registered ≥4/6 MCS gate" },
        { label: "HAR-RS QLIKE", value: String(harRsV2.result.har_rs_qlike), detail: "worse than HAR-RV" },
        { label: "HAR-RV QLIKE", value: String(harRsV2.result.har_rv_qlike), detail: "v1 QLIKE 71.26 was a floor bug" },
      ],
      verdict:
        "FALSIFIED. HAR-RS v2 is in 2/6 pair MCS sets (gate ≥4/6). QLIKE −9.4716 vs HAR-RV −9.5139. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-regime-var-nu-12",
      title: nuFloor.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/14",
      prLabel: "bfi-finance-lab#14",
      status: "open",
      hypothesis: nuFloor.hypothesis,
      holdout: "High-vol days on origins 1–108; origin 109 frozen. Source: ECB statistics.",
      n: nuFloor.result.n,
      registrationHash: `sha256:${nuFloor.spec_hash}`,
      metrics: [
        {
          label: "Student-t EWMA 99% ν≥12",
          value: `${nuFloor.result.student_t_ewma_99_high_vol_adequate_pairs}/6 pairs`,
          detail: "pre-registered ≥4/6 gate including EURGBP and EURAUD",
        },
        { label: "Pooled n", value: "5,953", detail: "EURCHF still fails Z2" },
        { label: "Origin 109", value: "untouched", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of ν≥12 high-vol VaR on 5/6 pairs. EURCHF fails Z2. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-eurchf-evt-pot",
      title: evtPot.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/14",
      prLabel: "bfi-finance-lab#14",
      status: "falsified",
      hypothesis: evtPot.hypothesis,
      holdout: "EURCHF origins 1–108; origin 109 frozen. Source: ECB statistics.",
      n: evtPot.result.n,
      registrationHash: `sha256:${evtPot.spec_hash}`,
      metrics: [
        { label: "Exceptions", value: String(evtPot.result.exceptions), detail: "Kupiec band 53–84" },
        { label: "Kupiec / CC / Z2", value: "p=0.100 / p=0.0096 / p=0.261", detail: "CC rejects clustering" },
        { label: "Origin 109", value: "untouched", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. EURCHF EVT-POT 55 exceptions pass Kupiec and Z2 but fail Christoffersen CC. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-eurchf-garch-evt",
      title: garchEvt.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/15",
      prLabel: "bfi-finance-lab#15",
      status: "open",
      hypothesis: garchEvt.hypothesis,
      holdout: "EURCHF origins 1–108; origin 109 frozen. Source: ECB statistics.",
      n: garchEvt.result.n,
      registrationHash: `sha256:${garchEvt.spec_hash}`,
      metrics: [
        { label: "Exceptions", value: String(garchEvt.result.exceptions), detail: "Kupiec band 53–84" },
        { label: "Kupiec / CC / Z2", value: "p=0.803 / p=0.888 / p=0.252", detail: "GARCH filter repaired EWMA clustering" },
        { label: "Origin 109", value: "untouched", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of GARCH-filtered EVT-POT 99% VaR on EURCHF. 66 exceptions. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-weekend-gap",
      title: weekendGap.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/15",
      prLabel: "bfi-finance-lab#15",
      status: "falsified",
      hypothesis: weekendGap.hypothesis,
      holdout: "Six ECB euro pairs, pooled n=40,824; origin 109 frozen. Source: ECB statistics.",
      n: weekendGap.result.n,
      registrationHash: `sha256:${weekendGap.spec_hash}`,
      metrics: [
        { label: "HAR-GAP MCS inclusion", value: "2/6 pairs", detail: "pre-registered ≥4/6 MCS gate" },
        { label: "HAR-GAP QLIKE", value: String(weekendGap.result.har_gap_qlike), detail: "worse than HAR-RV" },
        { label: "HAR-RV QLIKE", value: String(weekendGap.result.har_rv_qlike), detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. Weekend-gap HAR is in 2/6 pair MCS sets (gate ≥4/6). QLIKE −8.719 vs HAR-RV −9.514. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-common-factor",
      title: harCf.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/15",
      prLabel: "bfi-finance-lab#15",
      status: "open",
      hypothesis: harCf.hypothesis,
      holdout: "Six ECB euro pairs, pooled n=40,824; origin 109 frozen. Source: ECB statistics.",
      n: harCf.result.n,
      registrationHash: `sha256:${harCf.spec_hash}`,
      metrics: [
        { label: "HAR-CF MCS inclusion", value: "4/6 pairs", detail: "pre-registered ≥4/6 MCS gate" },
        { label: "HAR-CF QLIKE", value: String(harCf.result.har_cf_qlike), detail: "slightly lower than HAR-RV" },
        { label: "HAR-RV QLIKE", value: String(harCf.result.har_rv_qlike), detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of MCS-inclusion only. HAR-CF is in 4/6 pair MCS sets. DXY is out of contract. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-eurchf-garch-evt-robustness",
      title: garchEvtRobust.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/16",
      prLabel: "bfi-finance-lab#16",
      status: "open",
      hypothesis: garchEvtRobust.hypothesis,
      holdout: "EURCHF origins 1–108; origin 109 frozen. Expanding-window 90% POT stays locked. Source: ECB statistics.",
      n: garchEvtRobust.result.n,
      registrationHash: `sha256:${garchEvtRobust.spec_hash}`,
      metrics: [
        { label: "Configs adequate", value: "8/15", detail: "pre-registered ≥8/15 Kupiec/CC/Z2 at 5%" },
        { label: "POT 90%", value: "robust 252/504/1008", detail: "252-day 95/97.5 fail; Student-t fails all windows" },
        { label: "Origin 109", value: "untouched", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of GARCH-EVT robustness 8/15. Expanding 90% snapshot unchanged. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-pca-factor",
      title: harPca.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/17",
      prLabel: "bfi-finance-lab#17",
      status: "falsified",
      hypothesis: harPca.hypothesis,
      holdout: "Six ECB euro pairs, pooled n=40,824; origin 109 frozen. Source: ECB statistics.",
      n: harPca.result.n,
      registrationHash: `sha256:${harPca.spec_hash}`,
      metrics: [
        { label: "HAR-PCA MCS inclusion", value: "4/6 pairs", detail: "MCS gate holds; combined gate FALSIFIED" },
        { label: "HAR-PCA QLIKE", value: String(harPca.result.har_pca_qlike), detail: "worse than HAR-RV" },
        { label: "HAR-RV QLIKE", value: String(harPca.result.har_rv_qlike), detail: "equal-weight HAR-CF remains the passing spec" },
      ],
      verdict:
        "FALSIFIED. MCS 4/6 holds but pooled DM-HAC does not beat HAR-RV (QLIKE −9.502 vs −9.514). Not a trading edge.",
    }),
    hypothesis({
      id: "fx-pit-phase144",
      title: "Versioned phase144 PIT capture refresh",
      lab: "bfi-finance-lab",
      prUrl: pitVersions.prUrl,
      prLabel: pitVersions.prLabel,
      status: "open",
      hypothesis:
        "A versioned PIT refresh (phase144) extends the frozen phase133 ECB major-pair capture without mutating it. Overlap through 2026-11-04 stays bit-identical.",
      holdout: "phase133 last observation 2026-11-04 frozen; phase144 last observation 2026-12-17. Origin 109 frozen.",
      n: pitVersions.snapshots.length,
      registrationHash: `sha256:${pitVersions.locked_capture_sha256}`,
      metrics: [
        {
          label: "phase133 SHA-256",
          value: pitVersions.locked_capture_sha256.slice(0, 16),
          detail: "frozen; never mutated",
        },
        { label: "phase144 last date", value: "2026-12-17", detail: "overlap ≤2026-11-04 bit-identical" },
        { label: "Verify", value: "validate_pit_capture_replay_identity.py", detail: "not a scored forecast; not a trading edge" },
      ],
      verdict:
        "OPEN as a provenance pin of versioned PIT identity. phase133 SHA-256 frozen. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-vrp-dispersion-proxy",
      title: vrpRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/19",
      prLabel: "bfi-finance-lab#19",
      status: "open",
      hypothesis: vrpRow.hypothesis,
      holdout: vrpRow.holdout,
      n: vrpRow.result.n,
      registrationHash: `sha256:${vrpRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "HAC pairs pass", value: "6/6 pairs", detail: "one-sided p < 0.10; gate ≥4/6" },
        { label: "EURUSD one-sided p", value: "0.001687", detail: "n=6804 per pair; pooled 40824" },
        { label: "Origin 109", value: "untouched", detail: "unmerged stacked PR; not a trading edge" },
      ],
      verdict: "OPEN as a statistical PASS of VRP HAC 6/6. Unmerged stacked PR #19. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase144-prospective-lock",
      title: "Prospective phase144 HAR-CF / GARCH-EVT / VRP lock",
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/20",
      prLabel: "bfi-finance-lab#20",
      status: "open",
      hypothesis:
        "On prospective phase144 decision dates 2026-11-05 through 2026-12-16 (n=30 per pair), equal-weight HAR-CF stays in the pair-count QLIKE MCS on ≥4/6 pairs, EURCHF 90% POT GARCH-EVT stays adequate at 5%, and VRP HAC slope > 0 on ≥4/6 pairs. phase133 is not mutated. 1% VaR is pre-registered underpowered (E[exceptions]=0.30 < 5).",
      holdout:
        "Prospective phase144 n=30 per pair; labels through 2026-12-17. Capture sha256 d5153a654a4c0c9409594a87a338f48f8508e35903e3cc50497cb0c672c48a53. Origin 109 frozen. Unmerged stacked PR #20.",
      n: 30,
      registrationHash: `sha256:${prospective144.phase144_sha256}`,
      unmergedStacked: true,
      metrics: [
        { label: "HAR-CF MCS", value: "5/6 pairs", detail: "EURGBP out; DM two-sided p=0.718908" },
        { label: "EURCHF Kupiec/CC/Z2", value: "0.311436 / 0.578099 / 0.258452", detail: "underpowered VaR; 1 exception" },
        { label: "VRP HAC", value: "5/6 pairs", detail: "EURGBP fail p=0.115281" },
      ],
      verdict:
        "OPEN as a statistical PASS of the prospective phase144 lock (underpowered VaR). Unmerged stacked PR #20. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-garch-evt-other-five",
      title: otherFiveRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/21",
      prLabel: "bfi-finance-lab#21",
      status: "open",
      hypothesis: otherFiveRow.hypothesis,
      holdout: otherFiveRow.holdout,
      n: otherFiveRow.result.n,
      registrationHash: `sha256:${otherFiveRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Pairs adequate", value: "4/5 pairs", detail: "gate ≥4/5; EURCHF reference not scored" },
        { label: "EURCAD exceptions", value: "43", detail: "over-conservative vs ~68 expected" },
        { label: "EURCAD Kupiec / CC", value: "0.001067 / 0.003598", detail: "pair miss published separately" },
      ],
      verdict: "OPEN as a statistical PASS of other-five GARCH-EVT 4/5. EURCAD miss is FALSIFIED. Unmerged stacked PR #21. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-shrink-factor",
      title: harShrinkRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/22",
      prLabel: "bfi-finance-lab#22",
      status: "falsified",
      hypothesis: harShrinkRow.hypothesis,
      holdout: harShrinkRow.holdout,
      n: harShrinkRow.result.n,
      registrationHash: `sha256:${harShrinkRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "HAR-shrink MCS inclusion", value: "4/6 pairs", detail: "MCS gate holds; combined gate FALSIFIED" },
        { label: "HAR-shrink QLIKE", value: "-9.4934146034", detail: "worse than HAR-RV −9.5139086404" },
        { label: "DM two-sided p", value: "0.430542", detail: "one-sided p=1.0; does not beat HAR-RV" },
      ],
      verdict:
        "FALSIFIED. MCS 4/6 holds but pooled DM-HAC does not beat HAR-RV (two-sided p=0.430542). Unmerged stacked PR #22. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-rounds-1-10-holm-bh-ledger",
      title: holmBhRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/23",
      prLabel: "bfi-finance-lab#23",
      status: "open",
      hypothesis: holmBhRow.hypothesis,
      holdout: holmBhRow.holdout,
      n: holmBhRow.result.n,
      registrationHash: `sha256:${holmBhRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Discovery Holm / BH 5%", value: "9 / 12", detail: "m=21; VRP HAC survivors" },
        { label: "Calibration Holm / BH 5%", value: "4 / 6", detail: "m=27; SNB plus EURCAD Kupiec" },
        { label: "Combined m", value: "48", detail: "Romano–Wolf not computed" },
      ],
      verdict:
        "OPEN as a published multiplicity ledger pin, not a confirmatory holdout. Discovery Holm 5% 9 / BH 5% 12. Calibration Holm 5% 4 / BH 5% 6. Unmerged stacked PR #23. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-garch-evt-xi-bound",
      title: xiBoundRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/24",
      prLabel: "bfi-finance-lab#24",
      status: "falsified",
      hypothesis: xiBoundRow.hypothesis,
      holdout: xiBoundRow.holdout,
      n: xiBoundRow.result.n,
      registrationHash: `sha256:${xiBoundRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Pairs adequate", value: "4/6 pairs", detail: "gate ≥5/6; USD/GBP/JPY/AUD pass" },
        { label: "CAD unclipped ξ", value: "0", detail: "identically 0; share_hit_hi_clip 0; still 43 exceptions" },
        { label: "EURCHF exceptions", value: "92", detail: "Kupiec 0.005594 / CC 0.020968 / Z2 0.023815" },
      ],
      verdict:
        "FALSIFIED 4/6. CAD ξ is identically 0 and is not a clip artifact. EURCHF 92 exceptions (locked clip was 66). Unmerged stacked PR #24. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-vrp-robust-placebo",
      title: vrpPlaceboRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/25",
      prLabel: "bfi-finance-lab#25",
      status: "open",
      hypothesis: vrpPlaceboRow.hypothesis,
      holdout: vrpPlaceboRow.holdout,
      n: vrpPlaceboRow.result.n,
      registrationHash: `sha256:${vrpPlaceboRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Primary gates", value: "6/6 pairs", detail: "high-vol / post-2020 / 5d / 22d" },
        { label: "Placebo 10%", value: "116/1,194 = 0.097152", detail: "199 draws, seed 20261222; band [0.05, 0.16]" },
        { label: "Pooled n", value: "40,824", detail: "origin 109 frozen; unmerged stacked PR" },
      ],
      verdict:
        "OPEN as a statistical PASS of VRP robustness plus placebo 6/6. Placebo 116/1,194 = 0.097152. Unmerged stacked PR #25. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-vrp-oos-spa",
      title: vrpOosRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/27",
      prLabel: "bfi-finance-lab#27",
      status: "falsified",
      hypothesis: vrpOosRow.hypothesis,
      holdout: vrpOosRow.holdout,
      n: vrpOosRow.result.n,
      registrationHash: `sha256:${vrpOosRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Expanding / rolling / CI / high-vol", value: "6/6", detail: "SPA p=0.0" },
        { label: "Time-shift 10%", value: "120/1,194 = 0.100503", detail: "in band [0.05, 0.16]" },
        { label: "Cross-asset 10%", value: "238/1,194 = 0.19933", detail: "outside [0.05, 0.16]" },
      ],
      verdict:
        "FALSIFIED on the cross-asset placebo. Expanding/rolling/CI/high-vol 6/6, SPA p=0.0, time-shift 0.100503, cross-asset 0.19933. Unmerged stacked PR #27. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-vrp-idiosyncratic-resid",
      title: vrpIdioRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/28",
      prLabel: "bfi-finance-lab#28",
      status: "falsified",
      hypothesis: vrpIdioRow.hypothesis,
      holdout: vrpIdioRow.holdout,
      n: vrpIdioRow.result.n,
      registrationHash: `sha256:${vrpIdioRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "CS-mean expanding", value: "5/6 pairs", detail: "EURCHF p=0.10878; cross-asset 0.175879" },
        { label: "PC1 expanding", value: "6/6 pairs", detail: "cross-asset 301/1,194 = 0.252094" },
        { label: "Holm 5%", value: "23/24", detail: "both residualizers miss the placebo band" },
      ],
      verdict:
        "FALSIFIED. CS-mean expanding 5/6, cross-asset 0.175879. PC1 6/6, cross-asset 0.252094. Holm 5% 23/24. Unmerged stacked PR #28. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-romano-wolf-ledger",
      title: romanoWolfRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/29",
      prLabel: "bfi-finance-lab#29",
      status: "open",
      hypothesis: romanoWolfRow.hypothesis,
      holdout: romanoWolfRow.holdout,
      n: romanoWolfRow.result.n,
      registrationHash: `sha256:${romanoWolfRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Discovery RW 5%", value: "16/44", detail: "Holm 17 / BH 29; m=45 scored 44" },
        { label: "Calibration Kupiec RW 5%", value: "1/15", detail: "Holm 5 / BH 9; m=45 scored 15" },
        { label: "Combined families", value: "90", detail: "Rounds 1–10 Holm/BH snapshot unmutated" },
      ],
      verdict:
        "OPEN as a published Romano–Wolf multiplicity ledger pin, not a confirmatory holdout. Discovery RW 5% 16/44. Calibration Kupiec RW 5% 1/15. Unmerged stacked PR #29. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase147-academic-suite",
      title: "Phase 147 FX academic library, 6 challenges, and over-hedging replication",
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/30",
      prLabel: "bfi-finance-lab#30",
      status: "open",
      hypothesis:
        "A 55-paper FX academic library, six literature challenges, and an exact offline replication of BFI-QR-2026-03 are published. Family A Holm 5% 0/6. Family B Holm 5% 1/16 (c4_ewma_dynamic_g10_5bp). Romano–Wolf is not computed on this academic ledger.",
      holdout: "Confirmation origins through 108. Origin 109 frozen. Unmerged stacked PR #30. Exact replication of locked expected_results.json.",
      n: 55,
      registrationHash: `sha256:${academicLedgerRow.spec_hash}`,
      unmergedStacked: true,
      metrics: [
        { label: "Papers / challenges", value: "55 / 6", detail: "over-hedging exact, max_abs_diff=0, n=3,633" },
        { label: "Family A Holm / BH 5%", value: "0 / 0", detail: "m=6; raw 1/6" },
        { label: "Family B Holm / BH 5%", value: "1 / 1", detail: "m=16; only EWMA G10 −182.9 bps/yr" },
      ],
      verdict:
        "OPEN as an exact-replication academic suite pin. 55 papers, 6 challenges, over-hedging max_abs_diff=0. Family A Holm 0/6. Family B Holm 1/16. Romano–Wolf not computed. Unmerged stacked PR #30. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-inventory-quoting",
      title: kalshiInventory.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiInventory.pr_url,
      prLabel: "bfi-kalshi-mm#8",
      status: "falsified",
      hypothesis: kalshiInventory.hypothesis,
      holdout: "Paper tape n=556; second holdout sealed. Distinct from maker-spread-n556 UNSCORED.",
      n: kalshiInventory.n,
      registrationHash: `sha256:${kalshiInventory.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−$0.79 / $100", detail: "lab verdict FAIL" },
        { label: "n / n_target", value: "556 / 400", detail: "n met; CI entirely negative" },
        { label: "95% CI after fees", value: "[−$1.39, −$0.25]", detail: "per $100 notional" },
      ],
      verdict:
        "FALSIFIED (lab FAIL). n=556 inventory-aware quoting. After-fee 95% CI [−$1.39, −$0.25] per $100. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-quoting-toxicity",
      title: kalshiToxicity.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiToxicity.pr_url,
      prLabel: "bfi-kalshi-mm#9",
      status: "falsified",
      hypothesis: kalshiToxicity.hypothesis,
      holdout: "Paper tape n=556; second holdout sealed. Distinct from maker-spread-n556 UNSCORED and inventory FAIL.",
      n: kalshiToxicity.n,
      registrationHash: `sha256:${kalshiToxicity.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−$0.60 / $100", detail: "lab verdict FAIL" },
        { label: "n / n_target", value: "556 / 400", detail: "n met; CI entirely negative" },
        { label: "95% CI after fees", value: "[−$0.89, −$0.36]", detail: "per $100 notional" },
      ],
      verdict:
        "FALSIFIED (lab FAIL). n=556 toxicity-filtered quoting. After-fee 95% CI [−$0.89, −$0.36] per $100. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-quoting-lowvol",
      title: kalshiLowvol.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiLowvol.pr_url,
      prLabel: "bfi-kalshi-mm#9",
      status: "falsified",
      hypothesis: kalshiLowvol.hypothesis,
      holdout: "Paper tape n=556; second holdout sealed. Quotes only when reconstructed book spread ≤ 2 ticks.",
      n: kalshiLowvol.n,
      registrationHash: `sha256:${kalshiLowvol.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−$0.92 / $100", detail: "lab verdict FAIL" },
        { label: "n / n_target", value: "556 / 400", detail: "n met; CI entirely negative" },
        { label: "95% CI after fees", value: "[−$1.28, −$0.60]", detail: "per $100 notional" },
      ],
      verdict:
        "FALSIFIED (lab FAIL). n=556 low-vol-regime quoting. After-fee 95% CI [−$1.28, −$0.60] per $100. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-quoting-onesided-lag-idle",
      title: kalshiOnesided.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiOnesided.pr_url,
      prLabel: "bfi-kalshi-mm#10",
      status: "falsified",
      hypothesis: kalshiOnesided.hypothesis,
      holdout: "Paper tape n=556; second holdout sealed. Idle after lagged one-sided fill_kind. Distinct from toxicity and low-vol FAILs.",
      n: kalshiOnesided.n,
      registrationHash: `sha256:${kalshiOnesided.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−$1.06 / $100", detail: "lab verdict FAIL" },
        { label: "n / n_target", value: "556 / 400", detail: "n met; CI entirely negative" },
        { label: "95% CI after fees", value: "[−$1.59, −$0.62]", detail: "per $100 notional" },
      ],
      verdict:
        "FALSIFIED (lab FAIL). n=556 onesided-lag-idle quoting. After-fee 95% CI [−$1.59, −$0.62] per $100. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-regime-conditional-var",
      title: regimeVar.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/13",
      prLabel: "bfi-finance-lab#13",
      status: "open",
      hypothesis: regimeVar.hypothesis,
      holdout: "High-vol days on origins 1–108; origin 109 frozen. Source: ECB statistics.",
      n: regimeVar.result.n,
      registrationHash: `sha256:${regimeVar.spec_hash}`,
      metrics: [
        {
          label: "Student-t EWMA 99% high-vol",
          value: `${regimeVar.result.student_t_ewma_99_high_vol_adequate_pairs}/6 pairs`,
          detail: "pre-registered ≥4/6 gate",
        },
        { label: "Pooled n", value: "5,953", detail: "EURGBP and EURAUD fail Kupiec" },
        { label: "Origin 109", value: "untouched", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of regime VaR on 4/6 pairs. EURGBP and EURAUD fail. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-eurchf-snb-garch",
      title: snbGarch.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/13",
      prLabel: "bfi-finance-lab#13",
      status: "falsified",
      hypothesis: snbGarch.hypothesis,
      holdout: "EURCHF origins 1–108; origin 109 frozen. Source: ECB statistics.",
      n: snbGarch.result.n,
      registrationHash: `sha256:${snbGarch.spec_hash}`,
      metrics: [
        { label: "Exceptions", value: String(snbGarch.result.exceptions), detail: "68 expected at 99%" },
        { label: "Kupiec / CC", value: "p=0 / p=0", detail: "Z2 p=0.000918" },
        { label: "Dummy scale", value: "δ=0", detail: "collapsed to plain GARCH Student-t" },
      ],
      verdict:
        "FALSIFIED. EURCHF SNB-dummy GARCH over-rejects (122 exceptions). Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-rs",
      title: harRs.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/13",
      prLabel: "bfi-finance-lab#13",
      status: "open",
      hypothesis: harRs.hypothesis,
      holdout: "Six ECB euro pairs, pooled n=40,824; origin 109 frozen. Source: ECB statistics.",
      n: harRs.result.n,
      registrationHash: `sha256:${harRs.spec_hash}`,
      metrics: [
        { label: "HAR-RS MCS inclusion", value: "4/6 pairs", detail: "pre-registered MCS-inclusion gate" },
        { label: "HAR-RS QLIKE", value: String(harRs.result.har_rs_qlike), detail: "worse than HAR-RV" },
        { label: "HAR-RV QLIKE", value: String(harRs.result.har_rv_qlike), detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of MCS-inclusion only. HAR-RS did not beat HAR-RV (QLIKE 71.26 vs −9.51). Evidence advancement denied. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-maker-spread-n556",
      title: kalshiN556.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiN556.pr_url,
      prLabel: "bfi-kalshi-mm#7",
      status: "open",
      hypothesis: kalshiN556.hypothesis,
      holdout: "Primary n_holdout=328 plus next-open 228; second holdout Nov 10–24 UTC sealed",
      n: kalshiN556.n,
      registrationHash: `sha256:${kalshiN556.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−$1.44 / $100", detail: "confirmatory tape" },
        { label: "n / n_target", value: "556 / 400", detail: "n_holdout 328; next-open 228" },
        { label: "95% CI after fees", value: "[−$2.04, −$0.94]", detail: "per $100 notional" },
      ],
      verdict:
        "UNSCORED. n=556 confirmatory tape. After-fee 95% CI [−$2.04, −$0.94] per $100. Second holdout sealed. Not a confirmatory claim. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-shock-reversal",
      title: shockReversal.name,
      lab: "bfi-arbitrage",
      prUrl: shockReversal.pr_url,
      prLabel: "bfi-arbitrage#29",
      status: "falsified",
      hypothesis: shockReversal.name,
      holdout:
        "2026-11-24 → 2026-12-10 UTC; n=200 / 200. Second holdout sealed. Shared cost model from bfi-arbitrage#27 has no confirmed after-fee edge.",
      n: shockReversal.n,
      registrationHash: `sha256:${shockReversal.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: signedUsd(shockReversal.effect), detail: "per 100 contracts" },
        { label: "n / n_target", value: "200 / 200", detail: "n met; CI crosses zero" },
        { label: "95% CI", value: formatUsdCi(shockReversal.ci), detail: "crosses zero" },
      ],
      verdict:
        "FALSIFIED. n=200. Mean +$2.07 / 100. CI [−$3.54, +$8.46]. Cost model #27 reports no confirmed after-fee edge. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-momentum-category",
      title: momentumCategory.name,
      lab: "bfi-arbitrage",
      prUrl: momentumCategory.pr_url,
      prLabel: "bfi-arbitrage#26",
      status: "falsified",
      hypothesis: momentumCategory.name,
      holdout: "2026-11-24 → 2026-12-10 UTC; second holdout sealed",
      n: momentumCategory.n,
      registrationHash: `sha256:${momentumCategory.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: signedUsd(momentumCategory.effect), detail: "per 100 contracts" },
        { label: "n / n_target", value: "6 / 200", detail: "FAIL-N; below frozen n_target" },
        { label: "95% CI", value: formatUsdCi(momentumCategory.ci), detail: "n too small to score" },
      ],
      verdict:
        "FAIL-N. n=6 missed the frozen n_target=200. Mean +$14.68 / 100. Not a trading edge.",
    }),
    hypothesis({
      id: "pm-btc15m-overreaction",
      title: overreaction.name,
      lab: "bfi-arbitrage",
      prUrl: overreaction.pr_url,
      prLabel: "bfi-arbitrage#26",
      status: "falsified",
      hypothesis: overreaction.name,
      holdout: "Primary 2026-11-24 → 2026-12-10 UTC; second holdout unsealed",
      n: overreaction.n,
      registrationHash: `sha256:${overreaction.freeze_hash}`,
      metrics: [
        { label: "Primary after-fee EV", value: signedUsd(overreaction.effect), detail: `n=${overreaction.n}` },
        { label: "Primary 95% CI", value: formatUsdCi(overreaction.ci), detail: "entirely positive" },
        {
          label: "Second holdout",
          value: signedUsd(overreaction.effect_second),
          detail: `n=${overreaction.n_second}; CI ${formatUsdCi(overreaction.ci_second)}`,
        },
      ],
      verdict:
        "FALSIFIED. Primary CI was entirely positive; second holdout mean −$5.87 / 100, CI [−$11.55, −$0.16]. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-near-res-time-decay",
      title: timeDecay.name,
      lab: "bfi-arbitrage",
      prUrl: timeDecay.pr_url,
      prLabel: "bfi-arbitrage#36",
      status: "falsified",
      hypothesis: timeDecay.name,
      holdout: "2026-11-24 → 2026-12-10 UTC; n=200 / 200. Second holdout sealed.",
      n: timeDecay.n,
      registrationHash: `sha256:${timeDecay.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: signedUsd(timeDecay.effect), detail: "per 100 contracts" },
        { label: "n / n_target", value: "200 / 200", detail: "n met; CI crosses zero" },
        { label: "95% CI", value: formatUsdCi(timeDecay.ci), detail: "not entirely positive" },
      ],
      verdict:
        "FALSIFIED. n=200 / 200. Mean +$2.75 / 100. CI [−$1.09, +$6.17]. Second holdout stayed sealed. Not a trading edge.",
    }),
    hypothesis({
      id: "pm-btc15m-spot-oracle-late",
      title: oracleLate.name,
      lab: "bfi-arbitrage",
      prUrl: oracleLate.pr_url,
      prLabel: "bfi-arbitrage#37",
      status: "falsified",
      hypothesis: oracleLate.name,
      holdout: "2026-11-24 → 2026-12-10 UTC; second holdout sealed",
      n: oracleLate.n,
      registrationHash: `sha256:${oracleLate.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: signedUsd(oracleLate.effect), detail: "per 100 contracts" },
        { label: "n / n_target", value: "22 / 200", detail: "FAIL-N; below frozen n_target" },
        { label: "95% CI", value: formatUsdCi(oracleLate.ci), detail: "crosses zero" },
      ],
      verdict:
        "FAIL-N. n=22 missed the frozen n_target=200. Mean +$13.43 / 100. CI [−$8.70, +$33.67]. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-heavy-tail-var",
      title: heavyTail.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/12",
      prLabel: "bfi-finance-lab#12",
      status: "falsified",
      hypothesis: heavyTail.hypothesis,
      holdout: "Pooled outer-fold n=40,824; origin 109 of each pair remained closed. Source: ECB statistics.",
      n: heavyTail.result.n,
      registrationHash: `sha256:${heavyTail.spec_hash}`,
      metrics: [
        {
          label: "Student-t EWMA 99%",
          value: `${heavyTail.result.student_t_ewma_99_adequate_pairs}/6 pairs`,
          detail: "adequate pairs; gate was ≥4/6",
        },
        {
          label: "FHS EWMA 99%",
          value: `${heavyTail.result.fhs_ewma_99_adequate_pairs}/6 pairs`,
          detail: "filtered historical simulation",
        },
        {
          label: "Gaussian EWMA 99%",
          value: `${heavyTail.result.gaussian_ewma_99_adequate_pairs}/6 pairs`,
          detail: "Round 5 falsification",
        },
      ],
      verdict:
        "FALSIFIED. Student-t 3/6, FHS 1/6, Gaussian 0/6. Neither candidate reaches ≥4/6. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-x-usd-spillover",
      title: harX.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/12",
      prLabel: "bfi-finance-lab#12",
      status: "open",
      hypothesis: harX.hypothesis,
      holdout: "Five non-USD ECB euro pairs, pooled n=34,020; origin 109 frozen. EURUSD is the spillover leg. Source: ECB statistics.",
      n: harX.result.n,
      registrationHash: `sha256:${harX.spec_hash}`,
      metrics: [
        { label: "HAR-X MCS inclusion", value: "4/5 pairs", detail: "pre-registered MCS-inclusion gate" },
        { label: "HAR-X QLIKE", value: String(harX.result.har_x_qlike), detail: "worse than own HAR" },
        { label: "Own HAR QLIKE", value: String(harX.result.har_rv_qlike), detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of MCS-inclusion only. HAR-X pooled QLIKE is worse than own HAR. Evidence advancement denied. Not a trading edge.",
    }),
    hypothesis({
      id: "hl-funding-carry",
      title: fundingCarry.name,
      lab: "bfi-arbitrage",
      prUrl: fundingCarry.pr_url,
      prLabel: "bfi-arbitrage#24",
      status: "falsified",
      hypothesis:
        "A paper delta-neutral Hyperliquid funding-carry that pays published taker+taker plus Binance.US spot-hedge fees has strictly positive mean after-fee EV in bps of notional on the frozen primary holdout.",
      holdout: "2026-09-01 → 2026-11-10 UTC; paper-only public fundingHistory; second holdout sealed",
      n: fundingCarry.n,
      registrationHash: `sha256:${fundingCarry.freeze_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−12.50 bps", detail: "bps of notional" },
        { label: "n / n_target", value: "16 / 200", detail: "FAIL-N; below frozen n_target" },
        { label: "95% CI", value: "[−12.76, −12.09] bps", detail: "0/16 episodes positive" },
      ],
      verdict:
        "FAIL-N. n=16 missed the frozen n_target=200. Mean −12.50 bps. Not a rerun of AVAX/LINK. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-maker-spread",
      title: "Kalshi maker spread capture",
      lab: "bfi-arbitrage",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/16",
      prLabel: "bfi-arbitrage#16",
      status: "falsified",
      hypothesis: makerSpec.hypothesis,
      holdout: "15-minute windows ending in [2026-10-01, 2026-11-10) UTC; second holdout sealed",
      n: makerSnap.n_holdout,
      registrationHash: `sha256:${makerSnap.spec_hash}`,
      metrics: [
        {
          label: "Mean after-fee EV",
          value: signedBps(makerSnap.holdout.holdout_mean_net_bps),
          detail: `${signedUsd(makerSnap.holdout.holdout_mean_net_usd)} / 100 contracts`,
        },
        {
          label: "Bootstrap 95% CI",
          value: `[${signedUsd(makerSnap.holdout.holdout_mean_net_usd_ci_low)}, ${signedUsd(makerSnap.holdout.holdout_mean_net_usd_ci_high)}]`,
          detail: "primary CI lo < 0",
        },
        {
          label: "Two-sided locks",
          value: pct(makerSnap.holdout.holdout_two_sided_share),
          detail: `one-sided pickoffs ${pct(makerSnap.holdout.holdout_one_sided_share, 1)}`,
        },
      ],
      verdict:
        "FALSIFIED. n=327 missed the frozen 400 gate. Mean after-fee EV −111 bps. Second holdout was not opened. Do not promote.",
    }),
    hypothesis({
      id: "fx-realized-vol",
      title: "FX realized-vol walk-forward",
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/10",
      prLabel: "bfi-finance-lab#10",
      status: "falsified",
      hypothesis:
        "HAR-RV has lower QLIKE than GARCH(1,1), EWMA λ=0.94, and naive last RV on a leakage-safe ECB daily realized-variance walk-forward, with a robust pair-level Model Confidence Set.",
      holdout: "Pooled outer-fold n=40,824; origin 109 of each pair remained closed",
      n: fxRv.run_summary.pooled_n_obs,
      registrationHash: null,
      metrics: [
        { label: "HAR-RV QLIKE", value: String(fxRv.run_summary.pooled_har_rv_qlike), detail: "primary candidate" },
        { label: "EWMA QLIKE", value: String(fxRv.run_summary.pooled_ewma_qlike), detail: "only model in pair-count MCS" },
        { label: "Naive last RV QLIKE", value: String(fxRv.run_summary.pooled_naive_qlike), detail: "Source: ECB statistics" },
      ],
      verdict:
        "FALSIFIED as a robust finding. Pair-count QLIKE MCS (α=0.10) includes EWMA only. HAR-RV’s pooled lead is a EURCHF composition effect. No robust winner. Not a trading signal.",
    }),
    hypothesis({
      id: "fade-the-favorite",
      title: "Fade-the-favorite calibration",
      lab: "bfi-arbitrage",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/10",
      prLabel: "bfi-arbitrage#10",
      status: "falsified",
      hypothesis: calibSpec.hypothesis,
      holdout: "Settled binaries with close_time in [2026-09-01, 2026-11-24) UTC",
      n: calibSnap.n_holdout,
      registrationHash: `sha256:${calibSnap.spec_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−706 bps", detail: "−$7.06 / 100 contracts" },
        { label: "ECE", value: "0.089", detail: "exceeds 0.03 miscalibration gate" },
        { label: "Bootstrap 95% CI", value: "entirely below zero", detail: "do not promote" },
      ],
      verdict: "FALSIFIED. Miscalibration exists, but fade-the-favorite loses after fees. Do not promote.",
    }),
    hypothesis({
      id: "pm-spot-lead-lag",
      title: "Polymarket → BTC spot lead/lag",
      lab: "bfi-arbitrage",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/13",
      prLabel: "bfi-arbitrage#13",
      status: "falsified",
      hypothesis: leadSpec.hypothesis,
      holdout: "Polymarket BTC 15m windows ending in [2026-10-01, 2026-11-24) UTC",
      n: leadSnap.n_holdout,
      registrationHash: `sha256:${leadSnap.spec_hash}`,
      metrics: [
        { label: "Mean after-fee EV", value: "−20.01 bps", detail: "bootstrap 95% CI [−20.88, −19.16]" },
        { label: "Gross mean", value: "−0.01 bps", detail: "before taker fees" },
        { label: "Walk-forward halves", value: "both lose", detail: "do not revive fade-the-favorite" },
      ],
      verdict: "FALSIFIED. Prediction-market lead/lag does not beat costs on this holdout. Do not promote.",
    }),
    hypothesis({
      id: "fx-reversal-vs-random-walk",
      title: "5-day FX reversal vs random walk",
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/9",
      prLabel: "bfi-finance-lab#9",
      status: "falsified",
      hypothesis:
        "A 5-day reversal of trailing ECB close returns (with a turn-of-month overlay) has lower after-cost MAE than a zero random walk on frozen-holdout FX majors.",
      holdout: "Pooled outer-fold n=40,824; origin 109 of each pair remained closed",
      n: fxRev.run_summary.pooled_n_obs,
      registrationHash: null,
      metrics: [
        {
          label: "5-day reversal cost-adj MAE",
          value: String(fxRev.run_summary.pooled_reversal_5d_cost_adjusted_mae),
          detail: "1 bp charge",
        },
        {
          label: "Random walk MAE",
          value: String(fxRev.run_summary.pooled_random_walk_mae),
          detail: "lower is better",
        },
        {
          label: "Turn-of-month cost-adj MAE",
          value: String(fxRev.run_summary.pooled_turn_of_month_cost_adjusted_mae),
          detail: "still worse than random walk",
        },
      ],
      verdict:
        "FALSIFIED. After a 1 bp charge, every candidate is worse than random walk on every pair. Not a trading signal.",
    }),
    hypothesis({
      id: "ecb-usd-major-walk-forward",
      title: "ECB USD-major next-day return walk-forward",
      lab: "bowers-frontier-institute",
      prUrl: "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/6",
      prLabel: "bowers-frontier-institute#6",
      status: "falsified",
      hypothesis:
        "A leakage-safe expanding-window RandomForest on ECB-derived USD majors forecasts next-day returns with usable directional skill.",
      holdout: "Frozen last 2 years 2024-11-04 to 2026-11-03; OOS 2002-02-01 to 2024-11-01",
      n: ecb.run_summary.pooled_n_obs,
      registrationHash: null,
      metrics: [
        { label: "Walk-forward OOS direction", value: "50.2%", detail: "MAE 0.00477, R² −0.05, 40,796 rows" },
        { label: "Frozen holdout direction", value: "48.8%", detail: "MAE 0.00368, R² −0.05, 3,570 rows" },
        { label: "Pairs / window", value: "7 pairs, 1999–2026", detail: "Source: ECB statistics" },
      ],
      verdict:
        "FALSIFIED as a directional edge. Near-50% direction and negative R² mean this baseline has no usable daily skill. Paper/research only; not P&L.",
    }),
  ],
};

validateRegistry(registry, schema);

const serialized = `${JSON.stringify(registry, null, 2)}\n`;
if (check) {
  const existing = await readFile(outPath, "utf8");
  if (existing !== serialized) {
    throw new Error("data/research/hypotheses.json is out of date. Run: node scripts/build-research-registry.mjs");
  }
  console.log(`Research registry check passed (${registry.hypotheses.length} hypotheses).`);
} else {
  await writeFile(outPath, serialized);
  console.log(`Wrote ${outPath} (${registry.hypotheses.length} hypotheses).`);
}

async function readJson(relativePath) {
  return JSON.parse(await readFile(join(vendorRoot, relativePath), "utf8"));
}

function hypothesis(fields) {
  return attachLineage(fields);
}

function assertPin(doc) {
  if (!doc.noLiveFetchAtRuntime || !doc.paperResearchOnly) {
    throw new Error("PIN.json must forbid live fetch and stay paper-only.");
  }
  const labs = new Set((doc.sources ?? []).map((source) => source.lab));
  if (
    !labs.has("bfi-arbitrage") ||
    !labs.has("bfi-finance-lab") ||
    !labs.has("hodge-research") ||
    !labs.has("bfi-kalshi-mm") ||
    !labs.has("bfi-finance-agents")
  ) {
    throw new Error("PIN.json must name pinned arb, finance, Hodge, Kalshi, and SOGLIA lab SHAs.");
  }
}

function assertPaper(doc) {
  if (doc.paper_only !== true || doc.live_orders !== false) {
    throw new Error("Arb registry file must be paper-only with live_orders false.");
  }
}

function signedUsd(n) {
  const sign = n < 0 ? "−" : "";
  return `${sign}$${Math.abs(n).toFixed(2)}`;
}

function formatUsdCi(ci) {
  if (!Array.isArray(ci) || ci.length !== 2 || ci[0] == null || ci[1] == null) {
    return "—";
  }
  return `[${signedUsd(ci[0])}, ${signedUsd(ci[1])}]`;
}

function signedBps(n) {
  const rounded = Math.round(n);
  const sign = rounded < 0 ? "−" : "";
  return `${sign}${Math.abs(rounded)} bps`;
}

function pct(n, digits = 2) {
  return `${(n * 100).toFixed(digits)}%`;
}

function validateRegistry(doc, schemaDoc) {
  for (const key of schemaDoc.required) {
    if (!(key in doc)) {
      throw new Error(`Registry is missing required schema field ${key}.`);
    }
  }
  for (const [key, spec] of Object.entries(schemaDoc.properties)) {
    if (spec.const !== undefined && doc[key] !== spec.const) {
      throw new Error(`Registry ${key} must equal ${spec.const}.`);
    }
  }
  const required = schemaDoc.properties.hypotheses.items.required;
  if (!doc.paperResearchOnly || !doc.noLiveFetchAtRuntime) {
    throw new Error("Canonical registry must be paper-only with no live fetch.");
  }
  if (!Array.isArray(doc.hypotheses) || doc.hypotheses.length < 36) {
    throw new Error("Canonical registry must include Hodge #42, finance #18, Arb #38, and Kalshi #10.");
  }
  const ids = new Set();
  for (const item of doc.hypotheses) {
    for (const key of required) {
      if (item[key] == null || item[key] === "") {
        throw new Error(`Hypothesis ${item.id ?? "?"} is missing ${key}.`);
      }
    }
    if (!["falsified", "open"].includes(item.status)) {
      throw new Error(`Hypothesis ${item.id} has invalid status.`);
    }
    if (!Number.isFinite(item.n) || item.n <= 0) {
      throw new Error(`Hypothesis ${item.id} has invalid n.`);
    }
    if (!Array.isArray(item.metrics) || item.metrics.length < 1) {
      throw new Error(`Hypothesis ${item.id} has no metrics.`);
    }
    if (ids.has(item.id)) {
      throw new Error(`Duplicate hypothesis id ${item.id}.`);
    }
    ids.add(item.id);
  }
  if (!ids.has("kalshi-maker-spread") || !ids.has("fx-realized-vol")) {
    throw new Error("Canonical registry is missing the latest maker-spread or FX RV holdout.");
  }
  if (!ids.has("hodge-picard-bound") || !ids.has("fx-heavy-tail-var") || !ids.has("hl-funding-carry")) {
    throw new Error("Canonical registry is missing Hodge Picard, Round 5 heavy-tail, or funding-carry.");
  }
  if (
    !ids.has("fx-regime-conditional-var") ||
    !ids.has("fx-eurchf-snb-garch") ||
    !ids.has("fx-har-rs") ||
    !ids.has("kalshi-maker-spread-n556")
  ) {
    throw new Error("Canonical registry is missing Round 6 regime VaR, SNB GARCH, HAR-RS, or Kalshi n=556.");
  }
  if (
    !ids.has("hodge-end-hdg") ||
    !ids.has("fx-har-rs-v2") ||
    !ids.has("fx-regime-var-nu-12") ||
    !ids.has("fx-eurchf-evt-pot") ||
    !ids.has("kalshi-inventory-quoting") ||
    !ids.has("kalshi-near-res-time-decay") ||
    !ids.has("pm-btc15m-spot-oracle-late")
  ) {
    throw new Error("Canonical registry is missing Hodge #41, finance #14, Arb Round 6, or Kalshi #8.");
  }
  if (
    !ids.has("hodge-fivefold-123") ||
    !ids.has("hodge-fermat-404") ||
    !ids.has("hodge-hc-604-weil") ||
    !ids.has("fx-eurchf-garch-evt") ||
    !ids.has("fx-har-weekend-gap") ||
    !ids.has("fx-har-common-factor") ||
    !ids.has("kalshi-quoting-toxicity") ||
    !ids.has("kalshi-quoting-lowvol")
  ) {
    throw new Error("Canonical registry is missing Hodge #42, finance #15, or Kalshi #9.");
  }
  if (
    !ids.has("fx-eurchf-garch-evt-robustness") ||
    !ids.has("fx-har-pca-factor") ||
    !ids.has("fx-pit-phase144") ||
    !ids.has("kalshi-quoting-onesided-lag-idle")
  ) {
    throw new Error("Canonical registry is missing finance #16/#17/#18 or Kalshi #10.");
  }
  if (
    !ids.has("fx-vrp-dispersion-proxy") ||
    !ids.has("fx-phase144-prospective-lock") ||
    !ids.has("fx-garch-evt-other-five") ||
    !ids.has("fx-har-shrink-factor") ||
    !ids.has("fx-rounds-1-10-holm-bh-ledger") ||
    !ids.has("hodge-iter-605-product-formula") ||
    !ids.has("hodge-iter-606-nonsplit-weil") ||
    !ids.has("hodge-iter-607-mt-decomposition")
  ) {
    throw new Error("Canonical registry is missing finance #19–#23 or Hodge #57/#58/#61.");
  }
  if (
    !ids.has("fx-garch-evt-xi-bound") ||
    !ids.has("fx-vrp-robust-placebo") ||
    !ids.has("hodge-iter-608-k3-mt-kummer")
  ) {
    throw new Error("Canonical registry is missing finance #24/#25 or Hodge #64.");
  }
  if (
    !ids.has("fx-vrp-oos-spa") ||
    !ids.has("fx-vrp-idiosyncratic-resid") ||
    !ids.has("fx-romano-wolf-ledger") ||
    !ids.has("fx-phase147-academic-suite") ||
    !ids.has("hodge-iter-609-schoen-qsqrt3") ||
    !ids.has("hodge-iter-610-remaining-weil")
  ) {
    throw new Error("Canonical registry is missing finance #27–#30 or Hodge #66/#67.");
  }
  if (
    !ids.has("fx-rw-block-sensitivity") ||
    !ids.has("fx-vrp-semivariance-asymm") ||
    !ids.has("fx-phase148-academic-rw") ||
    !ids.has("fx-phase149-ewma-decomp") ||
    !ids.has("fx-phase150-grand-joint") ||
    !ids.has("hodge-iter-611-van-geemen") ||
    !ids.has("arb-holm-bh-dsr-ledger") ||
    !ids.has("arb-power-audit-n2854") ||
    !ids.has("kalshi-quoting-paired-flatten")
  ) {
    throw new Error("Canonical registry is missing finance #31/#32/#34/#35, Hodge #69, Arb #39/#40, or Kalshi #11.");
  }
  if (
    !ids.has("fx-eurchf-ortho-lowvol-diag") ||
    !ids.has("fx-phase151-utility-frontier") ||
    !ids.has("fx-c10-joint-power-mde") ||
    !ids.has("hodge-iter-612-type13") ||
    !ids.has("soglia-fx-size-cal") ||
    !ids.has("arb-late-oracle-family") ||
    !ids.has("kalshi-regime-archetype")
  ) {
    throw new Error("Canonical registry is missing finance #36/#37, Hodge #71, SOGLIA #6/#7, Arb #41–#43, or Kalshi #12.");
  }
}
