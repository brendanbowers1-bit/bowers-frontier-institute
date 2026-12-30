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
const arbFundingMonitor = await readJson("bfi-arbitrage/round11-btc-funding-monitor.json");
const arbEthSolMonitor = await readJson("bfi-arbitrage/round12-eth-sol-funding-monitor.json");
const arbComplementReplay = await readJson("bfi-arbitrage/round12-complement-n80-replay.json");
const arbClosedWindow = await readJson("bfi-arbitrage/round13-complement-closed-window.json");
const arbCarryBasis = await readJson("bfi-arbitrage/round13-carry-basis.json");
const arbCarryLookback = await readJson("bfi-arbitrage/round14-carry-lookback.json");
const arbRate10x = await readJson("bfi-arbitrage/round14-rate10x-retired.json");
const kalshiPairedFlatten = await readJson("bfi-kalshi-mm/quoting-paired-flatten-n556.json");
const kalshiRegime = await readJson("bfi-kalshi-mm/regime-archetype-n556.json");
const kalshiTimestamp = await readJson("bfi-kalshi-mm/quoting-intra-window-timestamp-n556.json");
const kalshiScanner = await readJson("bfi-kalshi-mm/structural-scanner-census.json");
const kalshiSubset = await readJson("bfi-kalshi-mm/subset-select-bucket-grid.json");
const kalshiImmediateCross = await readJson("bfi-kalshi-mm/quoting-immediate-cross-n2016.json");
const kalshiNoArbFrontier = await readJson("bfi-kalshi-mm/round18-no-arb-frontier.json");
const kalshiNearMissEvent = await readJson("bfi-kalshi-mm/round19-near-miss-event.json");
const kalshiMakerFillSim = await readJson("bfi-kalshi-mm/round20-maker-fill-sim.json");
const kalshiMatchedBinary = await readJson("bfi-kalshi-mm/round22-matched-binary.json");
const sogliaAudit = await readJson("bfi-finance-agents/round6-soglia-fx-audit.json");
const sogliaSize = await readJson("bfi-finance-agents/round7-soglia-fx-size.json");
const sogliaRegime = await readJson("bfi-finance-agents/round8-soglia-regime-sign.json");
const sogliaXsection = await readJson("bfi-finance-agents/round9-soglia-xsection.json");
const sogliaMcs = await readJson("bfi-finance-agents/round10-soglia-mcs.json");
const sogliaGarch = await readJson("bfi-finance-agents/round11-soglia-garch-holdout.json");
const sogliaDynTail = await readJson("bfi-finance-agents/round12-soglia-dyn-tail.json");
const sogliaMedianFhs = await readJson("bfi-finance-agents/round13-soglia-median-fhs.json");
const sogliaLocCc = await readJson("bfi-finance-agents/round14-soglia-loc-cc.json");
const eurchfOrthoRobustDoc = await readJson("bfi-finance-lab/round15-eurchf-ortho-robust.json");
const phase153Doc = await readJson("bfi-finance-lab/round18-phase153.json");
const phase154Doc = await readJson("bfi-finance-lab/round19-phase154.json");
const phase155Doc = await readJson("bfi-finance-lab/round20-phase155.json");
const phase156Doc = await readJson("bfi-finance-lab/round21-phase156.json");
const phase157Doc = await readJson("bfi-finance-lab/round22-phase157.json");
const eurchfFlipDoc = await readJson("bfi-finance-lab/round16-eurchf-flip-decomp.json");
const phase158Doc = await readJson("bfi-finance-lab/round23-phase158.json");
const phase159Doc = await readJson("bfi-finance-lab/round24-phase159.json");
const phase160Doc = await readJson("bfi-finance-lab/round25-phase160.json");
const phase161Doc = await readJson("bfi-finance-lab/round26-phase161.json");
const ratedispG10Doc = await readJson("bfi-finance-lab/round17-ratedisp-g10.json");
const phase162Doc = await readJson("bfi-finance-lab/round27-phase162.json");
const audlooDistutilDoc = await readJson("bfi-finance-lab/round18-audloo-distutil.json");
const phase163Doc = await readJson("bfi-finance-lab/round28-phase163.json");
const crpsMadSovDoc = await readJson("bfi-finance-lab/round19-crps-mad-sov.json");
const hodge605 = await readJson("hodge-research/iter-605-regression.json");
const hodge606 = await readJson("hodge-research/iter-606-nonsplit.json");
const hodge607 = await readJson("hodge-research/iter-607-mt-decomposition.json");
const hodge608 = await readJson("hodge-research/iter-608-k3-mt-kummer.json");
const hodge609 = await readJson("hodge-research/iter-609-schoen-qsqrt3.json");
const hodge610 = await readJson("hodge-research/iter-610-remaining-weil.json");
const hodge611 = await readJson("hodge-research/iter-611-van-geemen.json");
const hodge612 = await readJson("hodge-research/iter-612-type13.json");
const hodge613 = await readJson("hodge-research/iter-613-type13-cm.json");
const hodge614 = await readJson("hodge-research/iter-614-remaining-mt.json");
const hodge615 = await readJson("hodge-research/iter-615-weierstrass.json");
const hodge616 = await readJson("hodge-research/iter-616-lmhs.json");
const hodge617 = await readJson("hodge-research/iter-617-lefschetz.json");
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
const sogliaRegimeRow = sogliaRegime.hypotheses.find((item) => item.id === "soglia-fx-regime-sign-v1");
const sogliaXsectionRow = sogliaXsection.hypotheses.find((item) => item.id === "soglia-fx-xsection-rv20-v1");
const orthoRobustRow = eurchfOrthoRobustDoc.hypotheses.find((item) => item.id === "fx-eurchf-ortho-robust-v1");
const baiperronRow = eurchfOrthoRobustDoc.hypotheses.find((item) => item.id === "fx-rw-baiperron-rolling-v1");
const harCsRow = eurchfOrthoRobustDoc.hypotheses.find((item) => item.id === "fx-har-slope-cs-resid-v1");
const c11CostRow = phase153Doc.hypotheses.find((item) => item.id === "fx-c11-cost-robust-v1");
const phase153Row = phase153Doc.hypotheses.find((item) => item.id === "fx-phase153-academic-ledger-v1");
const rateGapRow = phase154Doc.hypotheses.find((item) => item.id === "fx-c11-rate-gap-closed-v1");
const realizedSkewRow = phase154Doc.hypotheses.find((item) => item.id === "fx-rr-realized-skew-v1");
const lsvRow = phase155Doc.hypotheses.find((item) => item.id === "fx-lsv-forward-premium-slope-v1");
const metaAkRow = phase155Doc.hypotheses.find((item) => item.id === "fx-phase155-meta-ak-v1");
const phase156Row = phase156Doc.hypotheses.find((item) => item.id === "fx-phase156-decompose-meta-v1");
const phase157Row = phase157Doc.hypotheses.find((item) => item.id === "fx-phase157-2027-prereg-v1");
const flipRow = eurchfFlipDoc.hypotheses.find((item) => item.id === "fx-eurchf-flip-decomp-v1");
const lowvolRow = eurchfFlipDoc.hypotheses.find((item) => item.id === "fx-lowvol-rate-disp-v1");
const tarLstarRow = eurchfFlipDoc.hypotheses.find((item) => item.id === "fx-harx-tar-lstar-v1");
const hashChainRow = eurchfFlipDoc.hypotheses.find((item) => item.id === "fx-hash-chain-provenance-v1");
const latexRow = phase158Doc.hypotheses.find((item) => item.id === "fx-phase158-latex-manuscript-v1");
const replicationRow = phase158Doc.hypotheses.find((item) => item.id === "fx-phase158-replication-package-v1");
const referee2Row = phase158Doc.hypotheses.find((item) => item.id === "fx-phase158-referee2-appendix-v1");
const synthesisRow = phase158Doc.hypotheses.find((item) => item.id === "fx-phase158-crosslab-synthesis-v1");
const c11ReconcileRow = phase159Doc.hypotheses.find((item) => item.id === "fx-phase159-c11-reconcile-v1");
const ewmaRegimeRow = phase160Doc.hypotheses.find((item) => item.id === "fx-ewma-hedge-drag-regime-v1");
const hmlStitchRow = phase160Doc.hypotheses.find((item) => item.id === "fx-hml-fx-stitch-v1");
const sogliaMcsRow = sogliaMcs.hypotheses.find((item) => item.id === "soglia-fx-mcs-median12-v1");
const sogliaGarchRow = sogliaGarch.hypotheses.find((item) => item.id === "soglia-fx-garch-gjr-rv20-v1");
const sogliaCaviarRow = sogliaGarch.hypotheses.find((item) => item.id === "soglia-fx-caviar-harq-v1");
const sogliaVolTargetRow = sogliaGarch.hypotheses.find((item) => item.id === "soglia-fx-vol-targeted-basket-v1");
const sogliaEmHoldoutRow = sogliaGarch.hypotheses.find((item) => item.id === "soglia-fx-em-pre2015-holdout-v1");
const hmlPhase161Row = phase161Doc.hypotheses.find((item) => item.id === "fx-hml-fx-phase161-v1");
const nestedSpanRow = phase161Doc.hypotheses.find((item) => item.id === "fx-hml-fx-nested-span-v1");
const ewmaMechanismRow = phase161Doc.hypotheses.find((item) => item.id === "fx-ewma-mechanism-holm-sign-v1");
const gfcN7Row = phase161Doc.hypotheses.find((item) => item.id === "fx-gfc-n7-not-tested-v1");
const ratedispAblationRow = ratedispG10Doc.hypotheses.find((item) => item.id === "fx-ratedisp-ablation-v1");
const harxG10Row = ratedispG10Doc.hypotheses.find((item) => item.id === "fx-harx-ratedisp-g10-v1");
const harxDistTailRow = ratedispG10Doc.hypotheses.find((item) => item.id === "fx-harx-dist-tail-v1");
const hashChainR17Row = ratedispG10Doc.hypotheses.find((item) => item.id === "fx-hash-chain-provenance-r17-v1");
const sogliaAsCaviarRow = sogliaDynTail.hypotheses.find((item) => item.id === "soglia-fx-as-caviar-v1");
const sogliaVolRaceRow = sogliaDynTail.hypotheses.find((item) => item.id === "soglia-fx-vol-race-v1");
const sogliaTurnoverRow = sogliaDynTail.hypotheses.find((item) => item.id === "soglia-fx-turnover-genuine-null-v1");
const sogliaCrisisRow = sogliaDynTail.hypotheses.find((item) => item.id === "soglia-fx-crisis-invariance-v1");
const pppNestRow = phase162Doc.hypotheses.find((item) => item.id === "fx-ppp-nfci-span-v1");
const ewmaNfciRow = phase162Doc.hypotheses.find((item) => item.id === "fx-ewma-nfci-mechanism-v1");
const lmwDownsideRow = phase162Doc.hypotheses.find((item) => item.id === "fx-lmw-downside-capm-v1");
const baiPerronGfcRow = phase162Doc.hypotheses.find((item) => item.id === "fx-bai-perron-gfc-break-v1");
const audLooRow = audlooDistutilDoc.hypotheses.find((item) => item.id === "fx-aud-loo-robust-disp-v1");
const gbpCwRow = audlooDistutilDoc.hypotheses.find((item) => item.id === "fx-gbpusd-cw-diag-v1");
const harqDistRow = audlooDistutilDoc.hypotheses.find((item) => item.id === "fx-harq-dist-horizon-v1");
const volUtilRow = audlooDistutilDoc.hypotheses.find((item) => item.id === "fx-vol-managed-utility-v1");
const hashChainR18Row = audlooDistutilDoc.hypotheses.find((item) => item.id === "fx-hash-chain-provenance-r18-v1");
const sogliaMedian60Row = sogliaMedianFhs.hypotheses.find((item) => item.id === "soglia-fx-median60-har-v1");
const sogliaGjrFhsRow = sogliaMedianFhs.hypotheses.find((item) => item.id === "soglia-fx-gjr-fhs-msgarch-v1");
const sogliaRv20VolnormRow = sogliaMedianFhs.hypotheses.find((item) => item.id === "soglia-fx-rv20-hml-volnorm-v1");
const lmwFmGmmRow = phase163Doc.hypotheses.find((item) => item.id === "fx-lmw-fm-gmm-v1");
const gfcSplitSpanRow = phase163Doc.hypotheses.find((item) => item.id === "fx-gfc-split-span-v1");
const cipProxyRow = phase163Doc.hypotheses.find((item) => item.id === "fx-cip-proxy-audit-v1");
const crpsRepairRow = crpsMadSovDoc.hypotheses.find((item) => item.id === "fx-crps-placebo-repair-v1");
const robustDispRow = crpsMadSovDoc.hypotheses.find((item) => item.id === "fx-robust-disp-g10-v1");
const teUtilityRow = crpsMadSovDoc.hypotheses.find((item) => item.id === "fx-te-utility-decomp-v1");
const giltSpillRow = crpsMadSovDoc.hypotheses.find((item) => item.id === "fx-gilt-sov-spillover-v1");
const hashChainR19Row = crpsMadSovDoc.hypotheses.find((item) => item.id === "fx-hash-chain-provenance-r19-v1");
const sogliaHorizonRow = sogliaLocCc.hypotheses.find((item) => item.id === "soglia-fx-horizon-median-curve-v1");
const sogliaCaviarCcRow = sogliaLocCc.hypotheses.find((item) => item.id === "soglia-fx-caviar-cc-cluster-v1");
const sogliaVolPersistRow = sogliaLocCc.hypotheses.find((item) => item.id === "soglia-fx-hml-vol-persistence-v1");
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
      id: "fx-eurchf-ortho-robust",
      title: orthoRobustRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/38",
      prLabel: "bfi-finance-lab#38",
      status: "falsified",
      hypothesis: orthoRobustRow.hypothesis,
      holdout: orthoRobustRow.holdout,
      n: orthoRobustRow.result.n,
      registrationHash: overlayHash(orthoRobustRow),
      unmergedStacked: true,
      metrics: [
        { label: "Pairs still fail", value: "4/6", detail: "replay p=0.473549" },
        { label: "USD-only residualization p", value: "0.025365", detail: "train-ex-floor p=0.010246" },
        { label: "SNB floor n", value: "0", detail: "pooled n=13,608" },
      ],
      verdict:
        "FALSIFIED. 4/6 pairs still fail after orthogonality robustness. Unmerged stacked PR #38. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-rw-baiperron-rolling",
      title: baiperronRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/38",
      prLabel: "bfi-finance-lab#38",
      status: "open",
      hypothesis: baiperronRow.hypothesis,
      holdout: baiperronRow.holdout,
      n: baiperronRow.result.n,
      registrationHash: overlayHash(baiperronRow),
      unmergedStacked: true,
      metrics: [
        { label: "Bai–Perron RW", value: "16/16", detail: "PASS of the rolling gate" },
        { label: "n / pair", value: "2,268", detail: "origin 109 frozen" },
        { label: "Confirmed after-fee edge", value: "no", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of Bai–Perron rolling Romano–Wolf 16/16. Unmerged stacked PR #38. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-har-slope-cs-resid",
      title: harCsRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/38",
      prLabel: "bfi-finance-lab#38",
      status: "open",
      hypothesis: harCsRow.hypothesis,
      holdout: harCsRow.holdout,
      n: harCsRow.result.n,
      registrationHash: overlayHash(harCsRow),
      unmergedStacked: true,
      metrics: [
        { label: "Clark–West", value: "5/6", detail: "SPA p=0.0" },
        { label: "Romano–Wolf", value: "5/6", detail: "placebo FPR 0.061977" },
        { label: "Pooled n", value: "13,608", detail: "origin 109 frozen" },
      ],
      verdict:
        "OPEN as a statistical PASS of HAR slope CS residual CW 5/6, SPA p=0, RW 5/6. Unmerged stacked PR #38. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-c11-cost-robust",
      title: c11CostRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/40",
      prLabel: "bfi-finance-lab#40",
      status: "open",
      hypothesis: c11CostRow.hypothesis,
      holdout: c11CostRow.holdout,
      n: c11CostRow.result.n,
      registrationHash: overlayHash(c11CostRow),
      unmergedStacked: true,
      metrics: [
        { label: "Family J RW", value: "1/6", detail: "negative 20bp discovery" },
        { label: "Confirmation 5bp", value: "−0.4633%", detail: "economic negative" },
        { label: "Experiment", value: "PASS", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of an economic-negative C11 cost-robust claim. Family J RW 1/6. Unmerged stacked PR #40. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase153-academic-ledger",
      title: phase153Row.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/40",
      prLabel: "bfi-finance-lab#40",
      status: "open",
      hypothesis: phase153Row.hypothesis,
      holdout: phase153Row.holdout,
      n: phase153Row.result.n,
      registrationHash: overlayHash(phase153Row),
      unmergedStacked: true,
      metrics: [
        { label: "Family J m", value: "6", detail: "Phase 153 ledger" },
        { label: "Romano–Wolf", value: "1/6", detail: "confirmation 5bp −0.4633%" },
        { label: "Confirmed after-fee edge", value: "no", detail: "economic negative" },
      ],
      verdict:
        "OPEN as a published Phase 153 ledger pin. Family J RW 1/6. Unmerged stacked PR #40. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-c11-rate-gap-closed",
      title: rateGapRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/42",
      prLabel: "bfi-finance-lab#42",
      status: "falsified",
      hypothesis: rateGapRow.hypothesis,
      holdout: rateGapRow.holdout,
      n: rateGapRow.result.n,
      registrationHash: overlayHash(rateGapRow),
      unmergedStacked: true,
      metrics: [
        { label: "Family K RW", value: "2/8", detail: "negative 20bp" },
        { label: "Confirmation 5bp", value: "−0.0382%", detail: "rate-gap closed" },
        { label: "Lab verdict", value: "FALSIFIED", detail: "unmerged stacked PR" },
      ],
      verdict:
        "FALSIFIED. C11 rate-gap closed. Family K RW 2/8. Unmerged stacked PR #42. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-rr-realized-skew",
      title: realizedSkewRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/42",
      prLabel: "bfi-finance-lab#42",
      status: "open",
      hypothesis: realizedSkewRow.hypothesis,
      holdout: realizedSkewRow.holdout,
      n: realizedSkewRow.result.n,
      registrationHash: overlayHash(realizedSkewRow),
      unmergedStacked: true,
      metrics: [
        { label: "Family K m", value: "8", detail: "Phase 154" },
        { label: "Romano–Wolf", value: "2/8", detail: "negative 20bp" },
        { label: "Confirmed after-fee edge", value: "no", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of the realized-skew residual gate. Unmerged stacked PR #42. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-lsv-forward-premium-slope",
      title: lsvRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/43",
      prLabel: "bfi-finance-lab#43",
      status: "falsified",
      hypothesis: lsvRow.hypothesis,
      holdout: lsvRow.holdout,
      n: lsvRow.result.n,
      registrationHash: overlayHash(lsvRow),
      unmergedStacked: true,
      metrics: [
        { label: "Family L RW", value: "0/8", detail: "FALSIFIED after costs" },
        { label: "Confirmation 5bp", value: "−2.4535%", detail: "economic claim FALSIFIED" },
        { label: "Replication", value: "PASS", detail: "experiment replicates; claim does not" },
      ],
      verdict:
        "FALSIFIED after costs. Family L confirmation 5bp −2.4535%. Unmerged stacked PR #43. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase155-meta-ak",
      title: metaAkRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/43",
      prLabel: "bfi-finance-lab#43",
      status: "open",
      hypothesis: metaAkRow.hypothesis,
      holdout: metaAkRow.holdout,
      n: metaAkRow.result.n,
      registrationHash: overlayHash(metaAkRow),
      unmergedStacked: true,
      metrics: [
        { label: "Meta A–K m", value: "113", detail: "raw p<0.05 63 vs E[FD]=5.65" },
        { label: "Storey π0", value: "0.371681", detail: "HLZ |t|≥3 42; 6 positive all C11" },
        { label: "Confirmed after-fee edge", value: "no", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a published Phase 155 meta A–K pin. Storey π0=0.371681. Unmerged stacked PR #43. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase156-decompose-meta",
      title: phase156Row.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/44",
      prLabel: "bfi-finance-lab#44",
      status: "open",
      hypothesis: phase156Row.hypothesis,
      holdout: phase156Row.holdout,
      n: phase156Row.result.n,
      registrationHash: overlayHash(phase156Row),
      unmergedStacked: true,
      metrics: [
        { label: "m_eff", value: "26", detail: "50/63 hits duplicates" },
        { label: "De-dup positive m", value: "20", detail: "HLZ positive-mean 0" },
        { label: "Egger without C11", value: "p=0", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a published Phase 156 de-dup pin. m_eff=26. HLZ positive-mean 0. Unmerged stacked PR #44. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase157-2027-prereg",
      title: phase157Row.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/45",
      prLabel: "bfi-finance-lab#45",
      status: "open",
      hypothesis: phase157Row.hypothesis,
      holdout: phase157Row.holdout,
      n: phase157Row.result.n,
      registrationHash: overlayHash(phase157Row),
      unmergedStacked: true,
      metrics: [
        { label: "Status", value: "PRE-REG", detail: "scored_on_2027=false" },
        { label: "Window", value: "2027-01-01 / 2027-12-31", detail: "three sealed claims" },
        { label: "Spec hash", value: "307d0a53a51f…", detail: "not a PASS" },
      ],
      verdict:
        "PRE-REG. Sealed 2027 pre-registration. scored_on_2027=false. Unmerged stacked PR #45. Not a trading edge.",
    }),
    hypothesis({
      id: "hodge-iter-613-type13-cm",
      title: hodge613.title,
      lab: "hodge-research",
      prUrl: hodge613.prUrl,
      prLabel: hodge613.prLabel,
      status: "open",
      hypothesis: hodge613.hypothesis,
      holdout: hodge613.holdout,
      n: hodge613.n,
      registrationHash: `sha256:${hodge613.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "Even-model discs", value: "64 / 4 / 2500", detail: "Q(√−2), Q(i), Q(√−5)" },
        { label: "Hodge numbers", value: "(1, 6, 1)", detail: "K3 type; not Weil type (2,2)" },
        { label: "Unrestricted Hodge", value: "open", detail: "locks 103/123/404/202" },
      ],
      verdict: hodge613.verdict,
    }),
    hypothesis({
      id: "soglia-fx-regime-sign",
      title: sogliaRegimeRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/8",
      prLabel: "bfi-finance-agents#8",
      status: "open",
      hypothesis: sogliaRegimeRow.hypothesis,
      holdout: sogliaRegimeRow.holdout,
      n: sogliaRegimeRow.result.n,
      registrationHash: overlayHash(sogliaRegimeRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm/BH/RW", value: "0 / 0 / 0", detail: "32-hyp regime/sign" },
        { label: "Placebo FPR", value: "0.00 / 0.00", detail: "inside [0.00, 0.20]" },
        { label: "Abs-move genuine_null", value: "24/24", detail: "8 pairs × 2/5/10 bp" },
      ],
      verdict:
        "OPEN as a statistical PASS of the 8-pair regime/sign size audit. Holm/BH/RW 0. Abs-move genuine_null 24/24. Unmerged stacked PR #8. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-xsection-rv20",
      title: sogliaXsectionRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/9",
      prLabel: "bfi-finance-agents#9",
      status: "open",
      hypothesis: sogliaXsectionRow.hypothesis,
      holdout: sogliaXsectionRow.holdout,
      n: sogliaXsectionRow.result.n,
      registrationHash: overlayHash(sogliaXsectionRow),
      unmergedStacked: true,
      metrics: [
        { label: "RV20 HML abs-move", value: "+27.24 bp", detail: "Holm/BH/RW reject; vol clustering" },
        { label: "Family A Holm/BH/RW", value: "1 / 2 / 2", detail: "not a trading book" },
        { label: "Family B ensembles", value: "6 / 10 / 6", detail: "log1p MAE ~0.02" },
      ],
      verdict:
        "OPEN as a statistical PASS of documented RV20 vol clustering, not a trading book. Unmerged stacked PR #9. Not a trading edge.",
    }),
    hypothesis({
      id: "pm-btc-funding-spread-monitor",
      title: arbFundingMonitor.title,
      lab: "bfi-arbitrage",
      prUrl: arbFundingMonitor.pr_url,
      prLabel: "bfi-arbitrage#45",
      status: "open",
      hypothesis: arbFundingMonitor.hypothesis,
      holdout: arbFundingMonitor.holdout.note,
      n: arbFundingMonitor.n,
      registrationHash: overlayHash(arbFundingMonitor),
      unmergedStacked: true,
      metrics: [
        { label: "Hits / n", value: "0 / 169", detail: "7d abs max 9.27%" },
        { label: "Orders placed", value: "0", detail: "flags only; not a scored hyp" },
        { label: "Funding-carry", value: "FAIL-N n=16", detail: "not rerun" },
      ],
      verdict:
        "UNSCORED. Paper monitor 0/169 hits. Not a scored hypothesis. Unmerged stacked PR #45. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-structural-scanner",
      title: kalshiScanner.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiScanner.pr_url,
      prLabel: "bfi-kalshi-mm#13",
      status: "open",
      hypothesis: kalshiScanner.hypothesis,
      holdout: kalshiScanner.holdout.note,
      n: kalshiScanner.n,
      registrationHash: overlayHash(kalshiScanner),
      unmergedStacked: true,
      metrics: [
        { label: "Markets", value: "136,536", detail: "quoted parlays 16,978" },
        { label: "After-fee taker arbs", value: "0", detail: "NO_ARB UNSCORED" },
        { label: "Census hash", value: "ca310e37…d5b5c", detail: "full hash not published" },
      ],
      verdict:
        "UNSCORED. NO_ARB. Not a quoting hyp. Unmerged stacked PR #13. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-subset-select-bucket-grid",
      title: kalshiSubset.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiSubset.pr_url,
      prLabel: "bfi-kalshi-mm#14",
      status: "open",
      hypothesis: kalshiSubset.hypothesis,
      holdout: kalshiSubset.holdout.note,
      n: kalshiSubset.n,
      registrationHash: overlayHash(kalshiSubset),
      unmergedStacked: true,
      metrics: [
        { label: "Cells CI-low ≥55%", value: "0 / 24", detail: "diagnostic, not a fishing PASS" },
        { label: "Best powered completion", value: "50.0%", detail: "[34.3%, 66.7%] vs local BE 56.3%" },
        { label: "Quoting P&L", value: "not looked at", detail: "score_on_this_tape=false" },
      ],
      verdict:
        "UNSCORED. 0/24 subset completion cells. Quoting hyp unscored. Unmerged stacked PR #14. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-eurchf-flip-decomp",
      title: flipRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/46",
      prLabel: "bfi-finance-lab#46",
      status: "open",
      hypothesis: flipRow.hypothesis,
      holdout: flipRow.holdout,
      n: flipRow.result.n,
      registrationHash: overlayHash(flipRow),
      unmergedStacked: true,
      metrics: [
        { label: "Pairs PASS", value: "2/6", detail: "flip decomp" },
        { label: "n / pair", value: "2,268", detail: "pooled 13,608" },
        { label: "Seed", value: "20261222", detail: "paper only" },
      ],
      verdict:
        "OPEN as a statistical PASS of EURCHF 2/6 flip decomp. Unmerged stacked PR #46. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-lowvol-rate-disp",
      title: lowvolRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/46",
      prLabel: "bfi-finance-lab#46",
      status: "open",
      hypothesis: lowvolRow.hypothesis,
      holdout: lowvolRow.holdout,
      n: lowvolRow.result.n,
      registrationHash: overlayHash(lowvolRow),
      unmergedStacked: true,
      metrics: [
        { label: "Romano–Wolf", value: "6/6", detail: "low-vol restoration" },
        { label: "n / pair", value: "2,268", detail: "pooled 13,608" },
        { label: "BIS rate-disp", value: "PASS", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a statistical PASS of BIS rate-dispersion low-vol restoration RW 6/6. Unmerged stacked PR #46. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-harx-tar-lstar",
      title: tarLstarRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/46",
      prLabel: "bfi-finance-lab#46",
      status: "falsified",
      hypothesis: tarLstarRow.hypothesis,
      holdout: tarLstarRow.holdout,
      n: tarLstarRow.result.n,
      registrationHash: overlayHash(tarLstarRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm/BH/RW", value: "0 / 0 / 0", detail: "m=6" },
        { label: "n / pair", value: "2,268", detail: "confirmation" },
        { label: "TAR/LSTAR HAR-X", value: "FALSIFIED", detail: "not a trading edge" },
      ],
      verdict: "FALSIFIED. TAR/LSTAR HAR-X Holm/BH/RW 0/6. Unmerged stacked PR #46. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-hash-chain-provenance",
      title: hashChainRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/46",
      prLabel: "bfi-finance-lab#46",
      status: "open",
      hypothesis: hashChainRow.hypothesis,
      holdout: hashChainRow.holdout,
      n: hashChainRow.result.n,
      registrationHash: overlayHash(hashChainRow),
      unmergedStacked: true,
      metrics: [
        { label: "Hash-chain links", value: "16/16", detail: "provenance CI" },
        { label: "Status", value: "pass", detail: "not a trading edge" },
        { label: "n", value: "16", detail: "paper only" },
      ],
      verdict: "OPEN as a statistical PASS of hash-chain provenance 16/16. Unmerged stacked PR #46. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase158-latex-manuscript",
      title: latexRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/47",
      prLabel: "bfi-finance-lab#47",
      status: "open",
      hypothesis: latexRow.hypothesis,
      holdout: latexRow.holdout,
      n: latexRow.result.n,
      registrationHash: overlayHash(latexRow),
      unmergedStacked: true,
      metrics: [
        { label: "Manifest entries", value: "27", detail: "publication package" },
        { label: "Status", value: "PASS", detail: "not a trading edge" },
        { label: "Locked RW", value: "not re-run", detail: "113 tests" },
      ],
      verdict:
        "OPEN as a PASS of the Phase 158 LaTeX manuscript package. Unmerged stacked PR #47. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase158-replication-package",
      title: replicationRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/47",
      prLabel: "bfi-finance-lab#47",
      status: "open",
      hypothesis: replicationRow.hypothesis,
      holdout: replicationRow.holdout,
      n: replicationRow.result.n,
      registrationHash: overlayHash(replicationRow),
      unmergedStacked: true,
      metrics: [
        { label: "Manifest entries", value: "27", detail: "replication bundle" },
        { label: "Status", value: "PASS", detail: "not a trading edge" },
        { label: "Locked RW", value: "not re-run", detail: "113 tests" },
      ],
      verdict:
        "OPEN as a PASS of the Phase 158 replication bundle. Unmerged stacked PR #47. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase158-referee2-appendix",
      title: referee2Row.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/47",
      prLabel: "bfi-finance-lab#47",
      status: "open",
      hypothesis: referee2Row.hypothesis,
      holdout: referee2Row.holdout,
      n: referee2Row.result.n,
      registrationHash: overlayHash(referee2Row),
      unmergedStacked: true,
      metrics: [
        { label: "Referee-2 appendix", value: "PASS", detail: "publication package" },
        { label: "Locked RW", value: "not re-run", detail: "113 tests" },
        { label: "n", value: "27", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of the Phase 158 referee-2 appendix. Locked 113-test RW is not re-run. Unmerged stacked PR #47. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase158-crosslab-synthesis",
      title: synthesisRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/47",
      prLabel: "bfi-finance-lab#47",
      status: "open",
      hypothesis: synthesisRow.hypothesis,
      holdout: synthesisRow.holdout,
      n: synthesisRow.result.n,
      registrationHash: overlayHash(synthesisRow),
      unmergedStacked: true,
      metrics: [
        { label: "Cross-lab synthesis", value: "PASS", detail: "publication package" },
        { label: "Manifest entries", value: "27", detail: "not a trading edge" },
        { label: "C11", value: "stays FALSIFIED", detail: "not upgraded" },
      ],
      verdict:
        "OPEN as a PASS of the Phase 158 cross-lab synthesis. Unmerged stacked PR #47. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-phase159-c11-reconcile",
      title: c11ReconcileRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/48",
      prLabel: "bfi-finance-lab#48",
      status: "falsified",
      hypothesis: c11ReconcileRow.hypothesis,
      holdout: c11ReconcileRow.holdout,
      n: c11ReconcileRow.result.n,
      registrationHash: overlayHash(c11ReconcileRow),
      unmergedStacked: true,
      metrics: [
        { label: "C11", value: "FALSIFIED", detail: "claim_upgraded=false" },
        { label: "Confirmation HAC p", value: "0.147561", detail: "does not overturn Phase 154" },
        { label: "Pre-2008 RW", value: "1/3", detail: "HML only" },
      ],
      verdict:
        "FALSIFIED. Phase 154 C11 stays FALSIFIED. claim_upgraded=false. Unmerged stacked PR #48. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-ewma-hedge-drag-regime",
      title: ewmaRegimeRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/49",
      prLabel: "bfi-finance-lab#49",
      status: "falsified",
      hypothesis: ewmaRegimeRow.hypothesis,
      holdout: ewmaRegimeRow.holdout,
      n: ewmaRegimeRow.result.n,
      registrationHash: overlayHash(ewmaRegimeRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm", value: "0/3", detail: "sign-flip family" },
        { label: "Regime-conditional", value: "false", detail: "hedge_drag_is_regime_conditional" },
        { label: "claim_upgraded", value: "false", detail: "C11 stays FALSIFIED" },
      ],
      verdict:
        "FALSIFIED. EWMA hedge-drag is not regime-conditional (Holm 0/3). Unmerged stacked PR #49. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-hml-fx-stitch",
      title: hmlStitchRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/49",
      prLabel: "bfi-finance-lab#49",
      status: "open",
      hypothesis: hmlStitchRow.hypothesis,
      holdout: hmlStitchRow.holdout,
      n: hmlStitchRow.result.n,
      registrationHash: overlayHash(hmlStitchRow),
      unmergedStacked: true,
      metrics: [
        { label: "HML_FX", value: "5.51%/yr", detail: "HAC p=0.003853" },
        { label: "n", value: "313", detail: "t=2.9117" },
        { label: "is_just_dollar_factor", value: "false", detail: "claim_upgraded=false" },
      ],
      verdict:
        "OPEN as a descriptive HAC PASS of stitched HML_FX 5.51%/yr. Not a new factor. Unmerged stacked PR #49. Not a trading edge.",
    }),
    hypothesis({
      id: "hodge-iter-614-remaining-mt",
      title: hodge614.title,
      lab: "hodge-research",
      prUrl: hodge614.prUrl,
      prLabel: hodge614.prLabel,
      status: "open",
      hypothesis: hodge614.hypothesis,
      holdout: hodge614.holdout,
      n: hodge614.n,
      registrationHash: `sha256:${hodge614.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "MT group", value: "SU(2,2)", detail: "remaining Weil" },
        { label: "Clemens–Schmid rank", value: "2", detail: "N(W_K)" },
        { label: "Verifiers", value: "3", detail: "stdlib third verifier; unrestricted Hodge open" },
      ],
      verdict: hodge614.verdict,
    }),
    hypothesis({
      id: "soglia-fx-mcs-median12",
      title: sogliaMcsRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/10",
      prLabel: "bfi-finance-agents#10",
      status: "open",
      hypothesis: sogliaMcsRow.hypothesis,
      holdout: sogliaMcsRow.holdout,
      n: sogliaMcsRow.result.n,
      registrationHash: overlayHash(sogliaMcsRow),
      unmergedStacked: true,
      metrics: [
        { label: "MCS 1d", value: "{median-12}", detail: "sole member" },
        { label: "Family A Holm/BH/RW", value: "5 / 5 / 5", detail: "not a trading book" },
        { label: "Family B EM RV20", value: "+35.15 bp", detail: "vol clustering" },
      ],
      verdict:
        "OPEN as a statistical PASS of MCS {median-12}. Vol clustering, not a trading book. Unmerged stacked PR #10. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-garch-gjr-rv20",
      title: sogliaGarchRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/11",
      prLabel: "bfi-finance-agents#11",
      status: "open",
      hypothesis: sogliaGarchRow.hypothesis,
      holdout: sogliaGarchRow.holdout,
      n: sogliaGarchRow.result.n,
      registrationHash: overlayHash(sogliaGarchRow),
      unmergedStacked: true,
      metrics: [
        { label: "GARCH/GJR vs RV20", value: "rank win", detail: "MCS still median-12" },
        { label: "MCS 1d", value: "{median-12}", detail: "sole member" },
        { label: "n", value: "2,816", detail: "paper vol clustering" },
      ],
      verdict:
        "OPEN as a statistical PASS of GARCH/GJR rank vs RV20 with MCS still {median-12}. Unmerged stacked PR #11. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-caviar-harq",
      title: sogliaCaviarRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/11",
      prLabel: "bfi-finance-agents#11",
      status: "falsified",
      hypothesis: sogliaCaviarRow.hypothesis,
      holdout: sogliaCaviarRow.holdout,
      n: sogliaCaviarRow.result.n,
      registrationHash: overlayHash(sogliaCaviarRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm/BH/RW", value: "0 / 0 / 0", detail: "CAViaR/HAR-Q" },
        { label: "Christoffersen CC", value: "reject", detail: "paper VaR" },
        { label: "n", value: "2,816", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. CAViaR/HAR-Q Holm/RW 0 with Christoffersen CC rejections. Unmerged stacked PR #11. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-vol-targeted-basket",
      title: sogliaVolTargetRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/11",
      prLabel: "bfi-finance-agents#11",
      status: "falsified",
      hypothesis: sogliaVolTargetRow.hypothesis,
      holdout: sogliaVolTargetRow.holdout,
      n: sogliaVolTargetRow.result.n,
      registrationHash: overlayHash(sogliaVolTargetRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm/RW vs 1/N", value: "0/12", detail: "paper vol-targeted basket" },
        { label: "n", value: "2,816", detail: "not a trading book" },
        { label: "Family C genuine_null", value: "36/36 out of grand-joint", detail: "not mixed" },
      ],
      verdict:
        "FALSIFIED. Paper vol-targeted basket 0/12 Holm/RW vs 1/N. Unmerged stacked PR #11. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-em-pre2015-holdout",
      title: sogliaEmHoldoutRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/11",
      prLabel: "bfi-finance-agents#11",
      status: "open",
      hypothesis: sogliaEmHoldoutRow.hypothesis,
      holdout: sogliaEmHoldoutRow.holdout,
      n: sogliaEmHoldoutRow.result.n,
      registrationHash: overlayHash(sogliaEmHoldoutRow),
      unmergedStacked: true,
      metrics: [
        { label: "EM pre-2015 RV20", value: "+34.70 bp", detail: "p=4.97e-78" },
        { label: "Holm/RW", value: "reject", detail: "vol clustering" },
        { label: "Sealed holdout", value: "yes", detail: "not a trading book" },
      ],
      verdict:
        "OPEN as a statistical PASS of EM pre-2015 holdout RV20 +34.70 bp. Vol clustering, not a trading book. Unmerged stacked PR #11. Not a trading edge.",
    }),
    hypothesis({
      id: "pm-eth-sol-funding-spread-monitor",
      title: arbEthSolMonitor.title,
      lab: "bfi-arbitrage",
      prUrl: arbEthSolMonitor.pr_url,
      prLabel: "bfi-arbitrage#47",
      status: "open",
      hypothesis: arbEthSolMonitor.hypothesis,
      holdout: arbEthSolMonitor.holdout.note,
      n: arbEthSolMonitor.n,
      registrationHash: overlayHash(arbEthSolMonitor),
      unmergedStacked: true,
      metrics: [
        { label: "Hits / n", value: "0 / 169", detail: "ETH/SOL flags only" },
        { label: "Orders placed", value: "0", detail: "not a scored hyp" },
        { label: "Funding-carry", value: "FAIL-N n=16", detail: "not rerun" },
      ],
      verdict:
        "UNSCORED. ETH/SOL flags-only monitor 0/169 hits. Not a scored hypothesis. Unmerged stacked PR #47. Not a trading edge.",
    }),
    hypothesis({
      id: "pm-complement-n80-replay",
      title: arbComplementReplay.title,
      lab: "bfi-arbitrage",
      prUrl: arbComplementReplay.pr_url,
      prLabel: "bfi-arbitrage#48",
      status: "open",
      hypothesis: arbComplementReplay.hypothesis,
      holdout: arbComplementReplay.holdout.note,
      n: arbComplementReplay.n,
      registrationHash: overlayHash(arbComplementReplay),
      unmergedStacked: true,
      metrics: [
        { label: "n / n_target", value: "3 / 2,854", detail: "complement n80" },
        { label: "P&L", value: "UNSCORED", detail: "below freeze" },
        { label: "Spec hash", value: "b2d714fe…", detail: "sealed" },
      ],
      verdict:
        "UNSCORED. Complement n80 replay n=3/2854. P&L not scored. Unmerged stacked PR #48. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-quoting-immediate-cross-complete",
      title: kalshiImmediateCross.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiImmediateCross.pr_url,
      prLabel: "bfi-kalshi-mm#16",
      status: "falsified",
      hypothesis: kalshiImmediateCross.hypothesis,
      holdout: kalshiImmediateCross.holdout.note,
      n: kalshiImmediateCross.n,
      registrationHash: overlayHash(kalshiImmediateCross),
      unmergedStacked: true,
      metrics: [
        { label: "Completion", value: "27.8%", detail: "n=2,016 windows" },
        { label: "Mean P&L", value: "−$0.33 / 100", detail: "after fees" },
        { label: "DSR", value: "0.00", detail: "OOS FAIL" },
      ],
      verdict:
        "FALSIFIED. Immediate-cross OOS FAIL. 27.8% completion. −$0.33/100. DSR 0.00. Unmerged stacked PR #16. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-hml-fx-phase161",
      title: hmlPhase161Row.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/50",
      prLabel: "bfi-finance-lab#50",
      status: "open",
      hypothesis: hmlPhase161Row.hypothesis,
      holdout: hmlPhase161Row.holdout,
      n: hmlPhase161Row.result.n,
      registrationHash: overlayHash(hmlPhase161Row),
      unmergedStacked: true,
      metrics: [
        { label: "HML_FX", value: "4.85%/yr", detail: "HAC p=0.012326" },
        { label: "n", value: "337", detail: "t=2.5163" },
        { label: "Linter", value: "73/73", detail: "claim_upgraded=false" },
      ],
      verdict:
        "OPEN as a descriptive HAC PASS of HML_FX 4.85%/yr. Not a new factor. Unmerged stacked PR #50. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-hml-fx-nested-span",
      title: nestedSpanRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/50",
      prLabel: "bfi-finance-lab#50",
      status: "open",
      hypothesis: nestedSpanRow.hypothesis,
      holdout: nestedSpanRow.holdout,
      n: nestedSpanRow.result.n,
      registrationHash: overlayHash(nestedSpanRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm", value: "0/4", detail: "nested spanning" },
        { label: "RW", value: "1/4", detail: "DOL nest" },
        { label: "full_nest_spanned_at_05", value: "true", detail: "not an independent factor" },
      ],
      verdict:
        "OPEN as a PASS of spanning: HML is spanned by the full nest at 5% (full_nest_spanned_at_05=true). Unmerged stacked PR #50. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-ewma-mechanism-holm-sign",
      title: ewmaMechanismRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/50",
      prLabel: "bfi-finance-lab#50",
      status: "falsified",
      hypothesis: ewmaMechanismRow.hypothesis,
      holdout: ewmaMechanismRow.holdout,
      n: ewmaMechanismRow.result.n,
      registrationHash: overlayHash(ewmaMechanismRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm-with-sign", value: "0/3", detail: "EWMA mechanism" },
        { label: "mechanism_explains_sign_flip", value: "false", detail: "C11 stays FALSIFIED" },
        { label: "claim_upgraded", value: "false", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. EWMA mechanism Holm-with-sign 0/3. mechanism_explains_sign_flip=false. Unmerged stacked PR #50. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-gfc-n7-not-tested",
      title: gfcN7Row.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/50",
      prLabel: "bfi-finance-lab#50",
      status: "open",
      hypothesis: gfcN7Row.hypothesis,
      holdout: gfcN7Row.holdout,
      n: gfcN7Row.result.n,
      registrationHash: overlayHash(gfcN7Row),
      unmergedStacked: true,
      metrics: [
        { label: "n / n_target", value: "7 / 12", detail: "not_tested_n_lt_12" },
        { label: "Status", value: "UNSCORED", detail: "GFC gap closed as documentation" },
        { label: "Linter", value: "73/73", detail: "Phase 161" },
      ],
      verdict:
        "UNSCORED. GFC window n=7 is below the n=12 test floor. Gap closed as documentation, not a scored holdout. Unmerged stacked PR #50. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-ratedisp-ablation",
      title: ratedispAblationRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/51",
      prLabel: "bfi-finance-lab#51",
      status: "open",
      hypothesis: ratedispAblationRow.hypothesis,
      holdout: ratedispAblationRow.holdout,
      n: ratedispAblationRow.result.n,
      registrationHash: overlayHash(ratedispAblationRow),
      unmergedStacked: true,
      metrics: [
        { label: "LOO", value: "6/7", detail: "ablation" },
        { label: "Placebo FPR", value: "0.11474", detail: "CS-std restores both" },
        { label: "Status", value: "PASS", detail: "holdouts remain closed" },
      ],
      verdict:
        "OPEN as a PASS of the Round 17 rate-disp ablation. LOO 6/7. Placebo FPR 0.11474. Unmerged stacked PR #51. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-harx-ratedisp-g10",
      title: harxG10Row.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/51",
      prLabel: "bfi-finance-lab#51",
      status: "open",
      hypothesis: harxG10Row.hypothesis,
      holdout: harxG10Row.holdout,
      n: harxG10Row.result.n,
      registrationHash: overlayHash(harxG10Row),
      unmergedStacked: true,
      metrics: [
        { label: "RW", value: "3/6", detail: "G10 HAR-X" },
        { label: "Status", value: "PASS", detail: "rate-disp" },
        { label: "Holdouts", value: "closed", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of G10 HAR-X rate-disp Romano–Wolf 3/6. Unmerged stacked PR #51. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-harx-dist-tail",
      title: harxDistTailRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/51",
      prLabel: "bfi-finance-lab#51",
      status: "open",
      hypothesis: harxDistTailRow.hypothesis,
      holdout: harxDistTailRow.holdout,
      n: harxDistTailRow.result.n,
      registrationHash: overlayHash(harxDistTailRow),
      unmergedStacked: true,
      metrics: [
        { label: "HAR-Q", value: "4/6", detail: "dist-tail" },
        { label: "Status", value: "PASS", detail: "pair gate" },
        { label: "Holdouts", value: "closed", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of HAR-Q dist-tail 4/6. Unmerged stacked PR #51. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-hash-chain-provenance-r17",
      title: hashChainR17Row.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/51",
      prLabel: "bfi-finance-lab#51",
      status: "open",
      hypothesis: hashChainR17Row.hypothesis,
      holdout: hashChainR17Row.holdout,
      n: hashChainR17Row.result.n,
      registrationHash: overlayHash(hashChainR17Row),
      unmergedStacked: true,
      metrics: [
        { label: "Links", value: "20/20", detail: "hash-chain" },
        { label: "Status", value: "PASS", detail: "CI provenance" },
        { label: "Artifacts", value: "20", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of hash-chain provenance 20/20. Unmerged stacked PR #51. Not a trading edge.",
    }),
    hypothesis({
      id: "hodge-iter-615-weierstrass",
      title: hodge615.title,
      lab: "hodge-research",
      prUrl: hodge615.prUrl,
      prLabel: hodge615.prLabel,
      status: "open",
      hypothesis: hodge615.hypothesis,
      holdout: hodge615.holdout,
      n: hodge615.n,
      registrationHash: `sha256:${hodge615.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "Kodaira", value: "II*+I0*+8I1", detail: "Euler 24" },
        { label: "NS lattice", value: "U⊕E8⊕D4", detail: "disc 4" },
        { label: "Verifiers", value: "2", detail: "verify_615.py + stdlib; unrestricted Hodge open" },
      ],
      verdict: hodge615.verdict,
    }),
    hypothesis({
      id: "soglia-fx-as-caviar",
      title: sogliaAsCaviarRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/12",
      prLabel: "bfi-finance-agents#12",
      status: "falsified",
      hypothesis: sogliaAsCaviarRow.hypothesis,
      holdout: sogliaAsCaviarRow.holdout,
      n: sogliaAsCaviarRow.result.n,
      registrationHash: overlayHash(sogliaAsCaviarRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm/BH/RW", value: "0/0/0", detail: "Family A" },
        { label: "genuine_null", value: "17/18", detail: "AS-CAViaR" },
        { label: "Status", value: "FALSIFIED", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. Family A AS-CAViaR Holm/BH/RW 0/0/0. 17/18 genuine_null. Unmerged stacked PR #12. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-vol-race",
      title: sogliaVolRaceRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/12",
      prLabel: "bfi-finance-agents#12",
      status: "open",
      hypothesis: sogliaVolRaceRow.hypothesis,
      holdout: sogliaVolRaceRow.holdout,
      n: sogliaVolRaceRow.result.n,
      registrationHash: overlayHash(sogliaVolRaceRow),
      unmergedStacked: true,
      metrics: [
        { label: "MCS", value: "median-12", detail: "Family B" },
        { label: "Holm", value: "0/0/0", detail: "5d/20d vol race" },
        { label: "Status", value: "PASS", detail: "vol clustering, not a trading book" },
      ],
      verdict:
        "OPEN as a PASS of clustering present (MCS {median-12}). Unmerged stacked PR #12. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-turnover-genuine-null",
      title: sogliaTurnoverRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/12",
      prLabel: "bfi-finance-agents#12",
      status: "falsified",
      hypothesis: sogliaTurnoverRow.hypothesis,
      holdout: sogliaTurnoverRow.holdout,
      n: sogliaTurnoverRow.result.n,
      registrationHash: overlayHash(sogliaTurnoverRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm/BH/RW", value: "0/0/0", detail: "Family C" },
        { label: "genuine_null", value: "72/72", detail: "out of grand-joint" },
        { label: "Status", value: "FALSIFIED", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. Family C turnover Holm/BH/RW 0/0/0. 72/72 genuine_null stays out of grand-joint. Unmerged stacked PR #12. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-crisis-invariance",
      title: sogliaCrisisRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/12",
      prLabel: "bfi-finance-agents#12",
      status: "open",
      hypothesis: sogliaCrisisRow.hypothesis,
      holdout: sogliaCrisisRow.holdout,
      n: sogliaCrisisRow.result.n,
      registrationHash: overlayHash(sogliaCrisisRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm", value: "6/6", detail: "Family D" },
        { label: "Crisis–calm gap", value: "not Holm-significant", detail: "clustering present" },
        { label: "Status", value: "PASS", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of clustering present in crisis and calm (Holm 6/6). Crisis–calm gap is not Holm-significant. Unmerged stacked PR #12. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-no-arb-frontier",
      title: kalshiNoArbFrontier.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiNoArbFrontier.pr_url,
      prLabel: "bfi-kalshi-mm#18",
      status: "open",
      hypothesis: kalshiNoArbFrontier.hypothesis,
      holdout: kalshiNoArbFrontier.holdout.note,
      n: kalshiNoArbFrontier.n,
      registrationHash: overlayHash(kalshiNoArbFrontier),
      unmergedStacked: true,
      metrics: [
        { label: "Snapshots", value: "3", detail: "0 after-fee taker arbs" },
        { label: "Unique markets", value: "161393 / 161410 / 161913", detail: "near-miss 22/24/20" },
        { label: "Status", value: "PASS", detail: "NO_ARB census, not a quoting edge" },
      ],
      verdict:
        "OPEN as a PASS of the 3-snapshot NO_ARB census. 0 after-fee taker arbs on all 3 snaps. Unmerged stacked PR #18. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-ppp-nfci-span",
      title: pppNestRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/52",
      prLabel: "bfi-finance-lab#52",
      status: "open",
      hypothesis: pppNestRow.hypothesis,
      holdout: pppNestRow.holdout,
      n: pppNestRow.result.n,
      registrationHash: overlayHash(pppNestRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm", value: "0/5", detail: "PPP nest" },
        { label: "Spanned", value: "ppp_nest_spanned_at_05=true", detail: "not a new factor" },
        { label: "Status", value: "PASS", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of spanning. Nested HAC Holm 0/5. ppp_nest_spanned_at_05=true. Dual-sample HML_FX remains the public LRV analogue, not a new factor. Unmerged stacked PR #52. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-ewma-nfci-mechanism",
      title: ewmaNfciRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/52",
      prLabel: "bfi-finance-lab#52",
      status: "falsified",
      hypothesis: ewmaNfciRow.hypothesis,
      holdout: ewmaNfciRow.holdout,
      n: ewmaNfciRow.result.n,
      registrationHash: overlayHash(ewmaNfciRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm-with-sign", value: "0/4", detail: "EWMA mechanisms" },
        { label: "Sign flip", value: "mechanism_explains_sign_flip=false", detail: "C11 stays FALSIFIED" },
        { label: "Status", value: "FALSIFIED", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. EWMA Holm-with-sign 0/4. mechanism_explains_sign_flip=false. C11 stays FALSIFIED. claim_upgraded=false. Unmerged stacked PR #52. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-lmw-downside-capm",
      title: lmwDownsideRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/52",
      prLabel: "bfi-finance-lab#52",
      status: "falsified",
      hypothesis: lmwDownsideRow.hypothesis,
      holdout: lmwDownsideRow.holdout,
      n: lmwDownsideRow.result.n,
      registrationHash: overlayHash(lmwDownsideRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm", value: "4/6", detail: "LMW nest" },
        { label: "Priced", value: "hml_priced_by_downside_risk=false", detail: "full_lmw_spanned_at_05=false" },
        { label: "Status", value: "FALSIFIED", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED of the priced-by-downside-risk claim. Holm 4/6. full_lmw_spanned_at_05=false. hml_priced_by_downside_risk=false. Unmerged stacked PR #52. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-bai-perron-gfc-break",
      title: baiPerronGfcRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/52",
      prLabel: "bfi-finance-lab#52",
      status: "open",
      hypothesis: baiPerronGfcRow.hypothesis,
      holdout: baiPerronGfcRow.holdout,
      n: baiPerronGfcRow.result.n,
      registrationHash: overlayHash(baiPerronGfcRow),
      unmergedStacked: true,
      metrics: [
        { label: "Break date", value: "2008-07-07", detail: "GFC, not Basel III" },
        { label: "supF(1)", value: "12.5527", detail: "Andrews 1% reject" },
        { label: "Status", value: "PASS", detail: "dating only, not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of GFC dating. Bai–Perron 2008-07-07. Aligns with GFC (gap 2 months), not Basel III. Dating PASS, not a trading edge. Unmerged stacked PR #52.",
    }),
    hypothesis({
      id: "fx-aud-loo-robust-disp",
      title: audLooRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/53",
      prLabel: "bfi-finance-lab#53",
      status: "open",
      hypothesis: audLooRow.hypothesis,
      holdout: audLooRow.holdout,
      n: audLooRow.result.n,
      registrationHash: overlayHash(audLooRow),
      unmergedStacked: true,
      metrics: [
        { label: "Restore", value: "3/4", detail: "n_robust_restore_loo_aud" },
        { label: "AUD max |dev|", value: "44.5952%", detail: "of finite days" },
        { label: "Status", value: "PASS", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of AUD LOO robust CS-dispersion. n_robust_restore_loo_aud=3/4. Unmerged stacked PR #53. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-gbpusd-cw-diag",
      title: gbpCwRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/53",
      prLabel: "bfi-finance-lab#53",
      status: "open",
      hypothesis: gbpCwRow.hypothesis,
      holdout: gbpCwRow.holdout,
      n: gbpCwRow.result.n,
      registrationHash: overlayHash(gbpCwRow),
      unmergedStacked: true,
      metrics: [
        { label: "Gilt CW p", value: "0.099351", detail: "n_mechanism_restore=1" },
        { label: "Brexit-in-confirm", value: "false", detail: "Bai–Perron n_breaks=0" },
        { label: "Status", value: "PASS", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of the 2022-09 gilt mini-budget diagnostic. n_mechanism_restore=1. brexit_in_confirm=false. Unmerged stacked PR #53. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-harq-dist-horizon",
      title: harqDistRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/53",
      prLabel: "bfi-finance-lab#53",
      status: "falsified",
      hypothesis: harqDistRow.hypothesis,
      holdout: harqDistRow.holdout,
      n: harqDistRow.result.n,
      registrationHash: overlayHash(harqDistRow),
      unmergedStacked: true,
      metrics: [
        { label: "CRPS 1d", value: "0/6", detail: "gate ≥4" },
        { label: "QLIKE 1d", value: "6/6", detail: "Holm/BH/RW 6/6/6" },
        { label: "Status", value: "FALSIFIED", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. Best heavy CRPS 10% 1d 0/6. Student-t improves likelihood and tails but does not beat Normal on CRPS. Unmerged stacked PR #53. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-vol-managed-utility",
      title: volUtilRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/53",
      prLabel: "bfi-finance-lab#53",
      status: "falsified",
      hypothesis: volUtilRow.hypothesis,
      holdout: volUtilRow.holdout,
      n: volUtilRow.result.n,
      registrationHash: overlayHash(volUtilRow),
      unmergedStacked: true,
      metrics: [
        { label: "HAR-Q vs HAR-RV MV", value: "0/6", detail: "1 bp one-way" },
        { label: "RW invariant", value: "0", detail: "PW=11" },
        { label: "Status", value: "FALSIFIED", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. HAR-Q vs HAR-RV MV utility 10% at 1bp 0/6. Vol targeting hits the vol target but mean-variance utility net of 1 bp does not. Unmerged stacked PR #53. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-hash-chain-provenance-r18",
      title: hashChainR18Row.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/53",
      prLabel: "bfi-finance-lab#53",
      status: "open",
      hypothesis: hashChainR18Row.hypothesis,
      holdout: hashChainR18Row.holdout,
      n: hashChainR18Row.result.n,
      registrationHash: overlayHash(hashChainR18Row),
      unmergedStacked: true,
      metrics: [
        { label: "Links", value: "25/25", detail: "hash-chain" },
        { label: "Status", value: "PASS", detail: "CI provenance" },
        { label: "Artifacts", value: "25", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of hash-chain provenance 25/25. Unmerged stacked PR #53. Not a trading edge.",
    }),
    hypothesis({
      id: "hodge-iter-616-lmhs",
      title: hodge616.title,
      lab: "hodge-research",
      prUrl: hodge616.prUrl,
      prLabel: hodge616.prLabel,
      status: "open",
      hypothesis: hodge616.hypothesis,
      holdout: hodge616.holdout,
      n: hodge616.n,
      registrationHash: `sha256:${hodge616.sha}`,
      unmergedStacked: true,
      metrics: [
        { label: "MW rank", value: "0", detail: "disc-4 Weierstrass; not remaining Weil" },
        { label: "Normal function", value: "not admissible", detail: "remaining W_K not in ker N" },
        { label: "Verifiers", value: "2", detail: "verify_616.py + stdlib; unrestricted Hodge open" },
      ],
      verdict: hodge616.verdict,
    }),
    hypothesis({
      id: "kalshi-near-miss-event-time",
      title: kalshiNearMissEvent.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiNearMissEvent.pr_url,
      prLabel: "bfi-kalshi-mm#19",
      status: "open",
      hypothesis: kalshiNearMissEvent.hypothesis,
      holdout: kalshiNearMissEvent.holdout.note,
      n: kalshiNearMissEvent.n,
      registrationHash: overlayHash(kalshiNearMissEvent),
      unmergedStacked: true,
      metrics: [
        { label: "After-fee taker arbs", value: "0", detail: "NO_ARB" },
        { label: "Event-time n", value: "63 / 80 capped", detail: "path census n_target=63" },
        { label: "Status", value: "PASS", detail: "NO_ARB diagnostic, not an arb" },
      ],
      verdict:
        "OPEN as a PASS of the event-time NO_ARB census. 0 after-fee taker arbs. n=63 pathed / 80 capped. Unmerged stacked PR #19. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-maker-queue-adverse-fill-sim",
      title: kalshiMakerFillSim.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiMakerFillSim.pr_url,
      prLabel: "bfi-kalshi-mm#20",
      status: "falsified",
      hypothesis: kalshiMakerFillSim.hypothesis,
      holdout: kalshiMakerFillSim.holdout.note,
      n: kalshiMakerFillSim.n,
      registrationHash: overlayHash(kalshiMakerFillSim),
      unmergedStacked: true,
      metrics: [
        { label: "Two-sided fills", value: "0/12", detail: "n=586 ≥ 400" },
        { label: "After-fee mean", value: "−$0.0135 / 100", detail: "bootstrap 95% CI [−$0.0299, $0.0000]" },
        { label: "Status", value: "FALSIFIED", detail: "FAIL maps to FALSIFIED" },
      ],
      verdict:
        "FALSIFIED. Lab verdict FAIL. n=586 ≥ n_primary_min=400. Two-sided fills 0/12. After-fee mean −$0.0135/100. Unmerged stacked PR #20. Not a trading edge.",
    }),
    hypothesis({
      id: "pm-complement-closed-window",
      title: arbClosedWindow.title,
      lab: "bfi-arbitrage",
      prUrl: arbClosedWindow.pr_url,
      prLabel: "bfi-arbitrage#49",
      status: "open",
      hypothesis: arbClosedWindow.hypothesis,
      holdout: arbClosedWindow.holdout.note,
      n: arbClosedWindow.n,
      registrationHash: overlayHash(arbClosedWindow),
      unmergedStacked: true,
      metrics: [
        { label: "n / n80", value: "3 / 2854", detail: "UNDERPOWERED_CLOSED_WINDOW" },
        { label: "P&L", value: "UNSCORED", detail: "do_not_collect" },
        { label: "Status", value: "UNSCORED", detail: "not a trading edge" },
      ],
      verdict:
        "UNSCORED. Power verdict UNDERPOWERED_CLOSED_WINDOW. n=3/2854. P&L was not looked at. Completing the remaining walk cannot meet n80. Unmerged stacked PR #49. Not a trading edge.",
    }),
    hypothesis({
      id: "deribit-hl-carry-basis-after-cost",
      title: arbCarryBasis.title,
      lab: "bfi-arbitrage",
      prUrl: arbCarryBasis.pr_url,
      prLabel: "bfi-arbitrage#51",
      status: "open",
      hypothesis: arbCarryBasis.hypothesis,
      holdout: arbCarryBasis.holdout.note,
      n: arbCarryBasis.n,
      registrationHash: overlayHash(arbCarryBasis),
      unmergedStacked: true,
      metrics: [
        { label: "n / n80", value: "63 / 80", detail: "UNSCORED" },
        { label: "Orders placed", value: "0", detail: "P&L not looked at" },
        { label: "Status", value: "UNSCORED", detail: "does not reopen FAIL-N n=16" },
      ],
      verdict:
        "UNSCORED. n=63/80. P&L was not looked at. Does not reopen hl-funding-carry-after-fee-v1 (FAIL-N n=16). Unmerged stacked PR #51. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-median60-har",
      title: sogliaMedian60Row.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/13",
      prLabel: "bfi-finance-agents#13",
      status: "open",
      hypothesis: sogliaMedian60Row.hypothesis,
      holdout: sogliaMedian60Row.holdout,
      n: sogliaMedian60Row.result.n,
      registrationHash: overlayHash(sogliaMedian60Row),
      unmergedStacked: true,
      metrics: [
        { label: "MCS 5d", value: "median-60", detail: "G10 + EM" },
        { label: "MCS 20d", value: "median-12", detail: "Holm/BH/RW 3/5/0" },
        { label: "Status", value: "PASS", detail: "vol clustering, not a trading book" },
      ],
      verdict:
        "OPEN as a PASS of jump-robust location (not uniquely 12-day). MCS 5d={median-60} 20d={median-12}. Unmerged stacked PR #13. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-gjr-fhs-msgarch",
      title: sogliaGjrFhsRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/13",
      prLabel: "bfi-finance-agents#13",
      status: "falsified",
      hypothesis: sogliaGjrFhsRow.hypothesis,
      holdout: sogliaGjrFhsRow.holdout,
      n: sogliaGjrFhsRow.result.n,
      registrationHash: overlayHash(sogliaGjrFhsRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm/BH/RW", value: "0/0/0", detail: "Family B pinball" },
        { label: "genuine_null", value: "18/18", detail: "out of grand-joint" },
        { label: "Status", value: "FALSIFIED", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. Family B GJR-FHS/MS-GARCH Holm/BH/RW 0/0/0. 18/18 genuine_null stays out of grand-joint. Unmerged stacked PR #13. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-rv20-hml-volnorm",
      title: sogliaRv20VolnormRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/13",
      prLabel: "bfi-finance-agents#13",
      status: "open",
      hypothesis: sogliaRv20VolnormRow.hypothesis,
      holdout: sogliaRv20VolnormRow.holdout,
      n: sogliaRv20VolnormRow.result.n,
      registrationHash: overlayHash(sogliaRv20VolnormRow),
      unmergedStacked: true,
      metrics: [
        { label: "Holm/BH/RW", value: "12/12/12", detail: "Family C vol-norm" },
        { label: "OOS G10", value: "+28.95 bp", detail: "clustering present" },
        { label: "Status", value: "PASS", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of clustering present (Holm 12/12). Crisis−calm gap on vol-norm does not Holm-reject. Unmerged stacked PR #13. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-lmw-fm-gmm",
      title: lmwFmGmmRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/54",
      prLabel: "bfi-finance-lab#54",
      status: "falsified",
      hypothesis: lmwFmGmmRow.hypothesis,
      holdout: lmwFmGmmRow.holdout,
      n: lmwFmGmmRow.result.n,
      registrationHash: overlayHash(lmwFmGmmRow),
      unmergedStacked: true,
      ...specFields(lmwFmGmmRow),
      metrics: [
        { label: "Holm/BH/RW", value: "4/6/4", detail: "full sample" },
        { label: "Post-GFC", value: "FALSIFIED", detail: "downside_pricing_survived_post_gfc=false" },
        { label: "C11", value: "FALSIFIED", detail: "claim_upgraded=false" },
      ],
      verdict:
        "FALSIFIED of post-GFC priced carry. Holm 4/6 on the full sample; neither subsample survives Holm. C11 stays FALSIFIED. Unmerged stacked PR #54. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-gfc-split-span",
      title: gfcSplitSpanRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/54",
      prLabel: "bfi-finance-lab#54",
      status: "open",
      hypothesis: gfcSplitSpanRow.hypothesis,
      holdout: gfcSplitSpanRow.holdout,
      n: gfcSplitSpanRow.result.n,
      registrationHash: overlayHash(gfcSplitSpanRow),
      unmergedStacked: true,
      ...specFields(gfcSplitSpanRow),
      metrics: [
        { label: "Holm/BH/RW", value: "0/10/0", detail: "GFC-split spanning" },
        { label: "post_2008_hml_fully_spanned", value: "true", detail: "not a new factor" },
        { label: "Status", value: "PASS", detail: "spanning gate" },
      ],
      verdict:
        "OPEN as a PASS of GFC-split spanning (Holm 0/10, post_2008_hml_fully_spanned=true). Not a new factor. Unmerged stacked PR #54. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-cip-proxy-audit",
      title: cipProxyRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/54",
      prLabel: "bfi-finance-lab#54",
      status: "open",
      hypothesis: cipProxyRow.hypothesis,
      holdout: cipProxyRow.holdout,
      n: cipProxyRow.result.n,
      registrationHash: overlayHash(cipProxyRow),
      unmergedStacked: true,
      ...specFields(cipProxyRow),
      metrics: [
        { label: "CIP", value: "UNSCORED", detail: "paid_feed_not_in_lab" },
        { label: "Status", value: "UNSCORED", detail: "not a trading edge" },
        { label: "C11", value: "FALSIFIED", detail: "unchanged" },
      ],
      verdict:
        "UNSCORED. CIP paid_feed_not_in_lab. Spec hashed unscored before scoring. Unmerged stacked PR #54. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-crps-placebo-repair",
      title: crpsRepairRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/55",
      prLabel: "bfi-finance-lab#55",
      status: "open",
      hypothesis: crpsRepairRow.hypothesis,
      holdout: crpsRepairRow.holdout,
      n: crpsRepairRow.result.n,
      registrationHash: overlayHash(crpsRepairRow),
      unmergedStacked: true,
      ...specFields(crpsRepairRow),
      metrics: [
        { label: "CRPS", value: "6/6", detail: "Student-t repair" },
        { label: "Holm/BH/RW", value: "6/6/6", detail: "placebo 0.095477" },
        { label: "Status", value: "PASS", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of Student-t CRPS/placebo repair 6/6. Round 18 CRPS 0/6 was a scoring-construction failure. Unmerged stacked PR #55. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-robust-disp-g10",
      title: robustDispRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/55",
      prLabel: "bfi-finance-lab#55",
      status: "open",
      hypothesis: robustDispRow.hypothesis,
      holdout: robustDispRow.holdout,
      n: robustDispRow.result.n,
      registrationHash: overlayHash(robustDispRow),
      unmergedStacked: true,
      ...specFields(robustDispRow),
      metrics: [
        { label: "G10+EUR", value: "3/3", detail: "robust CS-disp" },
        { label: "Status", value: "PASS", detail: "not a trading edge" },
        { label: "Spec", value: "commit-sha", detail: "not published in PR body" },
      ],
      verdict:
        "OPEN as a PASS of robust CS-disp G10+EUR 3/3. Unmerged stacked PR #55. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-te-utility-decomp",
      title: teUtilityRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/55",
      prLabel: "bfi-finance-lab#55",
      status: "falsified",
      hypothesis: teUtilityRow.hypothesis,
      holdout: teUtilityRow.holdout,
      n: teUtilityRow.result.n,
      registrationHash: overlayHash(teUtilityRow),
      unmergedStacked: true,
      ...specFields(teUtilityRow),
      metrics: [
        { label: "Risk-dom", value: "1/6", detail: "TE" },
        { label: "MV utility", value: "0/6", detail: "FALSIFIED" },
        { label: "Status", value: "FALSIFIED", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. Tracking-error / mean-variance utility does not survive. Risk-dom 1/6, MV utility 0/6. Unmerged stacked PR #55. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-gilt-sov-spillover",
      title: giltSpillRow.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/55",
      prLabel: "bfi-finance-lab#55",
      status: "falsified",
      hypothesis: giltSpillRow.hypothesis,
      holdout: giltSpillRow.holdout,
      n: giltSpillRow.result.n,
      registrationHash: overlayHash(giltSpillRow),
      unmergedStacked: true,
      ...specFields(giltSpillRow),
      metrics: [
        { label: "CW p", value: "0.16898", detail: "does not restore without dropping gilt" },
        { label: "Status", value: "FALSIFIED", detail: "GBPUSD gilt spillover" },
        { label: "Spec", value: "commit-sha", detail: "not published in PR body" },
      ],
      verdict:
        "FALSIFIED. GBPUSD gilt sovereign spillover does not restore without dropping gilt (CW p=0.16898). Unmerged stacked PR #55. Not a trading edge.",
    }),
    hypothesis({
      id: "fx-hash-chain-provenance-r19",
      title: hashChainR19Row.title,
      lab: "bfi-finance-lab",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/55",
      prLabel: "bfi-finance-lab#55",
      status: "open",
      hypothesis: hashChainR19Row.hypothesis,
      holdout: hashChainR19Row.holdout,
      n: hashChainR19Row.result.n,
      registrationHash: overlayHash(hashChainR19Row),
      unmergedStacked: true,
      ...specFields(hashChainR19Row),
      metrics: [
        { label: "Links", value: "31/31", detail: "hash-chain r19" },
        { label: "Status", value: "PASS", detail: "CI provenance" },
        { label: "Artifacts", value: "31", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of hash-chain provenance 31/31. Unmerged stacked PR #55. Not a trading edge.",
    }),
    hypothesis({
      id: "hodge-iter-617-lefschetz",
      title: hodge617.title,
      lab: "hodge-research",
      prUrl: hodge617.prUrl,
      prLabel: hodge617.prLabel,
      status: "open",
      hypothesis: hodge617.hypothesis,
      holdout: hodge617.holdout,
      n: hodge617.n,
      registrationHash: `sha256:${hodge617.sha}`,
      unmergedStacked: true,
      specHashFallback: "commit-sha",
      metrics: [
        { label: "Disc-2500", value: "r=1", detail: "height 625; no section" },
        { label: "W_K", value: "not a lab cycle", detail: "disc-64 MW=0 not claimed" },
        { label: "Verifiers", value: "3", detail: "verify_617.py + stdlib + sympy; unrestricted Hodge open" },
      ],
      verdict: hodge617.verdict,
    }),
    hypothesis({
      id: "deribit-hl-carry-basis-lookback-2024",
      title: arbCarryLookback.title,
      lab: "bfi-arbitrage",
      prUrl: arbCarryLookback.pr_url,
      prLabel: "bfi-arbitrage#52",
      status: "falsified",
      hypothesis: arbCarryLookback.hypothesis,
      holdout: arbCarryLookback.holdout.note,
      n: arbCarryLookback.n,
      registrationHash: overlayHash(arbCarryLookback),
      unmergedStacked: true,
      metrics: [
        { label: "Mean net", value: "−5.56 bps/7d", detail: "n=166 ≥ 80" },
        { label: "95% CI", value: "[−10.42, −0.34]", detail: "Holm 0/3" },
        { label: "Status", value: "FALSIFIED", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. Deribit–HL carry/basis after-cost mean −5.56 bps/7d, CI [−10.42, −0.34]. n=166 ≥ 80. Unmerged stacked PR #52. Not a trading edge.",
    }),
    hypothesis({
      id: "pm-structural-identity-rate10x",
      title: arbRate10x.title,
      lab: "bfi-arbitrage",
      prUrl: arbRate10x.pr_url,
      prLabel: "bfi-arbitrage#53",
      status: "open",
      hypothesis: arbRate10x.hypothesis,
      holdout: arbRate10x.holdout.note,
      n: arbRate10x.n,
      registrationHash: overlayHash(arbRate10x),
      unmergedStacked: true,
      retired: true,
      metrics: [
        { label: "Rate", value: "11.04×", detail: "n=265 vs n80=2854" },
        { label: "Status", value: "FAIL-N", detail: "RETIRED" },
        { label: "Power", value: "UNDERPOWERED_CLOSED_WINDOW", detail: "P&L not scored" },
      ],
      verdict:
        "FAIL-N. Rate 11.04×. n=265 vs n80=2854. Complement-arb RETIRED. Unmerged stacked PR #53. Not a trading edge.",
    }),
    hypothesis({
      id: "kalshi-poly-matched-binary-cross-venue",
      title: kalshiMatchedBinary.title,
      lab: "bfi-kalshi-mm",
      prUrl: kalshiMatchedBinary.pr_url,
      prLabel: "bfi-kalshi-mm#22",
      status: "open",
      hypothesis: kalshiMatchedBinary.hypothesis,
      holdout: kalshiMatchedBinary.holdout.note,
      n: Math.max(kalshiMatchedBinary.n_target, 1),
      registrationHash: overlayHash(kalshiMatchedBinary),
      unmergedStacked: true,
      metrics: [
        { label: "Identity n", value: "0 / 1", detail: "max Jaccard 0.1429" },
        { label: "Floor", value: "0.55", detail: "no fee-adjusted gap" },
        { label: "Status", value: "FAIL-N", detail: "not a trading edge" },
      ],
      verdict:
        "FAIL-N. Identity n=0. Max Jaccard 0.1429 below 0.55. No fee-adjusted gap to score. Unmerged stacked PR #22. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-horizon-median-curve",
      title: sogliaHorizonRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/14",
      prLabel: "bfi-finance-agents#14",
      status: "open",
      hypothesis: sogliaHorizonRow.hypothesis,
      holdout: sogliaHorizonRow.holdout,
      n: sogliaHorizonRow.result.n,
      registrationHash: overlayHash(sogliaHorizonRow),
      unmergedStacked: true,
      ...specFields(sogliaHorizonRow),
      metrics: [
        { label: "MCS 20d", value: "median-5", detail: "horizon-adaptive" },
        { label: "Holm/BH/RW", value: "22/36/11", detail: "Family A" },
        { label: "Status", value: "PASS", detail: "not a trading edge" },
      ],
      verdict:
        "OPEN as a PASS of horizon-adaptive median-curve MCS. Shortest window still wins at 10d/20d. Unmerged stacked PR #14. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-caviar-cc-cluster",
      title: sogliaCaviarCcRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/14",
      prLabel: "bfi-finance-agents#14",
      status: "falsified",
      hypothesis: sogliaCaviarCcRow.hypothesis,
      holdout: sogliaCaviarCcRow.holdout,
      n: sogliaCaviarCcRow.result.n,
      registrationHash: overlayHash(sogliaCaviarCcRow),
      unmergedStacked: true,
      ...specFields(sogliaCaviarCcRow),
      metrics: [
        { label: "Holm/BH/RW", value: "0/0/0", detail: "Family B out of grand-joint" },
        { label: "Status", value: "FALSIFIED", detail: "genuine_null stays 2" },
        { label: "C11", value: "untouched", detail: "not a trading edge" },
      ],
      verdict:
        "FALSIFIED. Family B Holm 0/0/0. genuine_null cells stay out of grand-joint. Unmerged stacked PR #14. Not a trading edge.",
    }),
    hypothesis({
      id: "soglia-fx-hml-vol-persistence",
      title: sogliaVolPersistRow.title,
      lab: "bfi-finance-agents",
      prUrl: "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/14",
      prLabel: "bfi-finance-agents#14",
      status: "open",
      hypothesis: sogliaVolPersistRow.hypothesis,
      holdout: sogliaVolPersistRow.holdout,
      n: sogliaVolPersistRow.result.n,
      registrationHash: overlayHash(sogliaVolPersistRow),
      unmergedStacked: true,
      ...specFields(sogliaVolPersistRow),
      metrics: [
        { label: "Lock", value: "VOL_PERSISTENCE_ONLY", detail: "Family C" },
        { label: "Status", value: "PASS", detail: "clustering present" },
        { label: "genuine_null", value: "2", detail: "SOGLIA #7 only" },
      ],
      verdict:
        "OPEN as a PASS of clustering present under locked VOL_PERSISTENCE_ONLY. Unmerged stacked PR #14. Not a trading edge.",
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
  return attachLineage({
    ...fields,
    sourceSha: fields.sourceSha ?? sourceShaFor(fields.lab, fields.id),
  });
}

function sourceShaFor(lab, id) {
  const source = (pin.sources ?? []).find((entry) => entry.lab === lab);
  for (const overlay of source?.overlays ?? []) {
    if (overlay.sha && Array.isArray(overlay.ids) && overlay.ids.includes(id)) {
      return overlay.sha;
    }
  }
  return source?.sha ?? null;
}

function overlayHash(item) {
  if (item?.freeze_hash) {
    return `sha256:${item.freeze_hash}`;
  }
  if (item?.spec_hash) {
    return `sha256:${item.spec_hash}`;
  }
  if (item?.sha) {
    return `sha256:${item.sha}`;
  }
  return null;
}

function specFields(item) {
  return {
    ...(item.spec_commit ? { specCommit: item.spec_commit } : {}),
    ...(item.scoring_commit ? { scoringCommit: item.scoring_commit } : {}),
    ...(item.spec_hash_fallback ? { specHashFallback: item.spec_hash_fallback } : {}),
    ...(item.retired === true ? { retired: true } : {}),
  };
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
  if (
    !ids.has("fx-eurchf-ortho-robust") ||
    !ids.has("fx-c11-rate-gap-closed") ||
    !ids.has("fx-phase157-2027-prereg") ||
    !ids.has("hodge-iter-613-type13-cm") ||
    !ids.has("soglia-fx-regime-sign") ||
    !ids.has("soglia-fx-xsection-rv20") ||
    !ids.has("pm-btc-funding-spread-monitor") ||
    !ids.has("kalshi-structural-scanner") ||
    !ids.has("kalshi-subset-select-bucket-grid")
  ) {
    throw new Error("Canonical registry is missing finance #38/#40/#42–#45, Hodge #73, SOGLIA #8/#9, Arb #45, or Kalshi #13/#14.");
  }
  if (
    !ids.has("fx-eurchf-flip-decomp") ||
    !ids.has("fx-phase158-latex-manuscript") ||
    !ids.has("fx-phase159-c11-reconcile") ||
    !ids.has("fx-ewma-hedge-drag-regime") ||
    !ids.has("fx-hml-fx-stitch") ||
    !ids.has("hodge-iter-614-remaining-mt") ||
    !ids.has("soglia-fx-mcs-median12") ||
    !ids.has("soglia-fx-em-pre2015-holdout") ||
    !ids.has("pm-eth-sol-funding-spread-monitor") ||
    !ids.has("pm-complement-n80-replay") ||
    !ids.has("kalshi-quoting-immediate-cross-complete")
  ) {
    throw new Error("Canonical registry is missing finance #46/#47–#49, Hodge #75, SOGLIA #10/#11, Arb #47/#48, or Kalshi #16.");
  }
  if (
    !ids.has("fx-hml-fx-phase161") ||
    !ids.has("fx-hml-fx-nested-span") ||
    !ids.has("fx-ewma-mechanism-holm-sign") ||
    !ids.has("fx-gfc-n7-not-tested") ||
    !ids.has("fx-ratedisp-ablation") ||
    !ids.has("fx-harx-ratedisp-g10") ||
    !ids.has("fx-harx-dist-tail") ||
    !ids.has("fx-hash-chain-provenance-r17") ||
    !ids.has("hodge-iter-615-weierstrass") ||
    !ids.has("soglia-fx-as-caviar") ||
    !ids.has("soglia-fx-vol-race") ||
    !ids.has("soglia-fx-turnover-genuine-null") ||
    !ids.has("soglia-fx-crisis-invariance") ||
    !ids.has("kalshi-no-arb-frontier")
  ) {
    throw new Error("Canonical registry is missing finance #50/#51, Hodge #77, SOGLIA #12, or Kalshi #18.");
  }
  if (
    !ids.has("fx-ppp-nfci-span") ||
    !ids.has("fx-ewma-nfci-mechanism") ||
    !ids.has("fx-lmw-downside-capm") ||
    !ids.has("fx-bai-perron-gfc-break") ||
    !ids.has("fx-aud-loo-robust-disp") ||
    !ids.has("fx-gbpusd-cw-diag") ||
    !ids.has("fx-harq-dist-horizon") ||
    !ids.has("fx-vol-managed-utility") ||
    !ids.has("fx-hash-chain-provenance-r18") ||
    !ids.has("hodge-iter-616-lmhs") ||
    !ids.has("kalshi-near-miss-event-time") ||
    !ids.has("kalshi-maker-queue-adverse-fill-sim") ||
    !ids.has("pm-complement-closed-window") ||
    !ids.has("deribit-hl-carry-basis-after-cost") ||
    !ids.has("soglia-fx-median60-har") ||
    !ids.has("soglia-fx-gjr-fhs-msgarch") ||
    !ids.has("soglia-fx-rv20-hml-volnorm")
  ) {
    throw new Error("Canonical registry is missing finance #52/#53, Hodge #79, Kalshi #19/#20, Arb #49/#51, or SOGLIA #13.");
  }
  if (
    !ids.has("fx-lmw-fm-gmm") ||
    !ids.has("fx-gfc-split-span") ||
    !ids.has("fx-cip-proxy-audit") ||
    !ids.has("fx-crps-placebo-repair") ||
    !ids.has("fx-robust-disp-g10") ||
    !ids.has("fx-te-utility-decomp") ||
    !ids.has("fx-gilt-sov-spillover") ||
    !ids.has("fx-hash-chain-provenance-r19") ||
    !ids.has("hodge-iter-617-lefschetz") ||
    !ids.has("deribit-hl-carry-basis-lookback-2024") ||
    !ids.has("pm-structural-identity-rate10x") ||
    !ids.has("kalshi-poly-matched-binary-cross-venue") ||
    !ids.has("soglia-fx-horizon-median-curve") ||
    !ids.has("soglia-fx-caviar-cc-cluster") ||
    !ids.has("soglia-fx-hml-vol-persistence")
  ) {
    throw new Error("Canonical registry is missing finance #54/#55, Hodge #81, Arb #52/#53, Kalshi #22, or SOGLIA #14.");
  }
}
