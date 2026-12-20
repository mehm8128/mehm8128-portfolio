import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "mehm8128-portfolio",
    compatibilityDate: "2026-12-20",
    assets: {
      notFoundHandling: "404-page",
    },
    previewUrls: true,
  },
});
