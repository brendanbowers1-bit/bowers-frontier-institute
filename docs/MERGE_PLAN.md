# Merge-readiness (site stack)

One page. **Do not merge without Brendan’s explicit yes.** Paper/research only: no live orders, real funds, or exchange API keys. **Do not close any PR from this note.**

Approve this chain in **one step**, then merge **bottom-up, one at a time**. Do not squash out of order. Do not mix in Hodge Python or leftover `main` PRs.

## Safe merge order

**Site stack (bowers-frontier-institute):** **#6 → #25 → #28 → #29 → #30 → #31 → #34 → #37 → #38 → #39 → #40 → #43 → #44 → #45 → #46 → #47 → #48 → #49 → #50 → #51 → #52 → #53 → #54 → #55 → #56 → #59 → #60 → #62 → #63 → #65 → #68 → #70 → #72 → #74 → #76 → #78 → #80 → #82 → #83 → #85 → #86 → #87 → #88 (Organization + ScholarlyArticle JSON-LD and sitemap/robots CI; stacked on #87). Do not grow #87.**

**Finance lab stack (bfi-finance-lab), machine-verified from GitHub base refs:** **#4 → #5 → #6 → #8 → #9 → #10 → #11 → #12 → #13 → #14 → #15 → #16 → #17 → #18 → #19 → #20 → #21 → #22 → #23 → #24 → #25**, then a fork: **#25 → #27 → #28 → #29 → #31** (VRP OOS / idiosyncratic residual / Romano–Wolf ledger / Round 13 RW sensitivity and asymmetric VRP) and **#25 → #30 → #32 → #34 → #35** (Phase 147–150 academic suite and grand joint RW 6/41; #30 forks from #25, not from #29).

**Hodge Python stack (do not interleave with the site chain):** **#22 → #23 → #27 → #32 → #33 → #35 → #36 → #41 → #42 → #57 → #58 → #61 → #64 → #66 → #67 → #69 → #71 → #73 → #75 → #77 → #79 → #81**. Site cards pin through **#81** (Iteration 617). `requireMerged` stays **true**.

That is every open site-stack PR, including Round 13 **#70**, Round 14 **#72**, Round 15 **#74**, Round 16 **#76**, Round 17 **#78**, Round 18 **#80**, Round 19 **#82**, Round 20 **#83**, Research status **#85**, link-stale **#86**, perf-budget **#87**, and JSON-LD **#88**. GitHub skipped **#84**. GitHub skipped Hodge Python numbers for the site stack (**#81** is Iteration 617, also pinned as a site overlay here). Wait for GitHub to restack after each merge. Never merge a child onto `main` while its parent is open. Do not merge #30 onto #29; it is a parallel child of #25. Do not merge #32 onto #31.

## Approve

- [ ] Chain is still the order above. Head of this note is **#88** on **#87**. Do not grow **#87**. Do not merge.
- [ ] Each PR is green (Frontend including freshness on **#49+**, public-registry schema on **#59+**, provenance integrity on #65+, Playwright/Lighthouse including named axe + mobile visual snapshots + mobile Lighthouse, Currency hedge, self-improve).
- [ ] Counts on **#83**: research **160**, falsification **177** (FALSIFIED **56** / FAIL-N **11** / UNSCORED **20** / PASS **90**). Hodge Picard still **[10, 13]**. `End_Hdg(T)=Q`, 103 algebraic classes. Fivefold **123**, Fermat×Fermat **404**, HC-604-Weil open / not a counterexample. Unmerged Hodge site cards pin **#57/#58/#61/#64/#66/#67/#69/#71/#73/#75/#77/#79/#81** (103/123/404/202 preserved; Hom-cups hit Q(i) and miss Q(√(−3)); remaining Weil members discs **5/3/2**; van Geemen half-twist Hodge numbers **(2,4,2)** not K3 type; type-(1,3) **(1,6,1)** K3 type; Iteration 613 CM discs **64/4/2500**; Iteration 614 remaining Weil MT **SU(2,2)**, quaternion KS non-split, Clemens–Schmid rank **2**, three verifiers; Iteration 615 Weierstrass Kodaira II*+I0*+8I1 Euler 24 U⊕E8⊕D4 disc 4 two verifiers; Iteration 616 disc-4 MW=0, remaining W_K not in ker N, associated normal function not admissible, two verifiers; Iteration 617 D4³ Lefschetz, disc-2500 r=1 height 625, KS/5-isogeny, SU(2,2) boundary, W_K not a lab cycle, disc-64 MW=0 not claimed, three verifiers; unrestricted Hodge still open; `requireMerged` still on). Unmerged finance overlays **#19–#25** plus **#27–#32/#34/#35/#36/#37/#38/#40/#42–#55** (EURCHF 2/6 flip decomp PASS; BIS low-vol RW 6/6 PASS; TAR/LSTAR HAR-X FALSIFIED 0/6; hash-chain 16/16 then 20/20 then 25/25 then 31/31; C11 stays FALSIFIED; EWMA Holm 0/3 then Holm-with-sign 0/4; HML_FX PPP nest spanned; LMW post-GFC FALSIFIED; Bai–Perron 2008-07-07; AUD LOO 3/4; CRPS repair 6/6; robust CS-disp 3/3; TE/MV FALSIFIED; gilt spillover FALSIFIED; CIP paid_feed_not_in_lab). Arb **#39–#53** (ETH/SOL flags-only UNSCORED; complement n80 UNSCORED n=3/2854; closed-window UNDERPOWERED_CLOSED_WINDOW; carry/basis UNSCORED n=63/80 then FALSIFIED n=166; 10× rate FAIL-N RETIRED). Kalshi **#11–#22** (immediate-cross OOS FAIL 27.8% / −$0.33/100 / DSR 0.00; 3-snapshot NO_ARB; event-time NO_ARB n=63; maker fill-sim FAIL 0/12 / −$0.0135/100; matched-binary FAIL-N max Jaccard 0.1429). SOGLIA FX **bfi-finance-agents #6–#14** (genuine_null published **2** on #7 only; MCS 5d={median-60} 20d={median-12} then horizon-adaptive median-5; Family B Holm 0/0/0 out of grand-joint; Family C locked VOL_PERSISTENCE_ONLY). No live trading.
- [ ] Public `/registry.json` + `/registry.csv` + Atom `/feed.xml` + JSON Schema: every row has a GitHub PR URL, 40-hex commit, taxonomy `PASS` / `FALSIFIED` / `FAIL-N` / `UNSCORED`, a provenance hash or artifact path, and a verification command. Counts match the UI. `check:provenance` re-checks pin hashes, counts, badges, CSV/Atom parity, and internal links.
- [ ] Lighthouse on **#51+**: a11y **1.00**, performance / best-practices / SEO **1.00** as **3-run medians** on `/`, research, falsification, methods, falsified, trades (**desktop**). **Mobile** keeps a11y / best-practices / SEO **1.00** and performance **≥0.95** (Round 19 Slow-4G dashboard 3-run median **1.00**, TBT 53/55/79 ms; research **0.99**; do not invent a 1.00 mobile floor). axe **0**. Named mobile visual set (390×844). Lineage explorer, replication audit, survival card, cross-repo provenance table, power-audit ledger, and explorer export must keep those budgets.
- [ ] Multiple-testing panel on `/falsification.html`: conservative Holm/FDR stay **0.0%** (unadjusted PASS treated as p=α). Finance site family grows with overlays **#54/#55**. Published Finance **#23** ledger (unmerged, not recomputed): Discovery m=21 Holm 5% **9** / BH 5% **12**; Calibration m=27 Holm 5% **4** / BH 5% **6**; combined m=**48**; Romano–Wolf not computed on #23. Published **#29** ledger: Discovery RW 5% **16/44**, Calibration Kupiec RW 5% **1/15**. Academic **#32** Family A RW **0/6**, B RW **1/16**, C RW **0/6**. **#34** Family D RW **7/7**, E RW **1/6**. **#35** Family F RW **12/12** worse than static; grand joint A–E **6/41** at b=10. **#37** Family G RW **27/27** worse, H **1/6**, A–F **10/53**. Arb 29 / 0 / 1.45; Kalshi 15 / 2 / 0.75; SOGLIA 19 / 12 / 0.95. PASS is not an edge. Grand-joint / power-MDE panel: underpowered n80=2854; genuine_null published **2** (SOGLIA #7 GBPUSD/USDMXN 2 bp); Kalshi #22 FAIL-N, arb #53 FAIL-N RETIRED, finance #54 LMW post-GFC **FALSIFIED**. `/falsified.html` filters RETIRED / FALSIFIED / FAIL-N / UNSCORED / PASS with spec-before-score badges and a power-audit ledger. `/methods.html` lists the replication-manifest feed.
- [ ] Freshness CI (**#49**): Pins: finance **#55** (overlays **#19–#32/#34/#35/#36/#37/#38/#40/#42–#55**; vendored registry tip still **#23**), SOGLIA FX **bfi-finance-agents #14**, arb overlay **#53**, kalshi **#22**, Hodge overlay **#81** (`cursor/hodge-*`, merged PRs only). Private labs skip without `REGISTRY_GITHUB_TOKEN`. See `docs/REGISTRY_GITHUB_TOKEN.md`. `check:registry-integrity` and `check:registry-schema` re-check every pinned SHA, spec hash or fallback tag, paper-only lock, honest verdict enum, and freshness banner.
- [ ] Provenance panel on **#55**: frozen phase133 SHA-256 `c5e67f427362523541b041d0d2971791e6a65f16fdbf212ced649f006e41d67b`; phase144 sha256 `d5153a654a4c0c9409594a87a338f48f8508e35903e3cc50497cb0c672c48a53`; overlap bit-identical. Verify commands and falsification chains on `/methods.html`.
- [ ] Citations on **#62**: `CITATION.cff`, JSON-LD ScholarlyArticle + Dataset, Copy BibTeX on methods and every published research/falsification row.
- [ ] Host configs: GitHub Pages primary. Vercel rewrites keep `falsification.html` / `methods.html` / `registry.json` / `registry.csv` / `feed.xml`. Cloudflare Pages `wrangler.toml` + `public/_headers` match the header contract. Optional extra host; do not deploy from this agent.

## Per-PR risk

| PR | What | Risk if merged | Why this order |
| --- | --- | --- | --- |
| **#6** | Site-readiness 90/100, CI, paper-only disclosures | **Low.** Foundation. | Must land first; later PRs assume its gates. |
| **#25** | Playwright, Lighthouse CI, DSN-gated tracker | **Low.** Adds gates; empty DSN is fine. | Touches `ci.yml` / `package.json`. |
| **#28** | Cboe timeout + snapshot fallback | **Low.** Scanner degrades; no live feed. | Isolated to collar scanner. |
| **#29** | Research pages, i18n, self-improve | **Medium.** New `/research.html` route. | Chrome shared with later research PRs. |
| **#30** | Pinned registry, security headers, visual snapshots | **Medium.** Vendored lab JSON + snapshot baselines. | Later PRs rebuild `vendor/labs`. |
| **#31** | Public falsification book + DSN-free `health.json` | **Medium.** FAIL-N mapping. | Regenerates registry JSON. |
| **#34** | Audit 10/10, no-DSN monitoring 10/10, 100/100 | **Medium.** | Stacked on #31 only. |
| **#37** | Pin Hodge #35, finance Round 6, Arb #26, Kalshi #7 | **Medium.** Counts were 17 / 24. **Content superseded by later pins.** Keep open; it is a stack parent. | Vendors private lab JSON; paper only. |
| **#38** | Nightly read-only GitHub registry sync | **Low–medium.** | Workflow + `SYNC.json`. No exchange APIs. |
| **#39** | axe on every page; LH a11y 100 / perf ≥95; self-hosted fonts | **Medium.** Fonts and trades contrast. | Do not re-add Google Fonts. |
| **#40** | Earlier merge checklist | **Low.** Docs. **Superseded as a note.** Keep open; stack parent of #43. | Named #37–#39. |
| **#43** | Pin Hodge #41, finance #14, Arb Round 6, Kalshi #8 | **Medium.** Counts were 24 / 32. **Pin superseded.** Keep open; stack parent. | Merge-by-id keeps funding-carry. |
| **#44** | Public Contents API; `REGISTRY_GITHUB_TOKEN` docs | **Low.** Sync auth only. | Stacked on the Round 7 pin. |
| **#45** | Public `/methods.html` linked from every result | **Medium.** New route, nav, i18n. | Needs #43 cards to link. |
| **#46** | Named axe + visual CI; methods/falsification snapshots | **Medium.** Snapshot baselines. | Must follow methods so snapshots include `/methods.html`. |
| **#47** | Prior merge-readiness note | **Low.** Docs. **Superseded.** Keep open; stack parent of #48. | Named #43–#46. |
| **#48** | Pin Hodge #42, finance #15, Arb Round 7, Kalshi #9 | **Medium.** Counts were 32 / 39. **Pin superseded.** Keep open; stack parent. | Merge-by-id keeps funding-carry. |
| **#49** | Freshness check vs newest green lab PR | **Low–medium.** Network GitHub REST in CI. | Must follow the pin it was written against. |
| **#50** | Multiple-testing panel on `/falsification.html` | **Medium.** New UI + i18n. | Needs pin counts; later PRs add Holm/FDR then the published ledger. |
| **#51** | Lighthouse 3-run medians; named mobile visual set | **Medium.** Snapshot grouping + LH aggregation. | Must follow the panel so snapshots include it. |
| **#52** | Prior merge-readiness note | **Low.** Docs. **Superseded.** Keep open; stack parent of #53. | Named #48–#51. |
| **#53** | Pin finance #16/#17/#18, Arb #38, Kalshi #10 | **Medium.** Counts were 36 / 43. **Pin superseded by #65.** Keep open. | Merge-by-id keeps funding-carry, shock n=200, time-decay n=200, oracle n=22. |
| **#54** | Filterable falsification explorer | **Medium.** New filter UI + i18n. Keyboard + axe. | Needs #53 rows. FAIL maps to FALSIFIED. |
| **#55** | Provenance hashes and verify commands | **Low–medium.** Methods + research UI. | Needs the phase133 pin from #53. |
| **#56** | Round 9 merge-readiness note | **Low.** Docs. **Superseded.** Keep open; stack parent of #59. | Named #53–#55. |
| **#59** | Public `registry.json` + JSON Schema integrity CI | **Medium.** New static export + CI check. | GitHub skipped #57/#58/#61 for the site stack because Hodge Python took those numbers; #59 sets Hodge freshness `requireMerged`. |
| **#60** | Holm/FDR rates + keyboard detail drawer | **Medium.** Falsification UI + i18n. | Needs #59 export. Conservative adjusted PASS stays 0. |
| **#62** | `CITATION.cff`, JSON-LD, Copy BibTeX | **Low–medium.** Metadata + extra buttons. | GitHub skipped #61. |
| **#63** | Round 10 merge-readiness note | **Low.** Docs. **Superseded.** Keep open; stack parent of #65. | Named #59, #60, and #62. |
| **#65** | Pin finance #19–#23 + Hodge #57/#58/#61; provenance CI; Cloudflare Pages config; SEO sitemap | **Medium.** Rebuilds vendor JSON, registries, visual snapshots. **Pin superseded by #68.** Keep open; stack parent. | Named #63 and the published Holm/BH ledger. |
| **#68** | Pin finance #24/#25 + Hodge #64; CSV/Atom exports; lineage view | **Medium.** Rebuilds vendor JSON, registries, visual snapshots. **Pin superseded by #70.** Keep open; stack parent. | Named #65 and the published #24/#25/#64 numbers. |
| **#70** | Pin finance #27–#30 + Hodge #66/#67; Romano–Wolf vs Holm/BH panel; Weil obstruction map | **Medium.** Rebuilds vendor JSON, registries, visual snapshots. **Pin superseded by #72.** Keep open; stack parent. | Named #68 and the published #27–#30/#66/#67 numbers. |
| **#72** | Pin finance #31/#32/#34/#35 + Hodge #69 + Arb #39/#40 + Kalshi #11; grand-joint RW / power-MDE panel | **Medium.** Rebuilds vendor JSON, registries, visual snapshots. **Pin superseded by #74.** Keep open; stack parent. | Named #70 and the published 6/41, n80=2854, and (2,4,2) numbers. |
| **#74** | Pin finance #36/#37 + SOGLIA FX #6/#7 + Hodge #71 + Arb #41–#43 + Kalshi #12; What we falsified page; Lighthouse all-categories ≥0.95 | **Medium.** Rebuilds vendor JSON, registries, visual snapshots. **Pin superseded by #76.** Keep open; stack parent. | Named #72 and the published Family G 0/20, A–F 10/53, genuine_null 2, and (1,6,1) numbers. |
| **#76** | Pin finance #38/#40/#42–#45 + SOGLIA FX #8/#9 + Hodge #73 + Arb #45 + Kalshi #13/#14; lineage explorer; Lighthouse 1.00; registry schema gate | **Medium.** Rebuilds vendor JSON, registries, visual snapshots. **Pin superseded by #78.** Keep open; stack parent. | Named #74 and the published EURCHF 4/6, 2027 PRE-REG, RV20 +27.24 bp, and 613 discs. |
| **#78** | Pin finance #46/#47–#49 + SOGLIA FX #10/#11 + Hodge #75 + Arb #47/#48 + Kalshi #16; replication audit; mobile Lighthouse; survival card | **Medium.** Rebuilds vendor JSON, registries, visual snapshots. **Pin superseded by #80.** Keep open; stack parent. | Named #76 and the published C11 stay-FALSIFIED, hash-chain 16/16, EM +34.70 bp, and Hodge 614 SU(2,2). Hodge Python took **#77**. |
| **#80** | Pin finance #50/#51 + Hodge #77 + Kalshi #18 + SOGLIA #12; mobile perf ≥0.90; cross-repo provenance table; explorer JSON/CSV/BibTeX export | **Medium.** Rebuilds vendor JSON, registries, visual snapshots. **Pin superseded by #82.** Keep open; stack parent. | Named #78 and the published HML 4.85%/yr, nest spanned, hash-chain 20/20, Iteration 615, 3-snapshot NO_ARB, and SOGLIA Round 12. |
| **#82** | Pin finance #52/#53 + Hodge #79 + Kalshi #19/#20 + arb #49/#51 + SOGLIA #13; power-audit ledger; registry-integrity CI; dashboard TBT | **Medium.** Rebuilds vendor JSON, registries, visual snapshots. **Pin superseded by #83.** Keep open; stack parent. | Named #80 and the published PPP nest, CRPS 0/6, Iteration 616 non-admissible NF, Kalshi FAIL, and UNDERPOWERED_CLOSED_WINDOW. |
| **#83** | Pin finance #54/#55 + Hodge #81 + arb #52/#53 + Kalshi #22 + SOGLIA #14; RETIRED filter + spec-before-score; schema/drift CI | **Medium.** Rebuilds vendor JSON, registries, visual snapshots. Keep open; stack parent. | Named #82 and the published LMW post-GFC FALSIFIED, CRPS repair 6/6, Iteration 617, carry FALSIFIED n=166, 10× FAIL-N RETIRED, matched-binary FAIL-N, and VOL_PERSISTENCE_ONLY. |
| **#85** | Public Research status page generated from 160/177 registries at deploy time | **Low–medium.** New static page, nav, sitemap, LH URL, visual snapshots. Keep open; stack parent. | Named #83 and fail CI if counts drift. |
| **#86** | Broken-link + 90-day stale-content CI | **Low.** Extends existing Frontend `check:links`. Keep open; stack parent. | Named #85. |
| **#87** | JS/CSS byte budgets plus LCP/CLS Lighthouse assertions; desktop floor 1.00 | **Low.** Config + tests. Keep open; stack parent. | Named #86. Desktop 1.00 is already the CI floor. |
| **#88** | Organization + ScholarlyArticle JSON-LD; sitemap/robots CI | **Low.** Metadata + check:jsonld. | Last so it can name #87. |

## Conflicts (why bottom-up is mandatory)

- **Same files, later wins:** `vendor/labs/**`, `data/research/*.json`, `public/health.json`, `public/registry.json`, `e2e/visual.spec.js-snapshots/**`, `.github/workflows/ci.yml`, `docs/MERGE_PLAN.md`, `lighthouserc.json`. Merging a child first against `main` will conflict with its parent.
- **#83 vs #82 vs #80 vs #78 vs #76 vs #74 vs #72 vs #53 vs #48 vs #43 vs #37:** each rewrites the pin. **#83** is the superset. Do not merge an older pin onto `main` after a newer one. Do not grow #82.
- **#51 vs #46 vs #30/#39:** visual PNGs and LH config. Keep order so GitHub does not ask you to resolve binary snapshots by hand.
- **#60 vs #54 vs #50 vs #65:** all edit `/falsification.html`. The published ledger sits on the Holm/FDR + filter page.
- **#59 vs #65 vs #68 vs #70 vs #72 vs #74 vs #76 vs #78 vs #80 vs #82 vs #83:** public export is built from the pin. Do not ship registry.json without the #83 pin.
- **#49 vs #83:** freshness pin numbers move to finance overlay **#55**, Hodge overlay **#81**, arb **#53**, kalshi **#22**, SOGLIA **#14**. `requireMerged` stays on.
- **No expected textual conflict** if you merge exactly in the order above. GitHub stacked PRs retarget the next child when the parent lands.

## Could be closed (do not close them yourself)

These are **not** in the site stack. They target `main` independently. Closing them is a human decision after this chain lands. **Do not close from this agent.**

| PR | Why it looks superseded |
| --- | --- |
| **#2, #7, #9, #10, #14, #21** | Earlier landing / dashboard / design-system work. The site stack from **#6** is the production path. |
| **#11** | Cloudflare Pages extra host. This PR adds in-tree Pages config; GitHub Pages remains primary. Optional deploy. |
| **#12, #13, #15, #16, #18, #19** | Settlement, resume, scanners, GoodFunds, availability demo. Out of this research-site chain. |

**Do not close** anything in the site stack, even when its *content* is superseded (**#37, #40, #43, #47, #48, #52, #56, #63**). Closing a parent breaks restack.

## Do not merge in this pass

| Stack | PRs | Why |
| --- | --- | --- |
| Hodge Python | **#22 → #23 → #27 → #32 → #33 → #35 → #36 → #41 → #42 → #57 → #58 → #61 → #64 → #66 → #67 → #69 → #71 → #73 → #75 → #77 → #79 → #81** | Separate stack on `main`. Site cards pin through **#81**. Do not interleave the Python stack with the site chain. Picard **[10, 13]**, `End_Hdg(T)=Q`. Unrestricted Hodge remains open. |
| Leftover site extras | **#2, #7, #9–#16, #18, #19, #21** | Other landings. Candidates to close later (table above). |
| Lab repos | finance **#19–#25**, **#27–#32/#34/#35/#36/#37/#38/#40/#42–#55** (unmerged; academic suite forks from #25; #46 forks from #38; #51 forks from #46; #50 stacks on #49; #52 stacks on #50; #53 stacks on #51; #54 stacks on #52; #55 stacks on #53), arb **#32/#34/#36/#37/#38/#39/#40/#41/#42/#43/#45/#47/#48/#49/#51/#52/#53**, kalshi **#10/#11/#12/#13/#14/#16/#18/#19/#20/#22**, SOGLIA FX **bfi-finance-agents #6/#7/#8/#9/#10/#11/#12/#13/#14** | Stay in those labs. Site vendors read-only JSON copied from published lab artifacts. |

## After the last merge

Rebuild Pages from `main`. Confirm `/research.html` shows the #83 pin plus the provenance strip, grand-joint Romano–Wolf / power-MDE panel (6/41 and A–F 10/53), Weil obstruction map, lineage explorer, Copy BibTeX, spec-before-score badges, and JSON/CSV/BibTeX export, `/falsification.html` shows the #83 book plus conservative Holm/FDR 0.0%, the published Finance #23 ledger (9/12 and 4/6), the #29 Romano–Wolf 16/44 and 1/15 comparison, grand joint 6/41, `/falsified.html` filters by lab/domain/method/verdict including RETIRED with a lineage drawer and spec-before-score badge, survival card, power-audit ledger, and one-click export, `/methods.html` shows the replication-manifest feed, cross-repo provenance table, frozen phase133 SHA-256, verify commands, Romano–Wolf vs Holm/BH, grand-joint / power-MDE, Weil obstruction map, falsification chains, and Copy BibTeX, `/registry.json` / `/registry.csv` / `/feed.xml` / `/replication-manifest.json` match those counts with zero drift, `check:provenance`, `check:registry-schema`, and `check:registry-integrity` are in Frontend, Lighthouse medians stay **1.00** on all four categories on all six pages desktop, mobile a11y/best-practices/SEO stay **1.00** with mobile performance **≥0.95**, axe stays 0, and `health.json` stays DSN-free. Still no live orders.

## Remaining readiness (not #88)

- Deploy Cloudflare Pages from a human-owned account (config only is in-tree).
- Merge Hodge Python **#57/#58/#61/#64/#66/#67/#69/#71/#73/#75/#77/#79/#81** before flipping `requireMerged` off.
- Merge finance lab **#27–#32/#34/#35/#36/#37/#38/#40/#42–#55** (and **#19–#25**) before treating those overlays as merged. Merge #30 only after #25; do not require #29 first. Merge #32 only after #30. Merge #46 only after #38. Merge #50 only after #49. Merge #51 only after #46. Merge #52 only after #50. Merge #53 only after #51. Merge #54 only after #52. Merge #55 only after #53.
- Do not invent unpublished results. Pin published ledgers only.
