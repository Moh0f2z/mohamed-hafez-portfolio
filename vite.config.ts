import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages project site is served from /<repo-name>/
export default defineConfig({
  base: "/mohamed-hafez-portfolio/",
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2022",
    rollupOptions: {
      input: {
        main: "index.html",
        methodology: "recon-methodology/index.html",
      },
    },
  },
});
