# Deploy-readiness checklist

Paper/research only. **No live orders, real funds, exchange API keys, or trading signals.** Agents must not merge, close, or force-push.

This is the short list of what remains before production. Anything that needs Brendan is marked **Brendan**.

## Already in the site stack (do not merge from an agent)

GitHub Pages artifact, 4 CI jobs, registries **160 / 177** (FALSIFIED 56 / FAIL-N 11 / UNSCORED 20 / PASS 90), `/research-status.html`, axe WCAG 2.2 AA **0**, desktop Lighthouse **1.00**, mobile performance **≥0.95**, LCP/CLS and JS/CSS budgets, JSON-LD Organization + ScholarlyArticle, sitemap/robots, broken-link + 90-day stale-content. Finance `registryPrUrl` stays **#23**. Hodge `requireMerged` stays **true**. Conservative Holm/BH stay **0**. genuine_null published stays **2**.

## Brendan — merge order

- [ ] **Brendan:** explicit yes to merge the site stack bottom-up, one PR at a time. Head of the chain is the latest stacked site PR on `#88` and below. Do not squash out of order. Do not merge a child onto `main` while its parent is open.
- [ ] **Brendan:** do **not** merge Hodge Python `#57/#58/#61/#64/#66/#67/#69/#71/#73/#75/#77/#79/#81` into this site chain. Keep `requireMerged: true` until those land on `main` first.
- [ ] **Brendan:** merge finance lab `#19–#25` and `#27–#32/#34/#35/#36/#37/#38/#40/#42–#55` only in published lab order before treating those overlays as merged. Same for arb `#32–#53`, Kalshi `#10–#22`, and SOGLIA `#6–#14`.

## Brendan — hosting and secrets

- [ ] **Brendan:** GitHub Pages remains primary. Deploy Cloudflare Pages only from a human-owned account (config is already in-tree). Do not deploy from this agent.
- [ ] **Brendan:** keep `REGISTRY_GITHUB_TOKEN` (contents:read) for private-lab freshness, or accept that private labs skip the freshness check.

## Brendan — leftovers and floors

- [ ] **Brendan:** close leftover `main` PRs (`#2`, `#7`, `#9–#16`, `#18`, `#19`, `#21`) only after this chain lands. Agents must not close them.
- [ ] **Brendan:** optional later: raise the **mobile** Lighthouse performance floor from **0.95** to **1.00**. Desktop is already **1.00**. Do not invent a 1.00 mobile floor.

## Not Brendan — still true after merge

Rebuild Pages from `main`. Confirm `/research-status.html` shows 160/177, `/registry.json` matches, `check:provenance` / `check:registry-schema` / `check:jsonld` / `check:links` stay green, and `health.json` stays DSN-free. Still no live orders.
