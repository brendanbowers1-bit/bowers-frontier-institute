const MAX_MESSAGE = 240;
const MAX_EVENT = 80;

export function ingestRuntimeLog(body) {
  const payload = typeof body === "string" ? parseJson(body) : body;
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, error: "invalid_payload" };
  }
  if (payload.stack != null) {
    return { ok: false, error: "stacks_forbidden" };
  }
  const event = String(payload.event ?? "").trim();
  const message = String(payload.message ?? "").trim();
  if (!event || event.length > MAX_EVENT) {
    return { ok: false, error: "invalid_event" };
  }
  if (!message || message.length > MAX_MESSAGE) {
    return { ok: false, error: "invalid_message" };
  }
  return {
    ok: true,
    record: {
      event,
      message,
      researchOnly: true,
      noTradeExecution: true,
      ts: typeof payload.ts === "string" ? payload.ts : new Date().toISOString(),
    },
  };
}

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
