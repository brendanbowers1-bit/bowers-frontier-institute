# Merge plan — site-readiness stack

One-page order for Brendan. **Do not merge without an explicit yes.** Nothing here places live orders, holds funds, or needs exchange API keys.

## Exact order (site stack only)

Merge these GitHub PRs **bottom-up, one at a time**, never out of order:

1. **#6** `cursor/site-readiness-90-d397` → `main`
2. **#25** `cursor/playwright-lighthouse-dsn-d397` → `#6` then retarget/`main` as the stack advances
3. **#28** `cursor/cboe-timeout-ci-build-d397`
4. **#29** `cursor/self-improve-research-pages-d397`
5. **#30** `cursor/research-registry-security-visual-d397`
6. **#31** `cursor/falsification-registry-health-d397`
7. **This PR** `cursor/readiness-100-registry-5714` (stacked on #31)

GitHub stack UI: merge the **lowest** open PR first. After each merge, the next PR’s base becomes `main` (or GitHub restacks it). Do **not** squash-merge out of order. Do **not** merge #11 / #16 / #19 in this pass.

## Separate stack — do not mix

Hodge Picard work lives on its own stack on `main`: **#22 → #23 → #27 → #32 → #33**. This site PR **pins** the iteration-600 bound `[10, 13]` as paper JSON. It does not merge the Hodge Python tree. Finance Round 5 (`bfi-finance-lab#12`) and crypto FAIL-N (`bfi-arbitrage#24`) stay in those labs; only vendored rows land here.

## Per-PR risk

| PR | What it is | Risk | Conflicts |
| --- | --- | --- | --- |
| **#6** | Site-readiness 90/100: CI, audit bar, paper-only disclosures | Low. Foundation. | None vs `main` if merged first. |
| **#25** | Playwright, Lighthouse CI, DSN-gated tracker | Low. Adds gates; no runtime DSN required. | Touches `ci.yml` / `package.json`. Merge after #6 only. |
| **#28** | Cboe timeout + snapshot fallback tests; CI/build rubric | Low. Scanner degrades; no live feed required. | `server/creditCollarScanner.mjs` only in this stack. |
| **#29** | Research pages, i18n, self-improve | Medium. New routes `/research.html`. | Shares dashboard chrome with later PRs — keep stack order. |
| **#30** | Pinned research registry, security headers, visual snapshots | Medium. Vendored lab JSON; visual baselines. | `vendor/labs/`, Playwright snapshots. Later PRs rebuild registries. |
| **#31** | Public falsification book, `health.json`, FAIL-N mapping | Medium. 14-row book + DSN-free health. | Regenerates `hypotheses.json` / `falsification.json`. CI 4/4 green at 98/100. |
| **This PR** | Audit 10/10 (`@lhci/cli@0.17`), monitoring 10/10 (no DSN), live registry surface, this plan | Medium. Lighthouse 13.8 via lhci 0.17; research/falsification counts change to **10** research rows and **18** falsification rows (FALSIFIED 11 / FAIL-N 2 / UNSCORED 3 / PASS 2). Visual snapshots of `/research.html` update. | Stacked on #31 only. No overlap with Hodge Python files. |

## How to approve in one step

1. Confirm this chain is still **#6 → #25 → #28 → #29 → #30 → #31 → this PR**.
2. Confirm each PR is **green** (site CI: Frontend, Playwright/Lighthouse, Currency hedge, self-improve).
3. Approve **all seven** in that order (or approve the stack and merge from the bottom).
4. Merge **#6 first**, wait for GitHub to restack, then **#25**, and so on. Do not merge this PR onto `main` while #31 is still open.
5. Leave #11 / #16 / #19 and the Hodge stack for later.

## After the last merge

`main` should report production readiness **100/100** (audit 10/10, monitoring 10/10). Remaining Brendan product decisions (DSN provider, self-host fonts, Cboe license, brand files) are **not** merge blockers. See `docs/PRODUCTION_LIMITS.md`.
