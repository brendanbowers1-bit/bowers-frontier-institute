# Merge-readiness (site stack)

One page. **Do not merge without Brendan’s explicit yes.** Paper/research only: no live orders, real funds, or exchange API keys.

Approve this chain in **one step**, then merge **bottom-up, one at a time**. Do not squash out of order. Do not mix in Hodge Python or the leftover `main` PRs.

## Safe merge order

**#6 → #25 → #28 → #29 → #30 → #31 → #34 → #37 → #38 → #39 → #40 → #43 → #44 → #45 → #46 → #47**

Wait for GitHub to restack after each merge. Never merge a child onto `main` while its parent is open.

## Approve

- [ ] Chain is still the order above. Head of this note is **#47**.
- [ ] Each PR is green (Frontend, Playwright/Lighthouse including named axe + visual steps from #46, Currency hedge, self-improve).
- [ ] Counts on **#43+**: research **24**, falsification **32** (FALSIFIED **18** / FAIL-N **6** / UNSCORED **3** / PASS **5**). Hodge Picard still **[10, 13]**. `End_Hdg(T)=Q`, 103 algebraic classes.
- [ ] Lighthouse on #39+: a11y **1.00**, performance **≥0.95** on `/`, research, falsification, trades (methods added on #45; same budgets).
- [ ] Private-lab nightly sync still skips without `REGISTRY_GITHUB_TOKEN` (**Contents: Read-only** on `bfi-arbitrage`, `bfi-finance-lab`, `bfi-kalshi-mm`). Hodge syncs unauthenticated. See `docs/REGISTRY_GITHUB_TOKEN.md`.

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
| **#37** | Pin Hodge #35, finance Round 6, Arb #26, Kalshi #7 | **Medium.** Counts were 17 / 24. | Vendors private lab JSON; paper only. |
| **#38** | Nightly read-only GitHub registry sync | **Low–medium.** | Workflow + `SYNC.json`. No exchange APIs. |
| **#39** | axe on every page; LH a11y 100 / perf ≥95; self-hosted fonts | **Medium.** Fonts and trades contrast. | Do not re-add Google Fonts. |
| **#40** | Earlier merge checklist | **Low.** Docs. | Named #37–#39. |
| **#43** | Pin Hodge #41, finance #14, Arb Round 6, Kalshi #8 | **Medium.** Counts become 24 / 32. Rebuilds vendor JSON. | Merge-by-id keeps funding-carry. |
| **#44** | Public Contents API; `REGISTRY_GITHUB_TOKEN` docs | **Low.** Sync auth only. | Stacked on the new pin. |
| **#45** | Public `/methods.html` linked from every result | **Medium.** New route, nav, i18n. | Needs #43 cards to link. |
| **#46** | Named axe + visual CI; methods/falsification snapshots | **Medium.** Snapshot baselines. | Must follow methods so snapshots include `/methods.html`. |
| **#47** | This note | **Low.** Docs only. | Last so it can name #43–#46. |

## Conflicts (why bottom-up is mandatory)

- **Same files, later wins:** `vendor/labs/**`, `data/research/*.json`, `public/health.json`, `e2e/visual.spec.js-snapshots/**`, `.github/workflows/ci.yml`, `docs/MERGE_PLAN.md`. Merging a child first against `main` will conflict with its parent.
- **#43 vs #37:** both rewrite the pin. #43 is the superset. Do not merge #37 onto `main` after #43.
- **#46 vs #30/#39:** visual PNGs. #46 adds falsification + methods; keep order so GitHub does not ask you to resolve binary snapshots by hand.
- **#44 vs #38:** both edit `registry-sync.yml` and `sync-lab-registries.mjs`. #44 is the tokenless fallback on top of #38.
- **No expected textual conflict** if you merge exactly in the order above. GitHub stacked PRs retarget the next child when the parent lands.

## Do not merge in this pass

| Stack | PRs | Why |
| --- | --- | --- |
| Hodge Python | **#22 → #23 → #27 → #32 → #33 → #35 → #36 → #41 → #42** | Separate stack on `main`. Site **pins** #41 (`End_Hdg(T)=Q`, 103 classes) and keeps Picard **[10, 13]**. Do not interleave with the site chain. |
| Leftover site extras | **#2, #7, #9–#16, #18, #19, #21** | Other landings, Cloudflare (#11), scanners, resume. Not this chain. |
| Lab repos | finance **#14**, arb **#27/#29/#31**, kalshi **#8** | Stay in those labs. Site vendors read-only JSON. |

## After the last merge

Rebuild Pages from `main`. Confirm `/research.html` shows 24 cards, `/falsification.html` shows 32 rows (18 / 6 / 3 / 5), `/methods.html` loads, and `health.json` stays DSN-free. Still no live orders.
