import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import { portfolioMeta } from "./scripts/portfolio-meta";

// GitHub Pages publishes this repository under /portfolio/.
// Mirrors vite.config.ts (react + tailwind + @ alias + React dedupe) but omits
// the vlyPlugin, which requires platform services unavailable in this build
// container. Not used by the dev server.
export default defineConfig({
  base: "/portfolio/",
  plugins: [portfolioMeta, react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react/jsx-runtime", "react-dom", "react-dom/client"],
  },
  build: {
    sourcemap: false,
  },
});
