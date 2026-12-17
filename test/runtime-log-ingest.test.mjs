import assert from "node:assert/strict";
import { test } from "node:test";
import { ingestRuntimeLog } from "../server/runtimeLogIngest.mjs";

test("runtime-log ingest accepts paper-only events without stacks", () => {
  const result = ingestRuntimeLog({
    event: "dashboard_render",
    message: "boom",
    researchOnly: true,
  });
  assert.equal(result.ok, true);
  assert.equal(result.record.event, "dashboard_render");
  assert.equal(result.record.stack, undefined);
});

test("runtime-log ingest rejects stacks", () => {
  const result = ingestRuntimeLog({
    event: "dashboard_render",
    message: "boom",
    stack: "Error: boom",
  });
  assert.equal(result.ok, false);
  assert.equal(result.error, "stacks_forbidden");
});
