import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("broken-link check enforces a 90-day stale-content floor and is a named CI step", async () => {
  const script = await readFile("scripts/check-links.mjs", "utf8");
  assert.match(script, /STALE_DAYS = 90/);
  assert.match(script, /checkStalePages/);
  assert.match(script, /public\/sitemap\.xml/);
  const yaml = await readFile(".github/workflows/ci.yml", "utf8");
  assert.match(yaml, /Broken-link and stale-content/);
  assert.match(yaml, /npm run check:links/);
});
