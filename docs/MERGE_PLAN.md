# Site-stack merge checklist

One page. **Do not merge without Brendan’s explicit yes.** Paper/research only: no live orders, real funds, or exchange API keys.

Approve this chain in **one step**, then merge **bottom-up, one at a time**. Do not squash out of order. Do not mix in Hodge Python or #11 / #16 / #19.

## Approve

- [ ] Chain is still **#6 → #25 → #28 → #29 → #30 → #31 → #34 → #37 → #38 → #39 → this PR**.
- [ ] Each PR is green (Frontend, Playwright/Lighthouse, Currency hedge, self-improve).
- [ ] Counts on #37+ still match the pin: research **17**, falsification **24** (FALSIFIED 13 / FAIL-N 4 / UNSCORED 3 / PASS 4). Hodge Picard still **[10, 13]**.
- [ ] Lighthouse on #39+: a11y **1.00**, performance **≥0.95** on `/`, research, falsification, trades.
- [ ] Ready to merge **#6 first**, wait for GitHub to restack, then the next, never this PR onto `main` while its parents are open.

## Per-PR risk

| PR | What | Risk if merged | Why this order |
| --- | --- | --- | --- |
| **#6** | Site-readiness 90/100, CI, paper-only disclosures | **Low.** Foundation. | Must land first; later PRs assume its gates. |
| **#25** | Playwright, Lighthouse CI, DSN-gated tracker | **Low.** Adds gates; empty DSN is fine. | Touches `ci.yml` / `package.json`. |
| **#28** | Cboe timeout + snapshot fallback | **Low.** Scanner degrades; no live feed. | Isolated to collar scanner. |
| **#29** | Research pages, i18n, self-improve | **Medium.** New `/research.html` route. | Chrome shared with later research PRs. |
| **#30** | Pinned registry, security headers, visual snapshots | **Medium.** Vendored lab JSON + snapshot baselines. | Later PRs rebuild `vendor/labs`. |
| **#31** | Public falsification book + DSN-free `health.json` | **Medium.** FAIL-N mapping; 4/4 green at 98/100. | Regenerates registry JSON. |
| **#34** | Audit 10/10, no-DSN monitoring 10/10, live registry UI, 100/100 | **Medium.** Counts were 10 research / 18 falsification. | Stacked on #31 only. |
| **#37** | Pin Hodge #35, finance Round 6, Arb #26, Kalshi #7 | **Medium.** Counts become 17 / 24. Visuals of research update. | Vendors private lab JSON; paper only. |
| **#38** | Nightly read-only GitHub registry sync + stale PR | **Low–medium.** Needs `REGISTRY_GITHUB_TOKEN` for private labs or those targets skip. | Workflow + `SYNC.json` only. No exchange APIs. |
| **#39** | axe on every page; LH a11y 100 / perf ≥95; self-hosted fonts | **Medium.** Fonts and trades contrast change. Snapshots within 8%. | Depends on #38 tree; do not re-add Google Fonts. |
| **This PR** | This checklist | **Low.** Docs only. | Last so it can name #37–#39. |

## Do not merge in this pass

| Stack | PRs | Why |
| --- | --- | --- |
| Hodge Python | **#22 → #23 → #27 → #32 → #33 → #35** | Separate stack on `main`. Site only **pins** Picard **[10, 13]**. |
| Other site extras | **#11 / #16 / #19** | Cloudflare / leftover hosts. Not this chain. |
| Lab repos | finance **#13**, arb **#26**, kalshi **#7** | Stay in those labs. Site vendors read-only JSON. |

## After the last merge

`main` should report readiness **100/100**, research **17**, falsification **24**, Lighthouse a11y **100** and perf **≥95**. Optional later: DSN provider, Cboe license, brand-file location. Self-hosting fonts is **done**. See `docs/PRODUCTION_LIMITS.md`.
