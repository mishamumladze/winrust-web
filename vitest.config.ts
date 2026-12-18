import { defineConfig } from "vitest/config";

// Kept separate from vite.config.ts so unit tests never boot the vinext/Cloudflare plugins.
export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
