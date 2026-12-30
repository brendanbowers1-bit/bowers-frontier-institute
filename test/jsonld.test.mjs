import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { organizationNode, ORG_ID } from "../src/lib/citations.js";

test("Organization JSON-LD is first-class and sitemap/robots stay in CI", async () => {
  const org = organizationNode();
  assert.equal(org["@type"], "Organization");
  assert.equal(org["@id"], ORG_ID);
  assert.match(org.description, /No live orders/);
  const yaml = await readFile(".github/workflows/ci.yml", "utf8");
  assert.match(yaml, /npm run check:jsonld/);
  const robots = await readFile("public/robots.txt", "utf8");
  assert.match(robots, /Sitemap:/);
});
