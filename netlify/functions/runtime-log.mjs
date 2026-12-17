import { ingestRuntimeLog } from "../../server/runtimeLogIngest.mjs";

const ALLOWED_ORIGINS = new Set([
  "https://brendanbowers1-bit.github.io",
  "https://bowersfrontierinstitute.com",
]);

const jsonHeaders = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

export async function handler(event) {
  const headers = withCorsHeaders(event);

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  const result = ingestRuntimeLog(event.body);
  if (!result.ok) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Invalid runtime log" }),
    };
  }

  console.log(
    JSON.stringify({
      level: "error",
      service: "runtime-log-netlify",
      event: result.record.event,
      message: result.record.message,
      researchOnly: true,
      noTradeExecution: true,
      ts: result.record.ts,
    }),
  );

  return { statusCode: 204, headers, body: "" };
}

function withCorsHeaders(event) {
  const origin = event.headers?.origin ?? event.headers?.Origin;
  if (!ALLOWED_ORIGINS.has(origin)) return jsonHeaders;
  return {
    ...jsonHeaders,
    "Access-Control-Allow-Origin": origin,
    Vary: "Origin",
  };
}
