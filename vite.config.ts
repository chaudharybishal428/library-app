import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// On GitHub Pages the app lives at /library-app/, so production builds and
// the local preview of them need that base path. Dev and tests use "/".
export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/library-app/" : "/",
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    css: false,
  },
}));