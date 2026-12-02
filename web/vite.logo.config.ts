import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
  define: { "process.env.NODE_ENV": '"production"' },
  build: {
    outDir: "dist-logo",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: { entry: "src/logo-entry.tsx", name: "LogoHero", formats: ["iife"], fileName: () => "logo.js" },
  },
});
