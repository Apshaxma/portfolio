import type { Plugin } from "vite";
import { PROFILE } from "../src/portfolio/data";

export const portfolioMeta: Plugin = {
  name: "portfolio-meta",
  transformIndexHtml: {
    order: "pre",
    handler(html) {
      const description = PROFILE.seoDescription
        .replaceAll("&", "&amp;")
        .replaceAll('"', "&quot;")
        .replaceAll("<", "&lt;");
      return html.replaceAll("%PORTFOLIO_DESCRIPTION%", description);
    },
  },
};
