import { defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "2cc7fb2fe99f72858e0557229ac8cdb0",
  worker: defineWorker({
    name: "winrust-web",
    compatibilityDate: "2026-12-18",
    domains: ["winrust.dev", "www.winrust.dev"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
  }),
});
