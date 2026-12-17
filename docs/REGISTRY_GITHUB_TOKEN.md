# `REGISTRY_GITHUB_TOKEN`

Paper/research only. This token is **read-only GitHub**. It never places orders, holds funds, or calls exchange APIs.

Nightly registry sync (`scripts/sync-lab-registries.mjs`) pulls pinned lab JSON from GitHub’s Contents API. Public labs work **without any token**. Private labs need this secret.

## When you do not need a token

Public targets (this repo’s Hodge pin) use the **unauthenticated** GitHub REST API:

```
GET https://api.github.com/repos/<owner>/<repo>/contents/<path>
Accept: application/vnd.github.raw+json
```

No `Authorization` header. A local `node scripts/sync-lab-registries.mjs --apply` with empty env still refreshes Hodge if GitHub rate limits allow it.

If the unauthenticated call returns 403/429, Actions may retry **that public fetch only** with `GITHUB_TOKEN` (same-repo rate-limit fallback). `GITHUB_TOKEN` is never sent to private labs.

## When you still need `REGISTRY_GITHUB_TOKEN`

These labs are **private**. Unauthenticated Contents calls 404. Default `GITHUB_TOKEN` cannot read other private repositories.

| Lab | Repo |
| --- | --- |
| Arbitrage | `brendanbowers1-bit/bfi-arbitrage` |
| Finance | `brendanbowers1-bit/bfi-finance-lab` |
| Kalshi MM | `brendanbowers1-bit/bfi-kalshi-mm` |

Without the secret, those three targets **skip** (`private repo skipped until REGISTRY_GITHUB_TOKEN is set`). Hodge still syncs. The workflow stays green; vendor JSON for private labs is just not refreshed.

## Freshness vs newest green lab PR

`scripts/check-registry-freshness.mjs` (CI job **Frontend lint and build**) compares each pin to the newest **green** pull request in that lab repo. Hodge is filtered to `cursor/hodge-*` so site-stack PRs in this repo are not treated as new Hodge results. Private labs skip with a warning until `REGISTRY_GITHUB_TOKEN` is set; they **fail CI** when the token is present and a newer green lab PR exists. Public Hodge **fails CI** when a newer green Hodge PR exists. Paper/research only. No exchange APIs.

## Exact permission

Store as repo secret `REGISTRY_GITHUB_TOKEN` on `brendanbowers1-bit/bowers-frontier-institute`.

**Fine-grained PAT (preferred)**

1. GitHub → Settings → Developer settings → Fine-grained tokens.
2. Resource owner: `brendanbowers1-bit`.
3. Repository access: **Only select repositories** → `bfi-arbitrage`, `bfi-finance-lab`, `bfi-kalshi-mm`.
4. Repository permissions:
   - **Contents: Read-only**
   - Metadata: Read-only (required, granted automatically)
5. Do **not** grant Actions, Administration, Secrets, Workflows, or Contents: Read and write.
6. Expiration: 90 days or less; rotate when it expires.

**GitHub App installation token**

Same three repos. Permission: **Contents: Read-only**. Installation on `brendanbowers1-bit`.

**Classic PAT (avoid unless you must)**

A classic token needs the `repo` scope to read private repositories. That is broader than Contents read. Prefer fine-grained.

## What this token must never have

- Exchange API keys
- `contents:write` on the lab repos (sync only reads)
- Access to `main` deploy secrets beyond this one read secret
- Permission to place orders or hold funds (there is no trading surface)

## Check locally

```
node scripts/sync-lab-registries.mjs --check
node scripts/sync-lab-registries.mjs --plan
```

`--plan` prints `public-unauthenticated` for Hodge and `skip` or `registry-token` for private labs. It does not call exchange hosts.
