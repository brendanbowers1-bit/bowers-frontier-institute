import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

if (!existsSync("dist/index.html")) {
  console.error("Lighthouse CI requires dist/. Run npm run build first.");
  process.exit(1);
}

const env = {
  ...process.env,
  CHROME_FLAGS: "--no-sandbox --headless=new --disable-gpu --disable-dev-shm-usage",
};

const desktop = spawnSync(
  "npx",
  ["--no-install", "lhci", "autorun", "--config=lighthouserc.json"],
  { stdio: "inherit", env },
);

if (desktop.status !== 0) {
  process.exit(desktop.status === null ? 1 : desktop.status);
}

const mobile = spawnSync(
  "npx",
  ["--no-install", "lhci", "autorun", "--config=lighthouserc.mobile.json"],
  { stdio: "inherit", env },
);

if (mobile.status !== 0) {
  process.exit(mobile.status === null ? 1 : mobile.status);
}

console.log("Lighthouse CI desktop and mobile budgets passed.");
