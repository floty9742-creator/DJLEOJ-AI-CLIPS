import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist-pole",
    emptyOutDir: true,
    lib: { entry: "src/pole-entry.ts", name: "Pole3D", formats: ["iife"], fileName: () => "pole.js" },
  },
});
