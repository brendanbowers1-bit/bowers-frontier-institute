import { ingestRuntimeLog } from "../server/runtimeLogIngest.mjs";

const ALLOWED_ORIGINS = new Set([
  "https://brendanbowers1-bit.github.io",
  "https://bowersfrontierinstitute.com",
]);

export default async function handler(request, response) {
  setCorsHeaders(request, response);

  if (request.method === "OPTIONS") {
    response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type");
    response.status(204).end();
    return;
  }

  if (request.method !== "POST") {
    response.status(405).json({ error: "Method not allowed" });
    return;
  }

  const result = ingestRuntimeLog(request.body);
  if (!result.ok) {
    response.status(400).json({ error: "Invalid runtime log" });
    return;
  }

  console.log(
    JSON.stringify({
      level: "error",
      service: "runtime-log-api",
      event: result.record.event,
      message: result.record.message,
      researchOnly: true,
      noTradeExecution: true,
      ts: result.record.ts,
    }),
  );
  response.status(204).end();
}

function setCorsHeaders(request, response) {
  const origin = request.headers.origin;
  if (ALLOWED_ORIGINS.has(origin)) {
    response.setHeader("Access-Control-Allow-Origin", origin);
    response.setHeader("Vary", "Origin");
  }
}
