import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, normalize } from "node:path";

const distDir = new URL("../dist/", import.meta.url);
const lighthousePath = new URL("../lighthouserc.json", import.meta.url);
const mobileLighthousePath = new URL("../lighthouserc.mobile.json", import.meta.url);
const healthSource = new URL("../public/health.json", import.meta.url);
const hypothesesSource = new URL("../data/research/hypotheses.json", import.meta.url);

if (!existsSync(new URL("./index.html", distDir))) {
  console.error("Synthetic uptime requires dist/. Run npm run build first.");
  process.exit(1);
}

const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".json", "application/json; charset=utf-8"],
]);

const toDistPath = (urlPath) => {
  let path = urlPath === "/" ? "/index.html" : urlPath;
  const normalized = normalize(path).replace(/^(\.\.(\/|\\|$))+/, "");
  return new URL(`.${normalized}`, distDir);
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://127.0.0.1");
    const body = await readFile(toDistPath(url.pathname));
    response.writeHead(200, {
      "content-type": contentTypes.get(extname(toDistPath(url.pathname).pathname)) ?? "application/octet-stream",
    });
    response.end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
});

const listen = () =>
  new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(server.address().port));
  });

const close = () =>
  new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });

const assertOk = async (origin, path) => {
  const response = await fetch(`${origin}${path}`);
  if (!response.ok) {
    throw new Error(`Synthetic uptime ${path} returned ${response.status}`);
  }
  return response;
};

const lighthouse = JSON.parse(await readFile(lighthousePath, "utf8"));
const perfMin = lighthouse.ci?.assert?.assertions?.["categories:performance"]?.[1]?.minScore;
const a11yMin = lighthouse.ci?.assert?.assertions?.["categories:accessibility"]?.[1]?.minScore;
if (perfMin == null || a11yMin == null) {
  throw new Error("lighthouserc.json must keep performance and accessibility budget assertions.");
}
const bpMin = lighthouse.ci?.assert?.assertions?.["categories:best-practices"]?.[1]?.minScore;
const seoMin = lighthouse.ci?.assert?.assertions?.["categories:seo"]?.[1]?.minScore;
if (perfMin < 1 || a11yMin < 1 || bpMin < 1 || seoMin < 1) {
  throw new Error("Lighthouse budgets must be 1.00 on performance, accessibility, best-practices, and SEO.");
}
const desktopLcp = lighthouse.ci?.assert?.assertions?.["largest-contentful-paint"]?.[1]?.maxNumericValue;
const desktopCls = lighthouse.ci?.assert?.assertions?.["cumulative-layout-shift"]?.[1]?.maxNumericValue;
if (desktopLcp == null || desktopLcp > 2500 || desktopCls == null || desktopCls > 0.1) {
  throw new Error("Desktop Lighthouse must keep LCP ≤2500ms and CLS ≤0.1.");
}
if (lighthouse.ci?.collect?.numberOfRuns < 3 || lighthouse.ci?.assert?.aggregationMethod !== "median") {
  throw new Error("Lighthouse CI must use 3-run medians.");
}
const mobile = JSON.parse(await readFile(mobileLighthousePath, "utf8"));
const mobilePerf = mobile.ci?.assert?.assertions?.["categories:performance"]?.[1]?.minScore;
const mobileA11y = mobile.ci?.assert?.assertions?.["categories:accessibility"]?.[1]?.minScore;
const mobileBp = mobile.ci?.assert?.assertions?.["categories:best-practices"]?.[1]?.minScore;
const mobileSeo = mobile.ci?.assert?.assertions?.["categories:seo"]?.[1]?.minScore;
if (mobile.ci?.collect?.settings?.formFactor !== "mobile") {
  throw new Error("lighthouserc.mobile.json must use the mobile form factor.");
}
if (mobilePerf == null || mobileA11y < 1 || mobileBp < 1 || mobileSeo < 1) {
  throw new Error("Mobile Lighthouse must keep accessibility, best-practices, and SEO at 1.00.");
}
const mobileLcp = mobile.ci?.assert?.assertions?.["largest-contentful-paint"]?.[1]?.maxNumericValue;
const mobileCls = mobile.ci?.assert?.assertions?.["cumulative-layout-shift"]?.[1]?.maxNumericValue;
if (mobileLcp == null || mobileLcp > 4000 || mobileCls == null || mobileCls > 0.1) {
  throw new Error("Mobile Lighthouse must keep LCP ≤4000ms and CLS ≤0.1.");
}
if (mobile.ci?.collect?.numberOfRuns < 3 || mobile.ci?.assert?.aggregationMethod !== "median") {
  throw new Error("Mobile Lighthouse CI must use 3-run medians.");
}

const port = await listen();
const origin = `http://127.0.0.1:${port}`;

try {
  for (const path of ["/", "/health.json", "/research.html", "/falsification.html", "/methods.html", "/falsified.html", "/research-status.html", "/research-status.json", "/research/hypotheses.json", "/research/falsification.json", "/registry.json", "/registry.schema.json", "/registry.csv", "/feed.xml", "/replication-manifest.json", "/replication-manifest.csv", "/survival-summary.json", "/CITATION.cff"]) {
    await assertOk(origin, path);
  }

  const health = await (await fetch(`${origin}/health.json`)).json();
  if (health.status !== "ok" || health.errorTrackerDsnConfigured !== false) {
    throw new Error("health.json must stay DSN-free with status ok.");
  }
  if (health.monitoring?.noSecretRequired !== true || health.monitoring?.fallback !== "session-ring+runtime-log+synthetic-uptime") {
    throw new Error("health.json must advertise the no-secret monitoring fallback.");
  }

  const hypotheses = await (await fetch(`${origin}/research/hypotheses.json`)).json();
  const expected = JSON.parse(await readFile(hypothesesSource, "utf8"));
  if (hypotheses.hypotheses?.length !== expected.hypotheses.length) {
    throw new Error("Published hypotheses.json count must match the pinned registry.");
  }
  const hodge = hypotheses.hypotheses.find((item) => item.id === "hodge-picard-bound");
  if (!hodge?.metrics?.[0]?.value?.includes("[10, 13]")) {
    throw new Error("Published hypotheses.json must surface the Hodge Picard bound [10, 13].");
  }

  const sourceHealth = JSON.parse(await readFile(healthSource, "utf8"));
  if (sourceHealth.monitoring?.fallback !== health.monitoring.fallback) {
    throw new Error("dist/health.json monitoring fallback must match public/health.json.");
  }

  console.log(
    `Synthetic uptime passed (DSN-free; ${hypotheses.hypotheses.length} research rows; Lighthouse budgets perf>=${perfMin} a11y>=${a11yMin}; mobile a11y>=${mobileA11y} perf>=${mobilePerf}).`,
  );
} finally {
  await close();
}
