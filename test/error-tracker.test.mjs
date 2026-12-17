import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildErrorEvent,
  isErrorTrackerEnabled,
  readErrorTrackerDsn,
  reportError,
} from "../src/lib/errorTracker.js";
import { reportServerError } from "../server/errorTracker.mjs";
import { createRuntimeLog } from "../src/lib/runtimeLog.js";

test("error tracker falls back without an HTTPS DSN", async () => {
  assert.equal(readErrorTrackerDsn({}), "");
  assert.equal(isErrorTrackerEnabled(""), false);
  assert.equal(isErrorTrackerEnabled("not-a-url"), false);
  const result = await reportError("dashboard_render", new Error("boom"), {
    env: { VITE_ERROR_TRACKER_DSN: "" },
    fetchImpl: async () => {
      throw new Error("Pages has no runtime-log endpoint");
    },
  });
  assert.equal(result.reason, "no_dsn_fallback");
  assert.equal(result.sent, false);
  assert.equal(result.stored, false);
});

test("error tracker stores a no-DSN session ring without a secret", async () => {
  const store = new Map();
  const storage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
  };
  const result = await reportError("dashboard_render", new Error("boom"), {
    env: { VITE_ERROR_TRACKER_DSN: "" },
    storage,
    fetchImpl: async () => ({ ok: false, status: 404 }),
  });
  assert.equal(result.reason, "no_dsn_fallback");
  assert.equal(result.stored, true);
  const ring = JSON.parse(store.get("bfi-runtime-errors"));
  assert.equal(ring[0].event, "dashboard_render");
  assert.equal(ring[0].message, "boom");
  assert.equal(ring[0].stack, undefined);
});

test("error tracker posts JSON when a DSN is set", async () => {
  const calls = [];
  const result = await reportError("dashboard_render", new Error("boom"), {
    dsn: "https://example.test/ingest",
    version: "1.0.0",
    fetchImpl: async (url, init) => {
      calls.push({ url, init });
      return { ok: true, status: 204 };
    },
  });
  assert.equal(result.sent, true);
  assert.equal(calls[0].url, "https://example.test/ingest");
  const body = JSON.parse(calls[0].init.body);
  assert.equal(body.event, "dashboard_render");
  assert.equal(body.message, "boom");
  assert.equal(body.researchOnly, true);
});

test("runtime log still writes locally when tracking is disabled", async () => {
  const lines = [];
  const reports = [];
  const log = createRuntimeLog({
    sink: { error: (line) => lines.push(line) },
    report: async (event, error) => {
      reports.push({ event, message: error.message });
      return { sent: false, reason: "no_dsn" };
    },
  });
  log.error("dashboard_render", new Error("boom"), { version: "1.0.0" });
  assert.equal(JSON.parse(lines[0]).message, "boom");
  await Promise.resolve();
  assert.equal(reports[0].event, "dashboard_render");
});

test("server tracker is a no-op without a DSN", async () => {
  const result = await reportServerError("credit_collar_scan", new Error("timeout"), {
    env: {},
    fetchImpl: async () => {
      throw new Error("fetch should not run");
    },
  });
  assert.deepEqual(result, { sent: false, reason: "no_dsn" });
});

test("buildErrorEvent never includes a stack", () => {
  const payload = buildErrorEvent("dashboard_render", new Error("boom"));
  assert.equal(payload.stack, undefined);
  assert.equal(payload.message, "boom");
});
