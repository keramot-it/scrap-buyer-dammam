import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "scrap-buyer-dammam",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-27",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      NEXT_PUBLIC_SITE_URL: bindings.text(
        "https://scrap-buyer-dammam.keramot-it.workers.dev"
      ),
    },
  }),
});
