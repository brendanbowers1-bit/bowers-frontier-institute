import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, normalize } from "node:path";

const basePath = "/bowers-frontier-institute";
const distDir = new URL("../dist/", import.meta.url);
const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".json", "application/json; charset=utf-8"],
]);

const toDistPath = (urlPath) => {
  let path = urlPath;
  if (path === basePath || path === `${basePath}/`) {
    path = "/index.html";
  } else if (path.startsWith(`${basePath}/`)) {
    path = path.slice(basePath.length);
  }

  const normalized = normalize(path).replace(/^(\.\.(\/|\\|$))+/, "");
  return new URL(`.${normalized}`, distDir);
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://127.0.0.1");
    const fileUrl = toDistPath(url.pathname);
    const body = await readFile(fileUrl);
    response.writeHead(200, {
      "content-type": contentTypes.get(extname(fileUrl.pathname)) ?? "application/octet-stream",
    });
    response.end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
});

const listen = () =>
  new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(server.address().port));
  });

const close = () =>
  new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });

const fetchText = async (origin, path) => {
  const response = await fetch(`${origin}${path}`);
  if (!response.ok) {
    throw new Error(`${path} returned ${response.status}`);
  }
  return response.text();
};

const port = await listen();
const origin = `http://127.0.0.1:${port}`;

try {
  const html = await fetchText(origin, `${basePath}/`);
  if (!html.includes('id="root"')) {
    throw new Error("Built HTML is missing the React root element.");
  }

  const assets = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((asset) => asset.startsWith(`${basePath}/`));

  if (assets.length === 0) {
    throw new Error("Built HTML does not reference any base-prefixed local assets.");
  }

  let combined = html;
  for (const asset of assets) {
    combined += await fetchText(origin, asset);
  }

  for (const requiredText of [
    "BR3N",
    "Macro command for currency, risk, and capital decisions.",
    "Weekly trade discovery",
    "Best-fit setup workflow",
    "No execution surface",
    "BTC breakout continuation watchlist",
  ]) {
    if (!combined.includes(requiredText)) {
      throw new Error(`Built output is missing expected text: ${requiredText}`);
    }
  }

  for (const anchor of ["overview", "markets", "risk", "exposure", "rates", "signals"]) {
    const idPattern = new RegExp(`id\\s*[:=]\\s*[\`"']${anchor}[\`"']`);
    if (!idPattern.test(combined)) {
      throw new Error(`Built output is missing nav target: #${anchor}`);
    }
  }

  const research = await fetchText(origin, `${basePath}/research.html`);
  if (!research.includes('id="root"') || !/assets\/research-[^"]+\.js/.test(research)) {
    throw new Error("Research HTML is missing the dedicated entry.");
  }

  const hypotheses = JSON.parse(await fetchText(origin, `${basePath}/research/hypotheses.json`));
  if (hypotheses.noLiveFetchAtRuntime !== true || hypotheses.hypotheses?.length < 47) {
    throw new Error("Published hypotheses.json must be a pinned 47-hypothesis registry.");
  }
  const statusPage = await fetchText(origin, `${basePath}/research-status.html`);
  const statusJson = JSON.parse(await fetchText(origin, `${basePath}/research-status.json`));
  if (!statusPage.includes('id="research-status"') || !statusPage.includes("<h1>Research status</h1>")) {
    throw new Error("Published research-status.html is missing the status landmark.");
  }
  if (
    statusJson.research !== hypotheses.hypotheses.length ||
    !statusPage.includes(`data-research="${statusJson.research}"`) ||
    !statusPage.includes(`data-falsification="${statusJson.falsification}"`)
  ) {
    throw new Error("Published research-status page drifted from the pinned registries.");
  }
  const hodge = hypotheses.hypotheses.find((item) => item.id === "hodge-picard-bound");
  if (!hodge?.metrics?.[0]?.value?.includes("[10, 13]") || hodge.status !== "open" || hodge.n !== 9) {
    throw new Error("Published hypotheses.json is missing the Hodge Picard bound [10, 13] from PR #35.");
  }
  const regime = hypotheses.hypotheses.find((item) => item.id === "fx-regime-conditional-var");
  if (!regime?.metrics?.[0]?.value?.includes("4/6") || regime.status !== "open") {
    throw new Error("Published hypotheses.json is missing Round 6 regime VaR PASS 4/6.");
  }
  const endHdg = hypotheses.hypotheses.find((item) => item.id === "hodge-end-hdg");
  if (endHdg?.n !== 103 || endHdg.metrics?.[0]?.value !== "Q" || endHdg.status !== "open") {
    throw new Error("Published hypotheses.json is missing Hodge #41 End_Hdg(T)=Q with 103 classes.");
  }
  const harRsV2 = hypotheses.hypotheses.find((item) => item.id === "fx-har-rs-v2");
  if (harRsV2?.status !== "falsified" || !harRsV2.metrics?.[0]?.value?.includes("2/6")) {
    throw new Error("Published hypotheses.json is missing HAR-RS v2 FALSIFIED 2/6.");
  }
  const nuFloor = hypotheses.hypotheses.find((item) => item.id === "fx-regime-var-nu-12");
  if (!nuFloor?.metrics?.[0]?.value?.includes("5/6") || nuFloor.status !== "open") {
    throw new Error("Published hypotheses.json is missing ν≥12 VaR PASS 5/6.");
  }
  const inventory = hypotheses.hypotheses.find((item) => item.id === "kalshi-inventory-quoting");
  if (inventory?.n !== 556 || !inventory.metrics?.[2]?.value?.includes("−$1.39")) {
    throw new Error("Published hypotheses.json is missing Kalshi #8 inventory FAIL CI [−$1.39, −$0.25].");
  }
  const fivefold = hypotheses.hypotheses.find((item) => item.id === "hodge-fivefold-123");
  if (fivefold?.n !== 123 || !fivefold.metrics?.[1]?.value?.includes("123")) {
    throw new Error("Published hypotheses.json is missing Hodge #42 fivefold correction 126→123.");
  }
  const fermat = hypotheses.hypotheses.find((item) => item.id === "hodge-fermat-404");
  if (fermat?.n !== 404 || fermat.metrics?.[0]?.value !== "Q(i)") {
    throw new Error("Published hypotheses.json is missing Hodge #42 Fermat×Fermat 404.");
  }
  const garchEvt = hypotheses.hypotheses.find((item) => item.id === "fx-eurchf-garch-evt");
  if (garchEvt?.n !== 6804 || garchEvt.metrics?.[0]?.value !== "66") {
    throw new Error("Published hypotheses.json is missing Finance #15 GARCH-EVT PASS 66 exceptions.");
  }
  const toxicity = hypotheses.hypotheses.find((item) => item.id === "kalshi-quoting-toxicity");
  if (toxicity?.n !== 556 || !toxicity.metrics?.[2]?.value?.includes("−$0.89")) {
    throw new Error("Published hypotheses.json is missing Kalshi #9 toxicity FAIL CI [−$0.89, −$0.36].");
  }
  const timeDecay = hypotheses.hypotheses.find((item) => item.id === "kalshi-near-res-time-decay");
  if (timeDecay?.n !== 200 || !/FALSIFIED/.test(timeDecay.verdict ?? "")) {
    throw new Error("Published hypotheses.json is missing Arb #36 time-decay FALSIFIED at n=200.");
  }
  const oracleLate = hypotheses.hypotheses.find((item) => item.id === "pm-btc15m-spot-oracle-late");
  if (oracleLate?.n !== 22 || !/FAIL-N/.test(oracleLate.verdict ?? "")) {
    throw new Error("Published hypotheses.json is missing Arb #37 late-oracle FAIL-N at n=22.");
  }
  const robustness = hypotheses.hypotheses.find((item) => item.id === "fx-eurchf-garch-evt-robustness");
  if (!robustness?.metrics?.[0]?.value?.includes("8/15") || robustness.status !== "open") {
    throw new Error("Published hypotheses.json is missing Finance #16 GARCH-EVT robustness PASS 8/15.");
  }
  const harPca = hypotheses.hypotheses.find((item) => item.id === "fx-har-pca-factor");
  if (harPca?.status !== "falsified" || !harPca.metrics?.[0]?.value?.includes("4/6")) {
    throw new Error("Published hypotheses.json is missing Finance #17 HAR-PCA FALSIFIED.");
  }
  const pit = hypotheses.hypotheses.find((item) => item.id === "fx-pit-phase144");
  if (pit?.n !== 2 || !pit.metrics?.[0]?.value?.includes("c5e67f4273625235")) {
    throw new Error("Published hypotheses.json is missing Finance #18 frozen phase133 SHA-256.");
  }
  const onesided = hypotheses.hypotheses.find((item) => item.id === "kalshi-quoting-onesided-lag-idle");
  if (onesided?.n !== 556 || !onesided.metrics?.[2]?.value?.includes("−$1.59")) {
    throw new Error("Published hypotheses.json is missing Kalshi #10 onesided-lag-idle FAIL CI [−$1.59, −$0.62].");
  }
  const vrp = hypotheses.hypotheses.find((item) => item.id === "fx-vrp-dispersion-proxy");
  if (vrp?.n !== 40824 || vrp.metrics?.[1]?.value !== "0.001687" || vrp.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Finance #19 VRP PASS 6/6 p=0.001687.");
  }
  const shrink = hypotheses.hypotheses.find((item) => item.id === "fx-har-shrink-factor");
  if (shrink?.status !== "falsified" || shrink.metrics?.[2]?.value !== "0.430542") {
    throw new Error("Published hypotheses.json is missing Finance #22 HAR-shrink DM p=0.430542.");
  }
  const hodge605 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-605-product-formula");
  if (hodge605?.metrics?.[0]?.value !== "103" || hodge605.metrics?.[2]?.value !== "404") {
    throw new Error("Published hypotheses.json is missing Hodge #57 product formula 103/123/404.");
  }
  const xiBound = hypotheses.hypotheses.find((item) => item.id === "fx-garch-evt-xi-bound");
  if (xiBound?.status !== "falsified" || xiBound.metrics?.[2]?.value !== "92" || xiBound.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Finance #24 ξ-bound FALSIFIED 4/6 with EURCHF 92.");
  }
  const vrpPlacebo = hypotheses.hypotheses.find((item) => item.id === "fx-vrp-robust-placebo");
  if (vrpPlacebo?.n !== 40824 || !vrpPlacebo.metrics?.[1]?.value?.includes("0.097152")) {
    throw new Error("Published hypotheses.json is missing Finance #25 VRP placebo 0.097152.");
  }
  const hodge608 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-608-k3-mt-kummer");
  if (hodge608?.n !== 202 || hodge608.metrics?.[1]?.value !== "2 & 6" || hodge608.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Hodge #64 S₃×F=202 and BBF discs 2 & 6.");
  }
  const oos = hypotheses.hypotheses.find((item) => item.id === "fx-vrp-oos-spa");
  if (oos?.status !== "falsified" || !oos.metrics?.[2]?.value?.includes("0.19933")) {
    throw new Error("Published hypotheses.json is missing Finance #27 VRP OOS SPA FALSIFIED 0.19933.");
  }
  const rw = hypotheses.hypotheses.find((item) => item.id === "fx-romano-wolf-ledger");
  if (rw?.metrics?.[0]?.value !== "16/44" || rw.metrics?.[1]?.value !== "1/15") {
    throw new Error("Published hypotheses.json is missing Finance #29 Romano–Wolf 16/44 and 1/15.");
  }
  const academic = hypotheses.hypotheses.find((item) => item.id === "fx-phase147-academic-suite");
  if (academic?.n !== 55 || academic.metrics?.[0]?.value !== "55 / 6") {
    throw new Error("Published hypotheses.json is missing Finance #30 55-paper / 6-challenge suite.");
  }
  const hodge610 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-610-remaining-weil");
  if (hodge610?.metrics?.[1]?.value !== "5 / 3 / 2" || hodge610.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Hodge #67 remaining discs 5 / 3 / 2.");
  }
  const joint = hypotheses.hypotheses.find((item) => item.id === "fx-phase150-grand-joint");
  if (joint?.n !== 41 || joint.metrics?.[0]?.value !== "6/41") {
    throw new Error("Published hypotheses.json is missing Finance #35 grand joint RW 6/41.");
  }
  const utility = hypotheses.hypotheses.find((item) => item.id === "fx-phase151-utility-frontier");
  if (utility?.metrics?.[0]?.value !== "0/20" || utility.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Finance #37 Family G 0/20.");
  }
  const hodge612 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-612-type13");
  if (hodge612?.metrics?.[0]?.value !== "(1, 6, 1)" || hodge612.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Hodge #71 type-(1,3) (1, 6, 1).");
  }
  const orthoRobust = hypotheses.hypotheses.find((item) => item.id === "fx-eurchf-ortho-robust");
  if (orthoRobust?.status !== "falsified" || !orthoRobust.metrics?.[0]?.value?.includes("4/6")) {
    throw new Error("Published hypotheses.json is missing Finance #38 EURCHF ortho 4/6 FALSIFIED.");
  }
  const prereg = hypotheses.hypotheses.find((item) => item.id === "fx-phase157-2027-prereg");
  if (prereg?.n !== 3 || !/PRE-REG/.test(prereg.verdict ?? "")) {
    throw new Error("Published hypotheses.json is missing Finance #45 sealed 2027 PRE-REG.");
  }
  const hodge613 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-613-type13-cm");
  if (hodge613?.metrics?.[0]?.value !== "64 / 4 / 2500" || hodge613.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Hodge #73 type-(1,3) CM discs 64 / 4 / 2500.");
  }
  const sogliaRegime = hypotheses.hypotheses.find((item) => item.id === "soglia-fx-regime-sign");
  if (sogliaRegime?.metrics?.[2]?.value !== "24/24") {
    throw new Error("Published hypotheses.json is missing SOGLIA #8 abs-move genuine_null 24/24.");
  }
  const scanner = hypotheses.hypotheses.find((item) => item.id === "kalshi-structural-scanner");
  if (scanner?.n !== 136536) {
    throw new Error("Published hypotheses.json is missing Kalshi #13 136,536-market census.");
  }
  const hodge614 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-614-remaining-mt");
  if (hodge614?.metrics?.[0]?.value !== "SU(2,2)" || hodge614.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Hodge #75 remaining Weil MT SU(2,2).");
  }
  const c11Reconcile = hypotheses.hypotheses.find((item) => item.id === "fx-phase159-c11-reconcile");
  if (c11Reconcile?.status !== "falsified" || !/claim_upgraded=false/.test(c11Reconcile.verdict ?? "")) {
    throw new Error("Published hypotheses.json is missing Finance #48 C11 stay-FALSIFIED reconcile.");
  }
  const kalshiCross = hypotheses.hypotheses.find((item) => item.id === "kalshi-quoting-immediate-cross-complete");
  if (kalshiCross?.n !== 2016 || kalshiCross.status !== "falsified") {
    throw new Error("Published hypotheses.json is missing Kalshi #16 immediate-cross OOS FAIL.");
  }
  const hodge611 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-611-van-geemen");
  if (hodge611?.metrics?.[0]?.value !== "(2, 4, 2)" || hodge611.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Hodge #69 half-twist (2, 4, 2).");
  }
  const power = hypotheses.hypotheses.find((item) => item.id === "arb-power-audit-n2854");
  if (power?.n !== 2854) {
    throw new Error("Published hypotheses.json is missing Arb #40 n80=2854.");
  }
  const kalshiTape = hypotheses.hypotheses.find((item) => item.id === "kalshi-maker-spread-n556");
  if (kalshiTape?.n !== 556 || !kalshiTape.metrics?.[2]?.value?.includes("−$2.04")) {
    throw new Error("Published hypotheses.json is missing Kalshi #7 n=556 CI [−$2.04, −$0.94].");
  }
  const heavyTail = hypotheses.hypotheses.find((item) => item.id === "fx-heavy-tail-var");
  if (!heavyTail?.metrics?.[0]?.value?.includes("3/6") || heavyTail.status !== "falsified") {
    throw new Error("Published hypotheses.json is missing the Round 5 heavy-tail 3/6 falsification.");
  }
  const funding = hypotheses.hypotheses.find((item) => item.id === "hl-funding-carry");
  if (!funding?.verdict?.includes("FAIL-N") || funding.n !== 16) {
    throw new Error("Published hypotheses.json is missing the crypto-lab FAIL-N n=16 row.");
  }
  const maker = hypotheses.hypotheses.find((item) => item.id === "kalshi-maker-spread");
  if (!maker?.metrics?.[0]?.value?.includes("−111") || maker.n !== 327) {
    throw new Error("Published hypotheses.json is missing the Kalshi maker −111 bps / n=327 holdout.");
  }
  const fxRv = hypotheses.hypotheses.find((item) => item.id === "fx-realized-vol");
  if (!/No robust winner/i.test(fxRv?.verdict ?? "")) {
    throw new Error("Published hypotheses.json is missing the FX realized-vol no-robust-winner verdict.");
  }
  const fade = hypotheses.hypotheses.find((item) => item.id === "fade-the-favorite");
  if (!fade?.metrics?.[0]?.value?.includes("−706")) {
    throw new Error("Published hypotheses.json is missing the fade-the-favorite −706 bps verdict.");
  }
  const hodge616 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-616-lmhs");
  if (!/not admissible/i.test(hodge616?.verdict ?? "") || hodge616.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Hodge #79 non-admissible normal function.");
  }
  const hodge617 = hypotheses.hypotheses.find((item) => item.id === "hodge-iter-617-lefschetz");
  if (!/unrestricted Hodge remains open/i.test(hodge617?.verdict ?? "") || hodge617.unmergedStacked !== true) {
    throw new Error("Published hypotheses.json is missing Hodge #81 Lefschetz pin.");
  }
  const fillSim = hypotheses.hypotheses.find((item) => item.id === "kalshi-maker-queue-adverse-fill-sim");
  if (fillSim?.n !== 586 || fillSim.status !== "falsified") {
    throw new Error("Published hypotheses.json is missing Kalshi #20 maker fill-sim FAIL.");
  }

  const falsificationPage = await fetchText(origin, `${basePath}/falsification.html`);
  if (!falsificationPage.includes('id="root"') || !/assets\/falsification-[^"]+\.js/.test(falsificationPage)) {
    throw new Error("Falsification HTML is missing the dedicated entry.");
  }

  const methodsPage = await fetchText(origin, `${basePath}/methods.html`);
  if (
    !methodsPage.includes('id="root"') ||
    !/assets\/methods-[^"]+\.js/.test(methodsPage) ||
    !methodsPage.includes('href="#methods-article"')
  ) {
    throw new Error("Methods HTML is missing the dedicated entry and skip landmark.");
  }

  const falsifiedPage = await fetchText(origin, `${basePath}/falsified.html`);
  if (
    !falsifiedPage.includes('id="root"') ||
    !/assets\/falsified-[^"]+\.js/.test(falsifiedPage) ||
    !falsifiedPage.includes('href="#what-we-falsified"')
  ) {
    throw new Error("Falsified HTML is missing the dedicated entry and skip landmark.");
  }

  const falsification = JSON.parse(await fetchText(origin, `${basePath}/research/falsification.json`));
  if (falsification.notATradingEdge !== true || falsification.hypotheses?.length < 84) {
    throw new Error("Published falsification.json must be a pinned 84-row paper registry.");
  }
  const counts = falsification.statusCounts;
  if (counts.FALSIFIED < 31 || counts["FAIL-N"] < 8 || counts.UNSCORED < 6 || counts.PASS < 39) {
    throw new Error("Published falsification.json has unexpected status counts.");
  }
  const makerRow = falsification.hypotheses.find((item) => item.id === "kalshi-maker-spread-queue-as-v1");
  if (makerRow?.displayStatus !== "FAIL-N" || makerRow.n !== 327) {
    throw new Error("Maker row must display FAIL-N at n=327.");
  }
  const pass = falsification.hypotheses.find((item) => item.id === "fx-rv-horizon-5-22-v1");
  if (pass?.displayStatus !== "PASS" || !/not a trading edge/i.test(pass.verdict)) {
    throw new Error("Finance PASS row must deny a trading edge.");
  }

  const publicRegistry = JSON.parse(await fetchText(origin, `${basePath}/registry.json`));
  if (publicRegistry.counts?.research !== hypotheses.hypotheses.length) {
    throw new Error("Published registry.json research count must match hypotheses.json.");
  }
  if (publicRegistry.counts?.falsification !== falsification.hypotheses.length) {
    throw new Error("Published registry.json falsification count must match the UI book.");
  }
  if (
    publicRegistry.counts.statusCounts.FALSIFIED !== counts.FALSIFIED ||
    publicRegistry.counts.statusCounts["FAIL-N"] !== counts["FAIL-N"] ||
    publicRegistry.counts.statusCounts.UNSCORED !== counts.UNSCORED ||
    publicRegistry.counts.statusCounts.PASS !== counts.PASS
  ) {
    throw new Error("Published registry.json statusCounts must match the UI.");
  }

  const csv = await fetchText(origin, `${basePath}/registry.csv`);
  if (!csv.startsWith("id,book,lab,title") || !csv.includes("fx-garch-evt-xi-bound")) {
    throw new Error("Published registry.csv must match the public registry schema.");
  }
  const replication = JSON.parse(await fetchText(origin, `${basePath}/replication-manifest.json`));
  if (!Array.isArray(replication.entries) || replication.count !== replication.entries.length) {
    throw new Error("Published replication-manifest.json must list audit entries.");
  }
  const hashChainPass = replication.entries.some((item) => item.hashChainStatus === "pass");
  if (!hashChainPass) {
    throw new Error("Published replication-manifest.json must include a hash-chain PASS row.");
  }
  const survival = JSON.parse(await fetchText(origin, `${basePath}/survival-summary.json`));
  if (survival.tested !== falsification.hypotheses.length || survival.genuineNullPublished !== 2) {
    throw new Error("Published survival-summary.json must match the falsification book and genuine_null=2.");
  }
  const atom = await fetchText(origin, `${basePath}/feed.xml`);
  if (!atom.includes("http://www.w3.org/2005/Atom") || !atom.includes("Not a trading feed")) {
    throw new Error("Published feed.xml must be a paper-only Atom feed.");
  }

  const citation = await fetchText(origin, `${basePath}/CITATION.cff`);
  if (!citation.includes("cff-version: 1.2.0") || !/not a trading edge/i.test(citation)) {
    throw new Error("Published CITATION.cff must stay paper-only with a trading-edge denial.");
  }

  const dashboardSummary = JSON.parse(await fetchText(origin, `${basePath}/dashboard-registry-summary.json`));
  if (
    dashboardSummary.research !== hypotheses.hypotheses.length ||
    dashboardSummary.falsification !== falsification.hypotheses.length ||
    dashboardSummary.freshnessTips?.finance !== 55 ||
    dashboardSummary.freshnessTips?.hodge !== 81 ||
    dashboardSummary.freshnessTips?.kalshi !== 22 ||
    dashboardSummary.freshnessTips?.arb !== 53 ||
    dashboardSummary.freshnessTips?.soglia !== 14
  ) {
    throw new Error("Published dashboard-registry-summary.json must match registry counts and Hodge #81.");
  }

  const health = JSON.parse(await fetchText(origin, `${basePath}/health.json`));
  if (health.registry?.hypothesisCount !== falsification.hypotheses.length || health.errorTrackerDsnConfigured !== false) {
    throw new Error("Published health.json must report registry counts without a DSN.");
  }
  if (health.monitoring?.noSecretRequired !== true) {
    throw new Error("Published health.json must advertise the no-secret monitoring fallback.");
  }

  console.log("GitHub Pages smoke test passed.");
} finally {
  await close();
}
