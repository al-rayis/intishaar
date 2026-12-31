import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "4cb8336454c42c72d982ad41a732f466",
  worker: {
    name: "intishaar",
    compatibilityDate: "2026-12-31",
    workersDev: true,
    domains: ["intishaar.com", "www.intishaar.com"],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
