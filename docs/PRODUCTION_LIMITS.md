# Production limits

This document is the honest operating envelope for the Bowers Frontier Institute
site and packages. It is not a claim that the product is a licensed trading
system.

## What is in production today

- Host: GitHub Pages at `/bowers-frontier-institute/`.
- App: static Vite/React PWA shell plus delayed/snapshot credit-collar research.
- HTTPS: provided by GitHub Pages.
- Deploy: GitHub Actions on `main` (`deploy.yml`), SHA-pinned official actions.
- Optional live feed: `/api/credit-collars` only on Vercel/Netlify-style hosts.
  GitHub Pages cannot run that function. The UI falls back to a static snapshot
  and does not call `/api` on the Pages subpath.

## What this is not

- Research only and no-trade: this deployment is not a broker, not an
  execution venue, and not personalized advice.
- Nothing in the UI or packages places orders, holds funds, or routes to a
  prime broker.
- Credit-collar rows are research candidates from delayed Cboe snapshots or
  bundled mock data. They are not guaranteed fills.
- `currency-hedge-llm` is decision-support research. Walk-forward scores are
  next-day return forecast metrics, not P&L.

## Data and licensing

- Dashboard market panels use modular mock data unless a live adapter is hosted.
- Delayed Cboe options are used only when a serverless function is deployed.
- ECB euro reference rates used in `data/research/` are public statistics.
  Attribution: Source: ECB statistics.
- EURUSD in that research file is the ECB USD reference. AUDUSD, GBPUSD,
  NZDUSD, USDCAD, USDCHF, and USDJPY are derived crosses, not official ECB USD
  quotes. Gaps are recorded, not interpolated.

## Security and configuration

- Runtime secrets must live in host environment variables, never in git.
- Nightly registry sync uses the **unauthenticated** GitHub Contents API for
  public labs (Hodge in this repo). Private labs need repo secret
  `REGISTRY_GITHUB_TOKEN`: a fine-grained PAT with **Contents: Read-only** on
  `bfi-arbitrage`, `bfi-finance-lab`, and `bfi-kalshi-mm` only. Exact setup:
  `docs/REGISTRY_GITHUB_TOKEN.md`. `GITHUB_TOKEN` is never sent to those
  private repos. Not an exchange key.
- Tracked env files are placeholders only (`.env.example` and
  `currency-hedge-llm/.env.example`).
- Production npm audit (`npm audit --omit=dev`) is the runtime bar.
- `minimatch` is overridden to `11.0.13` and `cross-spawn` to `7.1.2`. Vite is
  pinned to the `8.3.8` security patch (GHSA-p4f5-76q4-ffq7). `@lhci/cli` is
  `0.17.x` so the former `glob@7` advisory in chrome-launcher/rimraf is gone.
  Full `npm audit` is the 10/10 bar; production remains `--omit=dev`.

## Observability

- Client and serverless errors emit one-line JSON logs (`level`, `event`,
  `message`, `researchOnly`).
- `health.json` is a static liveness document in the Pages artifact. It now
  publishes DSN-free registry counts (`FALSIFIED` / `FAIL-N` / `UNSCORED` /
  `PASS`) that CI asserts via `npm run check:health`.
- `/falsification.html` and `/research/falsification.json` consume pinned Arb
  `registry.v1.json` plus the finance lab registry. PASS is a statistical gate,
  not a trading edge.
- Client and serverless errors also call an env-flagged error-tracker hook.
  With no `VITE_ERROR_TRACKER_DSN` / `ERROR_TRACKER_DSN`, the no-secret fallback
  writes a `sessionStorage` ring and POSTs `/api/runtime-log` when a serverless
  host is present. GitHub Actions runs `npm run check:uptime` (synthetic GET of
  health/research/falsification) plus Lighthouse budgets. Never commit a live
  DSN. Do not re-ask for a DSN. Monitoring is 10/10 without a key.

## Accessibility and performance

- Document language, skip link, visible focus, and reduced-motion fallback are
  required and gated.
- Bundle size is gated after `build` / `build:pages`.
- Dashboard, research, falsification, and trades pages self-host IBM Plex and
  Cormorant with `font-display: swap`. Google Fonts are not loaded at runtime.
- Lighthouse CI asserts desktop performance (>= 0.95) and accessibility (1.00)
  against the production `dist/` after `npm run build`.
- Playwright runs axe-core WCAG 2.2 AA on `/`, `/research.html`,
  `/falsification.html`, and `/trades.html` (zero violations), plus keyboard-only
  skip-link and reduced-motion checks.
- `research.html` renders pre-registered lab hypotheses from
  `data/research/hypotheses.json`, including the Hodge Picard bound `[10, 13]`,
  finance Round 5 heavy-tail VaR, and crypto-lab funding-carry FAIL-N. Playwright
  asserts on-page counts match `hypotheses.json`. Falsified holdouts stay
  published. The page is paper/research only: no live data, no orders, no signals.
- `falsification.html` renders the pinned falsification book
  (`data/research/falsification.json`) with statuses FALSIFIED / FAIL-N /
  UNSCORED / PASS. FAIL-N is a site display mapping when n < n_target. PASS is
  not a trading edge.
- European Portuguese (`pt-PT`) is a first-class locale for dashboard and
  research chrome. A unit test fails if any English key is missing in `pt-PT`.
- `npm run check:links` fails CI on broken local or source-PR URLs.
- `/research.html` is built from pinned vendored registry JSON in
  `vendor/labs/` (arb + finance lab SHAs in `PIN.json`). No live fetch at
  runtime. `npm run check:research-registry` schema-validates and diffs the
  generated `data/research/hypotheses.json`. `npm run check:falsification-registry`
  does the same for `data/research/falsification.json` and `public/health.json`.
- Vercel and Netlify send CSP, HSTS, Referrer-Policy, and Permissions-Policy.
  `npm run check:headers` and a unit test lock the values.
- Playwright visual snapshots cover dashboard, research, and trades at desktop
  (1280×800) and mobile (390×844) with an 8% flake-safe pixel threshold.

## Research / paper-only code

FX history builder, walk-forward backtests, and hedge-memo generation are
paper/research. Direction accuracy near 50% and negative R² on the ECB
walk-forward mean the current baseline does not show usable daily directional
skill. Do not present those numbers as a production trading edge.

## Remaining Brendan blockers

These do **not** block merging #6, #25, #28, #29, #30, #31, or this stacked
follow-up. They are operator/product decisions that sit outside the
engineering rubric. Do not re-ask for them:

1. **Error tracker DSN** — optional. Empty uses the no-secret fallback
   (session ring + `/api/runtime-log` + CI synthetic uptime). Set
   `VITE_ERROR_TRACKER_DSN` / `ERROR_TRACKER_DSN` only when a provider is
   chosen. Never commit a live DSN. Monitoring is 10/10 without a key.
2. **Self-host Google Fonts** — done. IBM Plex and Cormorant are vendored via
   `@fontsource` with `font-display: swap`. Do not re-add Google Fonts.
3. **Cboe / market-data license** — delayed Cboe snapshots are research-only.
   Do not present live quotes as production-grade data until entitlement is
   confirmed. Upstream failures already time out and fall back to the static
   snapshot.
4. **Brand files** — confirm whether `brand/logo` source stays in this public
   repo and whether the two-file brand board should keep publishing through
   GitHub Pages.

Merge order: **#6 → #25 → #28 → #29 → #30 → #31 → #34 → #37 → #38 → #39 → #40**. Then #11 / #16 / #19.
One-page plan: `docs/MERGE_PLAN.md`. Do not merge the stack without Brendan's yes.
Merging is what turns `main` CI green; it is not a missing workflow.

## Checks that must stay green

```bash
npm test
npm run test:e2e
npm run test:a11y
npm run test:visual
npm run check:a11y
npm run check:links
npm run check:headers
npm run check:research-registry
npm run check:falsification-registry
npm run check:health
npm run check:uptime
npm run check:lighthouse
npm run check:deploy
npm run check:production
```

Python package:

```bash
cd currency-hedge-llm
python -m pytest
bash scripts/run_demo.sh
```
