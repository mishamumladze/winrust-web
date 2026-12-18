import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersResponseStoreServiceBindingConfig } from "@vinext/cloudflare/cache/config";

const responseStore = await createWorkersResponseStoreServiceBindingConfig({
  worker: {
    name: "winrust-web-response-store",
    compatibilityDate: "2026-12-18",
  },
  bucket: "winrust-web-response-store-cache-bodies",
});

export const responseStoreServiceBinding = responseStore.serviceBindingWorker;

export default defineConfig({
  accountId: "2cc7fb2fe99f72858e0557229ac8cdb0",
  worker: defineWorker({
    ...responseStore.applicationWorker,
    name: "winrust-web",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-18",
    domains: ["winrust.dev", "www.winrust.dev"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...responseStore.applicationWorker.env,
      ASSETS: bindings.assets(),
      GITHUB_TOKEN: bindings.secret(),
    },
  }),
});
