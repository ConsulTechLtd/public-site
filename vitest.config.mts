import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// The "@" alias mirrors the tsconfig paths mapping for tests and components.
// Resolved from this file so the config works regardless of the caller's cwd.
const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": rootDir,
    },
  },
  test: {
    environment: "node",
    exclude: ["**/node_modules/**", "**/.next/**", "**/out/**", "**/dist/**"],
  },
});
