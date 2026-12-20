import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "skier-sh",
    compatibilityDate: "2026-12-20",
    domains: ["skier.sh", "www.skier.sh"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
