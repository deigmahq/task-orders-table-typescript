import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Code kept inside the repository (vendor/<name>/index.ts) resolves by its name, so there is
// nothing to install for it.
const vendorDir = fileURLToPath(new URL("./vendor/", import.meta.url));
const vendored = existsSync(vendorDir) ? readdirSync(vendorDir) : [];

export default defineConfig({
  esbuild: { jsx: "automatic" },
  resolve: {
    alias: vendored.map((name) => ({
      find: new RegExp(`^${name}$`),
      replacement: `${vendorDir}${name}/index.ts`,
    })),
  },
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/setup.ts"],
  },
});
