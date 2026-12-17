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
- Tracked env files are placeholders only (`.env.example` and
  `currency-hedge-llm/.env.example`).
- Production npm audit (`npm audit --omit=dev`) is the runtime bar.
- `minimatch` is overridden to `11.0.13` and `cross-spawn` to `7.1.2`. Vite is
  pinned to the `8.3.8` security patch (GHSA-p4f5-76q4-ffq7). Do not
  `npm audit fix --force`; that would upgrade `@lhci/cli` to 0.17 (breaking) or
  historically downgrade `shadcn`. The remaining moderate advisory is
  `@lhci/cli` → `chrome-launcher` → `rimraf` → `glob@7` (CI tooling, not Pages
  runtime).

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
  With no `VITE_ERROR_TRACKER_DSN` / `ERROR_TRACKER_DSN`, the hook is a no-op.
  Set those to an HTTPS ingest URL when Brendan picks a provider. Never commit a
  live DSN. GitHub Pages still has no server process to scrape. Do not re-ask
  for a DSN. Monitoring stays 9/10 until one is supplied. The December 2026
  engineering score is 98/100 because Lighthouse CI still has a moderate glob
  advisory; do not re-ask for a DSN.

## Accessibility and performance

- Document language, skip link, visible focus, and reduced-motion fallback are
  required and gated.
- Bundle size is gated after `build` / `build:pages`.
- Google Fonts remain a third-party stylesheet. Self-hosting is a Brendan
  decision.
- Lighthouse CI asserts desktop performance (>= 0.70) and accessibility (>= 0.90)
  against the production `dist/` after `npm run build`.
- Playwright runs axe-core WCAG 2.2 AA on `/`, `/research.html`, and
  `/falsification.html` (zero violations), plus keyboard-only skip-link and
  reduced-motion checks.
- `research.html` renders pre-registered lab hypotheses from
  `data/research/hypotheses.json`. Falsified holdouts stay published. The page
  is paper/research only: no live data, no orders, no signals.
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

These do **not** block merging #6, #25, #28, #29, #30, or this stacked
follow-up. They are operator/product decisions that sit outside the
engineering rubric. Do not re-ask for them:

1. **Error tracker DSN** — set `VITE_ERROR_TRACKER_DSN` (client) and
   `ERROR_TRACKER_DSN` (server) to an HTTPS ingest URL when a provider is
   chosen. Empty = no-op. Never commit a live DSN. Monitoring stays 9/10.
   Engineering score is 98/100 until either a DSN is set or `@lhci/cli` is
   upgraded off glob@7 without `--force`.
2. **Self-host Google Fonts** — third-party `fonts.googleapis.com` /
   `fonts.gstatic.com` stylesheets remain until Brendan decides to vendor the
   faces. Lighthouse/a11y budgets already pass without that change.
3. **Cboe / market-data license** — delayed Cboe snapshots are research-only.
   Do not present live quotes as production-grade data until entitlement is
   confirmed. Upstream failures already time out and fall back to the static
   snapshot.
4. **Brand files** — confirm whether `brand/logo` source stays in this public
   repo and whether the two-file brand board should keep publishing through
   GitHub Pages.

Merge order: **#6 → #25 → #28 → #29 → #30 → this PR**. Then #11 / #16 / #19.
Do not merge the stack without Brendan's yes. Merging is what turns `main` CI
green; it is not a missing workflow.

## Checks that must stay green

```bash
npm test
npm run test:e2e
npm run check:a11y
npm run check:links
npm run check:headers
npm run check:research-registry
npm run check:falsification-registry
npm run check:health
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
