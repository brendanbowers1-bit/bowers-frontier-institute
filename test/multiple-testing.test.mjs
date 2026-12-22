import assert from "node:assert/strict";
import test from "node:test";
import { bhRejectCount, conservativeTests, holmRejectCount } from "../src/lib/multipleTesting.js";

test("Holm and BH FDR stay at zero without published discovery p-values", () => {
  const items = [
    { displayStatus: "PASS" },
    { displayStatus: "PASS" },
    { displayStatus: "FALSIFIED" },
    { displayStatus: "UNSCORED" },
  ];
  const tests = conservativeTests(items, 0.05);
  assert.equal(tests.length, 3);
  assert.equal(holmRejectCount(tests, 0.05), 0);
  assert.equal(bhRejectCount(tests, 0.05), 0);
});

test("all-PASS families stay at zero without a p-value below the family threshold", () => {
  const tests = conservativeTests([{ displayStatus: "PASS" }, { displayStatus: "PASS" }], 0.05);
  assert.equal(holmRejectCount(tests, 0.05), 0);
  assert.equal(bhRejectCount(tests, 0.05), 0);
});
