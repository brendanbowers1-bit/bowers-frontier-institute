import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import hypothesesDoc from "../data/research/hypotheses.json" with { type: "json" };
import falsificationDoc from "../data/research/falsification.json" with { type: "json" };
import {
  datasetBibtex,
  falsificationEntryBibtex,
  methodsBibtex,
  researchEntryBibtex,
} from "../src/lib/citations.js";

test("CITATION.cff is a paper-only dataset with a methods preferred citation", async () => {
  const cff = await readFile("CITATION.cff", "utf8");
  assert.match(cff, /cff-version: 1\.2\.0/);
  assert.match(cff, /type: dataset/);
  assert.match(cff, /preferred-citation:/);
  assert.match(cff, /How Bowers Frontier Institute scores lab holdouts/);
  assert.match(cff, /not a trading edge/i);
  assert.match(cff, /No live orders/);
});

test("BibTeX exports cover methods, the public dataset, and every published row", () => {
  const methods = methodsBibtex();
  assert.match(methods, /@misc\{bfi-methods-2026,/);
  assert.match(methods, /not a trading edge/);
  assert.match(datasetBibtex(), /registry\.json/);

  const research = hypothesesDoc.hypotheses ?? [];
  const falsification = falsificationDoc.hypotheses ?? [];
  assert.equal(research.length >= 47, true);
  assert.equal(falsification.length >= 53, true);

  const keys = new Set();
  for (const item of research) {
    const bib = researchEntryBibtex(item);
    assert.match(bib, /@misc\{bfi-research-/);
    assert.match(bib, /not a trading edge/);
    const key = bib.match(/@misc\{([^,]+)/)[1];
    assert.equal(keys.has(key), false, key);
    keys.add(key);
  }
  for (const item of falsification) {
    const bib = falsificationEntryBibtex(item);
    assert.match(bib, /@misc\{bfi-falsification-/);
    assert.match(bib, /not a trading edge/);
    const key = bib.match(/@misc\{([^,]+)/)[1];
    assert.equal(keys.has(key), false, key);
    keys.add(key);
  }
});
