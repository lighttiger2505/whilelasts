import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-vite-plugin";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), TanStackRouterVite()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    env: {
      TZ: "Asia/Tokyo",
    },
    coverage: {
      provider: "v8",
      include: ["src/lib/**/*.ts", "src/i18n/ja.ts", "src/i18n/en.ts"],
      exclude: ["**/*.test.ts"],
    },
  },
});
