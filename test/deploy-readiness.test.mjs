import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("deploy-readiness checklist calls out Brendan decisions and paper-only locks", async () => {
  const doc = await readFile("docs/DEPLOY_READINESS.md", "utf8");
  assert.match(doc, /\*\*Brendan:\*\*/);
  assert.match(doc, /No live orders/);
  assert.match(doc, /requireMerged/);
  assert.match(doc, /REGISTRY_GITHUB_TOKEN/);
  assert.match(doc, /Cloudflare Pages/);
  assert.match(doc, /No live orders/);
  const scorer = await readFile("scripts/production_readiness.mjs", "utf8");
  assert.match(scorer, /docs\/DEPLOY_READINESS\.md/);
});
