# Merge-readiness (site stack)

One page. **Do not merge without Brendan’s explicit yes.** Paper/research only: no live orders, real funds, or exchange API keys. **Do not close any PR from this note.**

Approve this chain in **one step**, then merge **bottom-up, one at a time**. Do not squash out of order. Do not mix in Hodge Python or leftover `main` PRs.

## Safe merge order

**#6 → #25 → #28 → #29 → #30 → #31 → #34 → #37 → #38 → #39 → #40 → #43 → #44 → #45 → #46 → #47 → #48 → #49 → #50 → #51 → #52 → #53 → #54 → #55 → #56 → #59 → #60 → #62 → #63**

That is every open site-stack PR, including the ones named in this round (**#6, #25, #31, #40, #43–#47, #48–#52**) plus Round 9 **#53–#56** and Round 10 **#59–#60, #62–#63**. GitHub skipped **#57/#58** and **#61**. Wait for GitHub to restack after each merge. Never merge a child onto `main` while its parent is open.

## Approve

- [ ] Chain is still the order above. Head of this note is **#63**.
- [ ] Each PR is green (Frontend including freshness on **#49+** and public-registry schema on **#59+**, Playwright/Lighthouse including named axe + mobile visual snapshots, Currency hedge, self-improve).
- [ ] Counts on **#53+**: research **36**, falsification **43** (FALSIFIED **24** / FAIL-N **8** / UNSCORED **3** / PASS **8**). Hodge Picard still **[10, 13]**. `End_Hdg(T)=Q`, 103 algebraic classes. Fivefold **123**, Fermat×Fermat **404**, HC-604-Weil open / not a counterexample. Hodge site cards stay on **#42**. Freshness (`requireMerged` on **#59**) ignores open Hodge Python PRs (**#57, #58, #61**, …) until they merge. No new Hodge site rows.
- [ ] Public `/registry.json` + JSON Schema on **#59**: every row has a GitHub PR URL, 40-hex commit, taxonomy `PASS` / `FALSIFIED` / `FAIL-N` / `UNSCORED`, and a provenance hash or artifact path. Counts match the UI.
- [ ] Lighthouse on **#51+**: a11y **1.00**, performance **≥0.95** as **3-run medians** on `/`, research, falsification, methods, trades. axe **0**. Named mobile visual set (390×844). Filter bar on **#54**, Holm/FDR + detail drawer on **#60**, and Copy BibTeX on **#62** must keep those budgets.
- [ ] Multiple-testing panel on `/falsification.html` (**#50**, counts from **#53**, Holm/FDR columns on **#60**): finance 21 tests / 8 PASS / raw **38.1%** / Holm **0.0%** / FDR **0.0%** / 1.05 expected FP at α=0.05; arb 17 / 0 / 0% / 0.85; Kalshi 5 / 0 / 0% / 0.25. Adjusted rates stay 0 because no discovery p-values are published. PASS is not an edge.
- [ ] Freshness CI (**#49**) fails when a pin lags a newer green lab PR. Pins: finance **#18**, arb overlay **#38**, kalshi **#10**, Hodge **#42** (`cursor/hodge-*`, merged PRs only). Private labs skip without `REGISTRY_GITHUB_TOKEN`. See `docs/REGISTRY_GITHUB_TOKEN.md`.
- [ ] Provenance panel on **#55**: frozen phase133 SHA-256 `c5e67f427362523541b041d0d2971791e6a65f16fdbf212ced649f006e41d67b`; phase144 overlap bit-identical; verify commands on `/methods.html`. Detail drawer on **#60** copies the same commands.
- [ ] Citations on **#62**: `CITATION.cff`, JSON-LD ScholarlyArticle + Dataset, Copy BibTeX on methods and every published research/falsification row.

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
| **#37** | Pin Hodge #35, finance Round 6, Arb #26, Kalshi #7 | **Medium.** Counts were 17 / 24. **Content superseded by #43 then #48 then #53.** Keep open; it is a stack parent. | Vendors private lab JSON; paper only. |
| **#38** | Nightly read-only GitHub registry sync | **Low–medium.** | Workflow + `SYNC.json`. No exchange APIs. |
| **#39** | axe on every page; LH a11y 100 / perf ≥95; self-hosted fonts | **Medium.** Fonts and trades contrast. | Do not re-add Google Fonts. |
| **#40** | Earlier merge checklist | **Low.** Docs. **Superseded as a note by #47 then #52 then #56 then this note.** Keep open; stack parent of #43. | Named #37–#39. |
| **#43** | Pin Hodge #41, finance #14, Arb Round 6, Kalshi #8 | **Medium.** Counts were 24 / 32. **Pin superseded by #48 then #53.** Keep open; stack parent. | Merge-by-id keeps funding-carry. |
| **#44** | Public Contents API; `REGISTRY_GITHUB_TOKEN` docs | **Low.** Sync auth only. | Stacked on the Round 7 pin. |
| **#45** | Public `/methods.html` linked from every result | **Medium.** New route, nav, i18n. | Needs #43 cards to link. |
| **#46** | Named axe + visual CI; methods/falsification snapshots | **Medium.** Snapshot baselines. | Must follow methods so snapshots include `/methods.html`. |
| **#47** | Prior merge-readiness note | **Low.** Docs. **Superseded as a note by #52 then #56 then this note.** Keep open; stack parent of #48. | Named #43–#46. |
| **#48** | Pin Hodge #42, finance #15, Arb Round 7, Kalshi #9 | **Medium.** Counts were 32 / 39. **Pin superseded by #53.** Keep open; stack parent. | Merge-by-id keeps funding-carry. |
| **#49** | Freshness check vs newest green lab PR | **Low–medium.** Network GitHub REST in CI. | Must follow the pin it was written against; #53 updates the pin numbers. |
| **#50** | Multiple-testing panel on `/falsification.html` | **Medium.** New UI + i18n. | Needs pin counts; #53 updates the numbers; #60 adds Holm/FDR. |
| **#51** | Lighthouse 3-run medians; named mobile visual set | **Medium.** Snapshot grouping + LH aggregation. | Must follow the panel so snapshots include it. |
| **#52** | Prior merge-readiness note | **Low.** Docs. **Superseded as a note by #56 then this note.** Keep open; stack parent of #53. | Named #48–#51. |
| **#53** | Pin finance #16/#17/#18, Arb #38, Kalshi #10 | **Medium.** Counts become 36 / 43. Rebuilds vendor JSON. | Merge-by-id keeps funding-carry, shock n=200, time-decay n=200, oracle n=22. Hodge cards stay #42. |
| **#54** | Filterable falsification explorer | **Medium.** New filter UI + i18n. Keyboard + axe. | Needs #53 rows. FAIL maps to FALSIFIED. |
| **#55** | Provenance hashes and verify commands | **Low–medium.** Methods + research UI. | Needs the phase133 pin from #53. |
| **#56** | Round 9 merge-readiness note | **Low.** Docs. **Superseded as a note by this Round 10 note.** Keep open; stack parent of #59. | Named #53–#55. |
| **#59** | Public `registry.json` + JSON Schema integrity CI | **Medium.** New static export + CI check. | Needs #53 counts. GitHub skipped #57/#58/#61 for the site stack because Hodge Python took those numbers; #59 sets Hodge freshness `requireMerged` so those open PRs do not fail the site. |
| **#60** | Holm/FDR rates + keyboard detail drawer | **Medium.** Falsification UI + i18n. | Needs #59 export and #53 rows. Adjusted PASS stays 0. |
| **#62** | `CITATION.cff`, JSON-LD, Copy BibTeX | **Low–medium.** Metadata + extra buttons. | GitHub skipped #61. Needs published rows from #53+. |
| **#63** | This note | **Low.** Docs only. | Last so it can name #59, #60, and #62. |

## Conflicts (why bottom-up is mandatory)

- **Same files, later wins:** `vendor/labs/**`, `data/research/*.json`, `public/health.json`, `public/registry.json`, `e2e/visual.spec.js-snapshots/**`, `.github/workflows/ci.yml`, `docs/MERGE_PLAN.md`, `lighthouserc.json`. Merging a child first against `main` will conflict with its parent.
- **#53 vs #48 vs #43 vs #37:** each rewrites the pin. #53 is the superset. Do not merge an older pin onto `main` after a newer one.
- **#51 vs #46 vs #30/#39:** visual PNGs and LH config. Keep order so GitHub does not ask you to resolve binary snapshots by hand.
- **#60 vs #54 vs #50:** all edit `/falsification.html`. Drawer and Holm/FDR sit on the filter + multiple-testing page.
- **#59 vs #53:** public export is built from the pin. Do not ship registry.json without the 36/43 pin.
- **#49 vs #44 vs #38:** freshness and sync both talk to GitHub REST. #49 adds the lag check on top of tokenless sync.
- **#63 vs #56 vs #52 vs #47 vs #40:** docs only; later note wins.
- **No expected textual conflict** if you merge exactly in the order above. GitHub stacked PRs retarget the next child when the parent lands.

## Could be closed (do not close them yourself)

These are **not** in the site stack. They target `main` independently. Closing them is a human decision after this chain lands. **Do not close from this agent.**

| PR | Why it looks superseded |
| --- | --- |
| **#2, #7, #9, #10, #14, #21** | Earlier landing / dashboard / design-system work. The site stack from **#6** is the production path. |
| **#11** | Cloudflare Pages extra host. Optional; not required for GitHub Pages. |
| **#12, #13, #15, #16, #18, #19** | Settlement, resume, scanners, GoodFunds, availability demo. Out of this research-site chain. |

**Do not close** anything in the site stack, even when its *content* is superseded (**#37, #40, #43, #47, #48, #52, #56**). Closing a parent breaks restack.

## Do not merge in this pass

| Stack | PRs | Why |
| --- | --- | --- |
| Hodge Python | **#22 → #23 → #27 → #32 → #33 → #35 → #36 → #41 → #42 → #57 → #58 → #61** | Separate stack on `main`. Site cards stay on **#42** (123 / 404 / HC-604-Weil). Open iterations 605–607 are not site pins. Picard **[10, 13]**, `End_Hdg(T)=Q`. Do not interleave with the site chain. |
| Leftover site extras | **#2, #7, #9–#16, #18, #19, #21** | Other landings. Candidates to close later (table above). |
| Lab repos | finance **#16/#17/#18**, arb **#32/#34/#36/#37/#38**, kalshi **#10** | Stay in those labs. Site vendors read-only JSON. |

## After the last merge

Rebuild Pages from `main`. Confirm `/research.html` shows 36 cards plus the provenance strip and Copy BibTeX, `/falsification.html` shows 43 rows (24 / 8 / 3 / 8) plus Holm/FDR rates and the detail drawer, `/methods.html` shows frozen phase133 SHA-256, verify commands, and Copy BibTeX, `/registry.json` matches those counts, freshness CI is in Frontend, Lighthouse medians stay ≥0.95, axe stays 0, and `health.json` stays DSN-free. Still no live orders.
