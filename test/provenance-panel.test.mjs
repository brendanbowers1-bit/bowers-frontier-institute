import assert from "node:assert/strict";
import test from "node:test";
import pit from "../vendor/labs/bfi-finance-lab/pit_capture_versions.json" with { type: "json" };

test("pinned PIT versions freeze phase133 and version phase144", () => {
  assert.equal(pit.locked_capture_id, "phase133");
  assert.equal(
    pit.locked_capture_sha256,
    "c5e67f427362523541b041d0d2971791e6a65f16fdbf212ced649f006e41d67b",
  );
  assert.equal(pit.paper_only, true);
  assert.equal(pit.live_orders, false);
  const phase133 = pit.snapshots.find((item) => item.id === "phase133");
  const phase144 = pit.snapshots.find((item) => item.id === "phase144");
  assert.equal(phase133.mutable, false);
  assert.equal(phase144.overlap_bit_identical, true);
  assert.equal(phase144.last_observation_date, "2026-12-17");
});
