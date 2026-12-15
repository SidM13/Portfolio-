import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// Target: https://sidm13.github.io/Portfolio-V3/  (project-site sub-path)
export default defineConfig({
  base: "/Portfolio-V3/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: { outDir: "dist", sourcemap: false },
  // `private/` lives outside `src/` and `public/`, so it is never bundled or copied.
});
