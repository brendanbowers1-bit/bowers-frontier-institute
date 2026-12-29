import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import packageJson from "./package.json" with { type: "json" };

// GitHub Pages serves from /bowers-frontier-institute/
const base = process.env.GITHUB_PAGES === "true" ? "/bowers-frontier-institute/" : "/";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base,
  define: {
    "import.meta.env.VITE_APP_VERSION": JSON.stringify(packageJson.version),
  },
  plugins: [
    react(),
    {
      name: "copy-research-json",
      closeBundle() {
        const destDir = path.resolve(__dirname, "dist/research");
        mkdirSync(destDir, { recursive: true });
        copyFileSync(
          path.resolve(__dirname, "data/research/hypotheses.json"),
          path.join(destDir, "hypotheses.json"),
        );
        copyFileSync(
          path.resolve(__dirname, "data/research/falsification.json"),
          path.join(destDir, "falsification.json"),
        );
        copyFileSync(path.resolve(__dirname, "CITATION.cff"), path.resolve(__dirname, "dist/CITATION.cff"));
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        research: path.resolve(__dirname, "research.html"),
        falsification: path.resolve(__dirname, "falsification.html"),
        methods: path.resolve(__dirname, "methods.html"),
        falsified: path.resolve(__dirname, "falsified.html"),
      },
      output: {
        manualChunks(id) {
          // Keep React in its own chunk. Do not name a shared "charts"
          // chunk: Rolldown would park React inside it (first consumer)
          // and every HTML page would modulepreload ~377KB of Recharts.
          // DashboardPlots.jsx is lazy, so Recharts stays in that async
          // chunk and is not on the / first-paint graph.
          if (
            id.includes("/node_modules/react/") ||
            id.includes("/node_modules/react-dom/") ||
            id.includes("/node_modules/scheduler/")
          ) {
            return "react";
          }
          if (
            id.includes("node_modules/motion") ||
            id.includes("node_modules/framer-motion")
          ) {
            return "motion";
          }
          if (id.includes("node_modules/lucide-react")) {
            return "vendor";
          }
        },
      },
    },
  },
});
