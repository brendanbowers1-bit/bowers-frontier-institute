import { expect, test } from "@playwright/test";

test("research page counts match pinned hypotheses.json", async ({ page, request }) => {
  const json = await request.get("/research/hypotheses.json");
  expect(json.ok()).toBeTruthy();
  const payload = await json.json();
  expect(payload.noLiveFetchAtRuntime).toBe(true);
  expect(payload.hypotheses.length).toBeGreaterThanOrEqual(36);

  const byId = Object.fromEntries(payload.hypotheses.map((item) => [item.id, item]));
  expect(byId["hodge-picard-bound"].metrics[0].value).toContain("[10, 13]");
  expect(byId["hodge-picard-bound"].n).toBe(9);
  expect(byId["hodge-end-hdg"].metrics[0].value).toBe("Q");
  expect(byId["hodge-end-hdg"].n).toBe(103);
  expect(byId["fx-har-rs-v2"].status).toBe("falsified");
  expect(byId["fx-har-rs-v2"].metrics[0].value).toContain("2/6");
  expect(byId["fx-regime-var-nu-12"].metrics[0].value).toContain("5/6");
  expect(byId["fx-eurchf-evt-pot"].metrics[0].value).toBe("55");
  expect(byId["kalshi-inventory-quoting"].n).toBe(556);
  expect(byId["kalshi-inventory-quoting"].metrics[2].value).toContain("−$1.39");
  expect(byId["kalshi-shock-reversal"].n).toBe(200);
  expect(byId["kalshi-shock-reversal"].verdict).toMatch(/FALSIFIED/);
  expect(byId["kalshi-near-res-time-decay"].n).toBe(200);
  expect(byId["pm-btc15m-spot-oracle-late"].n).toBe(22);
  expect(byId["hodge-fivefold-123"].n).toBe(123);
  expect(byId["hodge-fermat-404"].n).toBe(404);
  expect(byId["hodge-hc-604-weil"].n).toBe(1);
  expect(byId["fx-eurchf-garch-evt"].metrics[0].value).toBe("66");
  expect(byId["fx-har-weekend-gap"].status).toBe("falsified");
  expect(byId["fx-har-common-factor"].metrics[0].value).toContain("4/6");
  expect(byId["kalshi-quoting-toxicity"].n).toBe(556);
  expect(byId["kalshi-quoting-lowvol"].metrics[2].value).toContain("−$1.28");
  expect(byId["fx-eurchf-garch-evt-robustness"].metrics[0].value).toContain("8/15");
  expect(byId["fx-har-pca-factor"].status).toBe("falsified");
  expect(byId["fx-pit-phase144"].metrics[0].value).toContain("c5e67f4273625235");
  expect(byId["kalshi-quoting-onesided-lag-idle"].metrics[2].value).toContain("−$1.59");
  expect(byId["fx-regime-conditional-var"].metrics[0].value).toContain("4/6");
  expect(byId["fx-eurchf-snb-garch"].status).toBe("falsified");
  expect(byId["fx-har-rs"].verdict).toMatch(/did not beat HAR-RV/i);
  expect(byId["kalshi-maker-spread-n556"].n).toBe(556);
  expect(byId["kalshi-maker-spread-n556"].metrics[2].value).toContain("−$2.04");
  expect(byId["fx-heavy-tail-var"].metrics[0].value).toContain("3/6");
  expect(byId["hl-funding-carry"].verdict).toContain("FAIL-N");
  expect(byId["hl-funding-carry"].n).toBe(16);

  const expectedFalsified = payload.hypotheses.filter((item) => item.status === "falsified").length;
  const expectedOpen = payload.hypotheses.filter((item) => item.status === "open").length;
  const expectedFailN = payload.hypotheses.filter((item) => /FAIL-N/.test(item.verdict)).length;

  await page.goto("/research.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Pre-registered hypotheses/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Provenance and reproducibility/i })).toBeVisible();
  await expect(page.getByTestId("provenance-phase133")).toHaveText(
    "c5e67f427362523541b041d0d2971791e6a65f16fdbf212ced649f006e41d67b",
  );
  await expect(page.locator(".research-card")).toHaveCount(payload.hypotheses.length);
  await expect(page.getByTestId("research-count-total")).toHaveText(String(payload.hypotheses.length));
  await expect(page.getByTestId("research-count-falsified")).toHaveText(String(expectedFalsified));
  await expect(page.getByTestId("research-count-open")).toHaveText(String(expectedOpen));
  await expect(page.getByTestId("research-count-fail-n")).toHaveText(String(expectedFailN));
  await expect(page.getByText("[10, 13]", { exact: true })).toBeVisible();
  await expect(page.getByText("End_Hdg(T)", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("103", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("123", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("404", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("FAIL-N").first()).toBeVisible();
  await expect(page.getByText("5/6 pairs").first()).toBeVisible();
  await expect(page.getByText("2/6 pairs").first()).toBeVisible();
  await expect(page.getByText("4/6 pairs").first()).toBeVisible();
  await expect(page.getByText("3/6 pairs").first()).toBeVisible();
  await expect(page.getByText("[−$2.04, −$0.94]", { exact: true })).toBeVisible();
  await expect(page.getByText("[−$1.39, −$0.25]", { exact: true })).toBeVisible();
  await expect(page.getByText("[−$0.89, −$0.36]", { exact: true })).toBeVisible();
  await expect(page.getByText("[−$1.28, −$0.60]", { exact: true })).toBeVisible();
  await expect(page.getByText("[−$1.59, −$0.62]", { exact: true })).toBeVisible();
  await expect(page.getByText("8/15").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "bfi-finance-lab#16" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/16",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#18" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/18",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#19" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/19",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#20" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/20",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#21" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/21",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#22" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/22",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#23" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/23",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#24" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/24",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#25" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/25",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#27" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/27",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#28" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/28",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#29" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/29",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#30" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/30",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#31" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/31",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#35" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/35",
  );
  await expect(page.getByRole("link", { name: "bowers-frontier-institute#57" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/57",
  );
  await expect(page.getByRole("link", { name: "bowers-frontier-institute#61" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/61",
  );
  await expect(page.getByRole("link", { name: "bowers-frontier-institute#64" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/64",
  );
  await expect(page.getByRole("link", { name: "bowers-frontier-institute#66" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/66",
  );
  await expect(page.getByRole("link", { name: "bowers-frontier-institute#67" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/67",
  );
  await expect(page.getByRole("link", { name: "bowers-frontier-institute#69" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/69",
  );
  await expect(page.getByRole("link", { name: "bowers-frontier-institute#71" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bowers-frontier-institute/pull/71",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#37" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/37",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-agents#7" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-agents/pull/7",
  );
  await expect(page.getByTestId("unmerged-fx-vrp-dispersion-proxy")).toBeVisible();
  await expect(page.getByTestId("unmerged-fx-har-shrink-factor")).toBeVisible();
  await expect(page.getByTestId("unmerged-fx-garch-evt-xi-bound")).toBeVisible();
  await expect(page.getByTestId("unmerged-fx-vrp-robust-placebo")).toBeVisible();
  await expect(page.getByTestId("unmerged-fx-vrp-oos-spa")).toBeVisible();
  await expect(page.getByTestId("unmerged-fx-romano-wolf-ledger")).toBeVisible();
  await expect(page.getByTestId("unmerged-hodge-iter-610-remaining-weil")).toBeVisible();
  await expect(page.getByTestId("unmerged-fx-phase150-grand-joint")).toBeVisible();
  await expect(page.getByTestId("unmerged-hodge-iter-611-van-geemen")).toBeVisible();
  await expect(page.getByTestId("unmerged-hodge-iter-612-type13")).toBeVisible();
  await expect(page.getByTestId("unmerged-fx-phase151-utility-frontier")).toBeVisible();
  await expect(page.getByTestId("grand-joint-rw")).toBeVisible();
  await expect(page.getByTestId("grand-joint-primary")).toHaveText("6/41");
  await expect(page.getByTestId("grand-joint-af-primary")).toHaveText("10/53");
  await expect(page.getByTestId("power-badge-historical-n80")).toHaveText("underpowered");
  await expect(page.getByTestId("weil-obstruction-map")).toBeVisible();
  await expect(page.getByTestId("weil-unrestricted-open")).toContainText("open");
  await expect(page.getByTestId("weil-half-twist")).toContainText("not K3 type");
  await expect(page.getByTestId("weil-type13")).toBeVisible();
  await expect(page.getByTestId("lineage-cmd-fx-garch-evt-xi-bound")).toContainText(
    "python3 scripts/validate_fx_garch_evt_xi_bound.py",
  );
  await expect(page.getByText("0.097152").first()).toBeVisible();
  await expect(page.getByText("2 & 6", { exact: true })).toBeVisible();
  await expect(page.getByText("0.430542", { exact: true })).toBeVisible();
  await expect(page.getByText("6/6 pairs").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "bfi-kalshi-mm#10" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-kalshi-mm/pull/10",
  );
  await expect(page.getByRole("heading", { name: /Hyperliquid funding-carry/i })).toBeVisible();
  await expect(page.getByRole("link", { name: "bfi-finance-lab#15" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/15",
  );
  await expect(page.getByRole("link", { name: "bfi-kalshi-mm#9" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-kalshi-mm/pull/9",
  );
  await expect(page.getByRole("link", { name: "bfi-kalshi-mm#8" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-kalshi-mm/pull/8",
  );
  await expect(page.getByRole("link", { name: "bfi-kalshi-mm#7" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-kalshi-mm/pull/7",
  );
  await expect(page.getByRole("link", { name: "How this was scored" })).toHaveCount(payload.hypotheses.length);
});

test("research results page publishes falsified holdouts with source PRs", async ({ page }) => {
  await page.goto("/research.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveTitle(/Research results/i);
  await expect(page.getByRole("heading", { name: /Pre-registered hypotheses/i })).toBeVisible();
  await expect(page.getByText("−111 bps", { exact: true })).toBeVisible();
  await expect(page.getByText("−706 bps")).toBeVisible();
  await expect(page.getByText("−20.01 bps")).toBeVisible();
  await expect(page.getByRole("heading", { name: /FX realized-vol/i })).toBeVisible();
  await expect(page.getByText("No robust winner")).toBeVisible();
  await expect(page.getByText("every candidate is worse than random walk")).toBeVisible();
  await expect(page.getByRole("link", { name: "bfi-arbitrage#16" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/16",
  );
  await expect(page.getByRole("link", { name: "bfi-arbitrage#10" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/10",
  );
  await expect(page.getByRole("link", { name: "bfi-arbitrage#13" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/13",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#10" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/10",
  );
  await expect(page.getByRole("link", { name: "bfi-finance-lab#9" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/9",
  );

  const jsonLd = JSON.parse(
    await page.locator('script[type="application/ld+json"]').evaluate((el) => el.textContent),
  );
  const types = (jsonLd["@graph"] ?? []).map((node) => node["@type"]);
  expect(types).toContain("Organization");
  expect(types).toContain("ScholarlyArticle");
  expect(types).toContain("ResearchProject");
  expect(types).toContain("Dataset");
  await page.getByTestId("copy-bibtex-ecb-usd-major-walk-forward").click();
  await expect(page.getByTestId("copy-bibtex-ecb-usd-major-walk-forward-status")).toHaveText("Copied");
});

test("Portuguese locale translates dashboard and research chrome", async ({ page }) => {
  await page.goto("/?lang=pt-PT", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Comando macro/i })).toBeVisible({
    timeout: 15_000,
  });
  await expect(page.getByRole("button", { name: "Português" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");

  await page.goto("/research.html?lang=pt-PT", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Hipóteses pré-registadas/i })).toBeVisible();
  await expect(page.getByText("Falsificada").first()).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");

  await page.goto("/trades.html?lang=pt-PT", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Quadro de operações/i })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");

  await page.goto("/falsification.html?lang=pt-PT", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Registo de falsificação/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Testes múltiplos, por laboratório/i })).toBeVisible();
  await expect(page.getByRole("group", { name: /Filtrar e ordenar/i })).toBeVisible();
  await expect(page.getByText("Não se reivindica vantagem de negociação")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");

  await page.goto("/methods.html?lang=pt-PT", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Como os resultados são pontuados/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pré-registo", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Proveniência e reprodutibilidade/i })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
});

test("falsification registry publishes FAIL-N, UNSCORED, PASS without a trading edge", async ({
  page,
  request,
}) => {
  const json = await request.get("/research/falsification.json");
  expect(json.ok()).toBeTruthy();
  const payload = await json.json();
  expect(payload.notATradingEdge).toBe(true);
  const expectedTotal =
    payload.statusCounts.FALSIFIED +
    payload.statusCounts["FAIL-N"] +
    payload.statusCounts.UNSCORED +
    payload.statusCounts.PASS;
  expect(payload.hypotheses).toHaveLength(expectedTotal);
  expect(payload.hypotheses.length).toBeGreaterThanOrEqual(43);
  expect(payload.statusCounts.FALSIFIED).toBeGreaterThanOrEqual(24);
  expect(payload.statusCounts["FAIL-N"]).toBeGreaterThanOrEqual(8);
  expect(payload.statusCounts.UNSCORED).toBeGreaterThanOrEqual(3);
  expect(payload.statusCounts.PASS).toBeGreaterThanOrEqual(8);

  const byId = Object.fromEntries(payload.hypotheses.map((item) => [item.id, item]));
  expect(byId["fx-regime-conditional-var-99-v1"].displayStatus).toBe("PASS");
  expect(byId["fx-eurchf-snb-dummy-garch-var-99-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["fx-har-rs-semivariance-v1"].displayStatus).toBe("PASS");
  expect(byId["kalshi-shock-reversal-volume-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["kalshi-shock-reversal-volume-v1"].n).toBe(200);
  expect(byId["fx-har-rs-semivariance-v2"].displayStatus).toBe("FALSIFIED");
  expect(byId["fx-regime-var-nu-floor-12-v1"].displayStatus).toBe("PASS");
  expect(byId["fx-eurchf-evt-pot-var-99-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["kalshi-inventory-as-quoting-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["kalshi-inventory-as-quoting-v1"].labVerdict).toBe("FAIL");
  expect(byId["kalshi-near-res-time-decay-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["kalshi-near-res-time-decay-v1"].n).toBe(200);
  expect(byId["pm-btc15m-spot-oracle-late-v1"].n).toBe(22);
  expect(byId["fx-eurchf-garch-evt-pot-var-99-v1"].displayStatus).toBe("PASS");
  expect(byId["fx-har-weekend-gap-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["fx-har-common-factor-v1"].displayStatus).toBe("PASS");
  expect(byId["kalshi-quoting-toxicity-filter-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["kalshi-quoting-lowvol-regime-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["fx-eurchf-garch-evt-robustness-v1"].displayStatus).toBe("PASS");
  expect(byId["fx-har-pca-factor-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["cross-venue-resolution-rule-divergence-v1"].displayStatus).toBe("FAIL-N");
  expect(byId["kalshi-quoting-onesided-lag-idle-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["kalshi-term-structure-inversion-v1"].displayStatus).toBe("FAIL-N");
  expect(byId["kalshi-momentum-category-v1"].displayStatus).toBe("FAIL-N");
  expect(byId["pm-btc15m-overreaction-volregime-v1"].displayStatus).toBe("FALSIFIED");
  expect(byId["kalshi-maker-spread-n556"].displayStatus).toBe("UNSCORED");
  expect(byId["kalshi-maker-spread-n556"].n).toBe(556);

  await page.goto("/falsification.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveTitle(/Falsification registry/i);
  await expect(page.getByRole("heading", { name: /Falsification registry/i })).toBeVisible();
  await expect(page.getByTestId("falsification-count-total")).toHaveText(String(expectedTotal));
  await expect(page.getByTestId("falsification-count-FALSIFIED")).toHaveText(
    String(payload.statusCounts.FALSIFIED),
  );
  await expect(page.getByTestId("falsification-count-FAIL-N")).toHaveText(
    String(payload.statusCounts["FAIL-N"]),
  );
  await expect(page.getByTestId("falsification-count-UNSCORED")).toHaveText(
    String(payload.statusCounts.UNSCORED),
  );
  await expect(page.getByTestId("falsification-count-PASS")).toHaveText(String(payload.statusCounts.PASS));
  await expect(page.getByRole("heading", { name: /Multiple testing, per lab/i })).toBeVisible();
  const financePanel = payload.multipleTesting.labs.find((row) => row.lab === "bfi-finance-lab");
  await expect(page.getByTestId("multiple-testing-tests-bfi-finance-lab")).toHaveText(String(financePanel.testsRun));
  await expect(page.getByTestId("multiple-testing-pass-bfi-finance-lab")).toHaveText(String(financePanel.passCount));
  await expect(page.getByTestId("multiple-testing-fp-bfi-finance-lab")).toHaveText(financePanel.expectedFalsePositives.toFixed(2));
  await expect(page.getByTestId("multiple-testing-holm-bfi-finance-lab")).toHaveText("0.0%");
  await expect(page.getByTestId("multiple-testing-fdr-bfi-finance-lab")).toHaveText("0.0%");
  await expect(page.getByTestId("published-ledger-holm5-Discovery")).toHaveText("9");
  await expect(page.getByTestId("published-ledger-bh5-Discovery")).toHaveText("12");
  await expect(page.getByTestId("published-ledger-holm5-Calibration")).toHaveText("4");
  await expect(page.getByTestId("published-ledger-bh5-Calibration")).toHaveText("6");
  await expect(page.getByTestId("romano-wolf-comparison")).toBeVisible();
  await expect(page.getByTestId("rw-holm5-Expanded discovery")).toHaveText("17");
  await expect(page.getByTestId("rw-rw5-Expanded discovery")).toHaveText("16");
  await expect(page.getByTestId("rw-rw5-Expanded calibration (Kupiec)")).toHaveText("1");
  await expect(page.getByTestId("rw-holm5-Academic Family A (over-hedging OOS)")).toHaveText("0");
  await expect(page.getByTestId("rw-holm5-Academic Family B (literature challenges)")).toHaveText("1");
  await expect(page.getByTestId("rw-rw5-Grand joint A–E")).toHaveText("6");
  await expect(page.getByTestId("grand-joint-rw")).toBeVisible();
  await expect(page.getByTestId("grand-joint-primary")).toHaveText("6/41");
  await expect(page.getByTestId("grand-joint-af-primary")).toHaveText("10/53");
  await expect(page.getByTestId("grand-joint-b5")).toHaveText("7/41");
  await expect(page.getByTestId("grand-joint-b20")).toHaveText("10/41");
  await expect(page.getByTestId("power-genuine-null-count")).toContainText("2");
  await expect(page.getByTestId("power-badge-kalshi-quoting-paired-flatten-v1")).toHaveText("FALSIFIED");
  await expect(page.getByRole("link", { name: "bfi-finance-lab#23" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/23",
  );
  await expect(page.getByTestId("unmerged-fx-vrp-dispersion-proxy-v1")).toBeVisible();
  await expect(page.getByTestId("unmerged-fx-har-shrink-factor-v1")).toBeVisible();
  await expect(page.getByTestId("unmerged-fx-garch-evt-xi-bound-v1")).toBeVisible();
  await expect(page.getByTestId("unmerged-fx-vrp-robust-placebo-v1")).toBeVisible();
  await expect(page.getByText(/not a trading edge/i).first()).toBeVisible();
  await expect(page.locator(".research-card")).toHaveCount(expectedTotal);
  await expect(page.getByText("FAIL-N", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("UNSCORED", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("PASS", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("No trading edge is claimed")).toBeVisible();
  await expect(page.getByText("−$2.04").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "bfi-arbitrage#16" }).first()).toHaveAttribute(
    "href",
    "https://github.com/brendanbowers1-bit/bfi-arbitrage/pull/16",
  );
  await expect(page.getByText("Evidence advancement denied").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "How this was scored" })).toHaveCount(expectedTotal);
  await page.getByTestId("falsification-open-kalshi-quoting-onesided-lag-idle-v1").click();
  await expect(page.getByTestId("falsification-drawer")).toBeVisible();
  await expect(page.getByTestId("falsification-drawer-n")).toContainText("556");
  await expect(page.getByTestId("falsification-drawer-ci")).not.toHaveText("—");
  await expect(page.getByTestId("falsification-drawer-sealed")).toHaveText("Sealed");
  await page.getByTestId("falsification-copy-verify").click();
  await expect(page.getByTestId("falsification-copy-status")).toHaveText("Copied");
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("falsification-drawer")).toBeHidden();

  await expect(page.getByTestId("falsification-filter")).toBeVisible();
  await expect(page.getByTestId("falsification-filter-count")).toHaveText(
    `Showing ${expectedTotal} of ${expectedTotal}`,
  );
  await page.getByTestId("falsification-filter-verdict").selectOption("FAIL-N");
  await expect(page.locator(".research-card")).toHaveCount(payload.statusCounts["FAIL-N"]);
  await expect(page.getByTestId("falsification-filter-count")).toHaveText(
    `Showing ${payload.statusCounts["FAIL-N"]} of ${expectedTotal}`,
  );
  await page.getByTestId("falsification-filter-reset").click();
  await page.getByTestId("falsification-filter-verdict").selectOption("RETIRED");
  await expect(page.getByTestId("spec-before-score-pm-structural-identity-rate10x-v1")).toBeVisible();
  await expect(page.locator(".research-card").first()).toBeVisible();
  await page.getByTestId("falsification-filter-reset").click();
  await page.getByTestId("falsification-filter-verdict").selectOption("FAIL");
  await expect(page.locator(".research-card")).toHaveCount(payload.statusCounts.FALSIFIED);
  await page.getByTestId("falsification-filter-reset").click();
  await page.getByTestId("falsification-filter-query").fill("cross-venue-resolution-rule");
  await expect(page.locator(".research-card")).toHaveCount(1);
  await expect(page.locator('[data-hypothesis-id="cross-venue-resolution-rule-divergence-v1"]')).toBeVisible();
  await page.getByTestId("falsification-filter-reset").click();
  await page.getByTestId("falsification-filter-lab").selectOption("bfi-kalshi-mm");
  const kalshiCount = payload.hypotheses.filter((item) => item.lab === "bfi-kalshi-mm").length;
  await expect(page.locator(".research-card")).toHaveCount(kalshiCount);
  await page.getByTestId("falsification-filter-reset").click();
  await expect(page.locator(".research-card")).toHaveCount(expectedTotal);
  await page.getByTestId("falsification-filter-verdict").selectOption("PRE-REG");
  await expect(page.locator('[data-hypothesis-id="fx-phase157-2027-prereg-v1"]')).toBeVisible();
  await page.getByTestId("falsification-filter-reset").click();
  await page.getByTestId("falsification-filter-method").selectOption("RW");
  await expect(page.locator(".research-card").first()).toBeVisible();
  await page.getByTestId("falsification-filter-reset").click();
  await expect(page.locator(".research-card")).toHaveCount(expectedTotal);

  const jsonLd = JSON.parse(
    await page.locator('script[type="application/ld+json"]').evaluate((el) => el.textContent),
  );
  const types = (jsonLd["@graph"] ?? []).map((node) => node["@type"]);
  expect(types).toContain("Organization");
  expect(types).toContain("ScholarlyArticle");
  expect(types).toContain("ResearchProject");
  expect(types).toContain("Dataset");

  await page.goto("/methods.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveTitle(/Methods/i);
  await expect(page.getByRole("heading", { name: /How results are scored/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pre-registration", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Sealed holdouts/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Falsification scoring/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Provenance and reproducibility/i })).toBeVisible();
  await expect(page.getByTestId("provenance-phase133")).toHaveText(
    "c5e67f427362523541b041d0d2971791e6a65f16fdbf212ced649f006e41d67b",
  );
  await expect(page.getByTestId("provenance-cmd-bfi-finance-lab")).toHaveText(
    "python3 scripts/validate_pit_capture_replay_identity.py",
  );
  await expect(page.getByTestId("replication-audit")).toBeVisible();
  await expect(page.getByTestId("replication-json")).toHaveAttribute("href", /replication-manifest\.json$/);
  await expect(page.getByTestId("replication-row-fx-hash-chain-provenance-v1")).toContainText("pass");
  await expect(page.getByTestId("replication-row-hodge-iter-614-remaining-mt")).toContainText("3");
  await expect(page.getByTestId("cross-repo-audit")).toBeVisible();
  await expect(page.getByTestId("cross-repo-row-bfi-finance-lab-55")).toContainText("31");
  await expect(page.getByTestId("cross-repo-row-hodge-research-81")).toContainText("3");
  await expect(page.getByRole("heading", { name: /Grand joint Romano–Wolf and power\/MDE/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Falsification chains/i })).toBeVisible();
  await expect(page.getByTestId("lineage-chain-fx-garch-evt-xi-bound")).toBeVisible();
  await expect(page.getByTestId("lineage-chain-fx-vrp-robust-placebo")).toBeVisible();
  await expect(page.getByTestId("lineage-chain-hodge-iter-608-k3-mt-kummer")).toBeVisible();
  await expect(page.getByTestId("romano-wolf-comparison")).toBeVisible();
  await expect(page.getByTestId("weil-obstruction-map")).toBeVisible();
  await expect(page.getByTestId("weil-unrestricted-open")).toContainText("open");
  await expect(page.getByTestId("weil-type13-cm")).toContainText("64 / 4 / 2500");
  await expect(page.getByTestId("rw-rw5-Expanded discovery")).toHaveText("16");
  await expect(page.getByTestId("weil-member-qsqrt3-schoen")).toBeVisible();
  await expect(page.getByRole("link", { name: /Machine-readable CSV/i })).toHaveAttribute("href", /registry\.csv$/);
  await expect(page.getByRole("link", { name: /Atom feed/i })).toHaveAttribute("href", /feed\.xml$/);
  await expect(page.getByTestId("provenance-cmd-bfi-arbitrage")).toContainText("run_pm_rule.py");
  await expect(page.getByText("PASS is a pre-registered statistical gate only").first()).toBeVisible();
  await expect(page.getByText("No trading edge is claimed")).toBeVisible();
  const methodsLd = JSON.parse(
    await page.locator('script[type="application/ld+json"]').evaluate((el) => el.textContent),
  );
  const methodsTypes = (methodsLd["@graph"] ?? []).map((node) => node["@type"]);
  expect(methodsTypes).toContain("Organization");
  expect(methodsTypes).toContain("ScholarlyArticle");
  expect(methodsTypes).toContain("Dataset");
  expect(methodsTypes).toContain("HowTo");
  await page.getByTestId("copy-bibtex-methods").click();
  await expect(page.getByTestId("copy-bibtex-methods-status")).toHaveText("Copied");

  await page.goto("/falsified.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveTitle(/What we falsified/i);
  await expect(page.getByRole("heading", { name: /What we falsified/i })).toBeVisible();
  await expect(page.getByText(/unrestricted Hodge remains open/i).first()).toBeVisible();
  await expect(page.getByText(/no live trading/i).first()).toBeVisible();
  await expect(page.getByText(/Family G 0\/20/i).first()).toBeVisible();
  await expect(page.getByTestId("survival-summary")).toBeVisible();
  await expect(page.getByTestId("survival-summary-svg")).toBeVisible();
  await expect(page.getByTestId("survival-summary-counts")).toContainText("genuine_null");
  await expect(page.getByTestId("falsified-highlight-fx-eurchf-ortho-robust")).toBeVisible();
  await expect(page.getByTestId("falsified-highlight-kalshi-quoting-immediate-cross-complete")).toBeVisible();
  await expect(page.getByTestId("falsified-highlight-kalshi-maker-queue-adverse-fill-sim")).toBeVisible();
  await expect(page.getByTestId("power-audit-ledger")).toBeVisible();
  await expect(page.getByTestId("power-audit-row-kalshi-poly-matched-binary-cross-venue-v1")).toBeVisible();
  await expect(page.getByTestId("power-audit-row-pm-structural-identity-rate10x-v1")).toContainText("265 / 2854");
  await page.getByTestId("power-audit-filter-badge").selectOption("FAIL-N");
  await expect(page.getByTestId("power-audit-count")).toContainText("2");
  await expect(page.getByTestId("power-audit-hash-pm-structural-identity-rate10x-v1")).toContainText("25add35b");
  await page.getByTestId("power-audit-filter-badge").selectOption("ALL");
  await expect(page.getByTestId("falsified-filter")).toBeVisible();
  await page.getByTestId("falsified-filter-verdict").selectOption("PRE-REG");
  await expect(page.getByTestId("falsified-open-fx-phase157-2027-prereg-v1")).toBeVisible();
  await page.getByTestId("falsified-open-fx-phase157-2027-prereg-v1").click();
  await expect(page.getByTestId("falsified-drawer")).toBeVisible();
  await expect(page.getByTestId("lineage-sha-fx-phase157-2027-prereg-v1")).toContainText(
    "12750cce713854665aa46e4ade4d4887d95446ec",
  );
  await expect(page.getByTestId("lineage-hash-fx-phase157-2027-prereg-v1")).toContainText(
    "sha256:307d0a53a51fa4f96a86d4186bba8b5a5bc67c410697cea73cff102ae54506da",
  );
  await expect(page.getByTestId("lineage-audit-fx-phase157-2027-prereg-v1")).toBeVisible();
  await page.getByTestId("falsified-drawer-close").click();
  await page.getByTestId("falsified-filter-reset").click();
  await page.getByTestId("falsified-filter-method").selectOption("RW");
  await expect(page.locator("[data-testid^='falsified-open-']").first()).toBeVisible();
  await page.getByTestId("falsified-filter-reset").click();
  await page.getByTestId("falsified-filter-domain").selectOption("Kalshi");
  await expect(page.locator("[data-testid^='falsified-open-']").first()).toBeVisible();
  const [falsifiedJson] = await Promise.all([
    page.waitForEvent("download"),
    page.getByTestId("falsified-export-json").click(),
  ]);
  expect(falsifiedJson.suggestedFilename()).toMatch(/falsified-.*\.json/);
  const [falsifiedCsv] = await Promise.all([
    page.waitForEvent("download"),
    page.getByTestId("falsified-export-csv").click(),
  ]);
  expect(falsifiedCsv.suggestedFilename()).toMatch(/\.csv$/);
  const [falsifiedBib] = await Promise.all([
    page.waitForEvent("download"),
    page.getByTestId("falsified-export-bibtex").click(),
  ]);
  expect(falsifiedBib.suggestedFilename()).toMatch(/\.bib$/);
});

test("research and falsified explorers have zero console errors", async ({ page }) => {
  const errors = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    errors.push(String(error));
  });

  await page.goto("/research.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByTestId("research-filter")).toBeVisible();
  await page.getByTestId("research-filter-domain").selectOption("FX");
  await page.getByTestId("research-filter-verdict").selectOption("FALSIFIED");
  await page.getByTestId("research-filter-method").selectOption("Holm");
  await expect(page.getByTestId("research-filter-count")).toBeVisible();
  const [researchJson] = await Promise.all([
    page.waitForEvent("download"),
    page.getByTestId("research-export-json").click(),
  ]);
  expect(researchJson.suggestedFilename()).toMatch(/research-.*\.json/);
  await page.getByTestId("research-export-csv").click({ trial: true });
  await page.getByTestId("research-export-bibtex").click({ trial: true });

  await page.goto("/falsified.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByTestId("falsified-filter-domain")).toBeVisible();
  await page.getByTestId("falsified-filter-domain").selectOption("SOGLIA");
  await page.getByTestId("falsified-filter-verdict").selectOption("FALSIFIED");
  await page.getByTestId("falsified-filter-method").selectOption("RW");
  expect(errors, errors.join("\n")).toEqual([]);
});

test("research status page matches pinned registry counts", async ({ page, request }) => {
  const json = await request.get("/research-status.json");
  expect(json.ok()).toBeTruthy();
  const payload = await json.json();
  expect(payload.research).toBe(160);
  expect(payload.falsification).toBe(177);
  expect(payload.falsified).toBe(56);
  expect(payload.open).toBe(20);
  expect(payload.paperResearchOnly).toBe(true);
  expect(payload.notATradingEdge).toBe(true);

  await page.goto("/research-status.html?lang=en", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Research status/i })).toBeVisible();
  await expect(page.getByTestId("status-research-count")).toHaveText(String(payload.research));
  await expect(page.getByTestId("status-falsification-count")).toHaveText(String(payload.falsification));
  await expect(page.getByTestId("status-falsified-count")).toHaveText(String(payload.falsified));
  await expect(page.getByTestId("status-open-count")).toHaveText(String(payload.open));
  await expect(page.getByRole("navigation", { name: /Research/i }).getByRole("link", { name: "Status" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  const statusLd = JSON.parse(
    await page.locator('script[type="application/ld+json"]').evaluate((el) => el.textContent),
  );
  const statusTypes = (statusLd["@graph"] ?? []).map((node) => node["@type"]);
  expect(statusTypes).toContain("Organization");
  expect(statusTypes).toContain("ScholarlyArticle");
});
