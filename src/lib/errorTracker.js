const HTTPS_DSN = /^https:\/\//i;
const FALLBACK_STORAGE_KEY = "bfi-runtime-errors";
const FALLBACK_RING_SIZE = 20;
const FALLBACK_ENDPOINT = "/api/runtime-log";

export function readErrorTrackerDsn(env = import.meta.env) {
  return String(env?.VITE_ERROR_TRACKER_DSN ?? "").trim();
}

export function isErrorTrackerEnabled(dsn = readErrorTrackerDsn()) {
  return HTTPS_DSN.test(dsn);
}

export function buildErrorEvent(event, error, extra = {}) {
  return {
    event,
    message: error instanceof Error ? error.message : String(error ?? event),
    version: extra.version,
    researchOnly: true,
    noTradeExecution: true,
    ts: extra.ts ?? new Date().toISOString(),
  };
}

function persistFallback(payload, extra = {}) {
  const storage =
    extra.storage ??
    (typeof globalThis.sessionStorage === "object" ? globalThis.sessionStorage : null);
  if (!storage?.getItem || !storage?.setItem) {
    return false;
  }
  try {
    const existing = JSON.parse(storage.getItem(FALLBACK_STORAGE_KEY) || "[]");
    const ring = Array.isArray(existing) ? existing : [];
    ring.push(payload);
    storage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(ring.slice(-FALLBACK_RING_SIZE)));
    return true;
  } catch {
    return false;
  }
}

export async function reportError(event, error, extra = {}) {
  const payload = buildErrorEvent(event, error, extra);
  const stored = persistFallback(payload, extra);
  const dsn = extra.dsn ?? readErrorTrackerDsn(extra.env);
  const fetchImpl = extra.fetchImpl ?? globalThis.fetch;
  const endpoint = extra.fallbackUrl ?? FALLBACK_ENDPOINT;

  if (isErrorTrackerEnabled(dsn) && typeof fetchImpl === "function") {
    try {
      const response = await fetchImpl(dsn, {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
        keepalive: true,
      });
      return {
        sent: response.ok,
        reason: response.ok ? "ok" : `http_${response.status}`,
        stored,
      };
    } catch {
      return { sent: false, reason: "transport_error", stored };
    }
  }

  if (typeof fetchImpl === "function") {
    try {
      const response = await fetchImpl(endpoint, {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
        keepalive: true,
      });
      if (response.ok) {
        return { sent: true, reason: "no_dsn_fallback", stored };
      }
    } catch {
      // GitHub Pages has no /api process. The session ring is the secret-free fallback.
    }
  }

  return { sent: stored, reason: "no_dsn_fallback", stored };
}
