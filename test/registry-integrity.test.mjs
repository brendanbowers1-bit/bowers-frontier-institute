import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { readFile } from "node:fs/promises";

test("registry integrity check exits 0 and pins Round 19 SHAs", () => {
  const result = spawnSync("node", ["scripts/check-registry-integrity.mjs"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /finance#53/);
  assert.match(result.stdout, /Hodge#79/);
  assert.match(result.stdout, /Kalshi#20/);
  assert.match(result.stdout, /arb#51/);
  assert.match(result.stdout, /SOGLIA#13/);
});

test("Frontend CI runs the integrity check inside the existing job", async () => {
  const yaml = await readFile(".github/workflows/ci.yml", "utf8");
  assert.match(yaml, /check:registry-integrity/);
  assert.match(yaml, /check:registry-schema/);
});
