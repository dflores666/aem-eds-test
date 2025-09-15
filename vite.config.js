import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  esbuild: {
    jsx: "automatic", // Utilise la transformation JSX automatique
  },
  build: {
    outDir: "dist", // ou un dossier spécifique si tu veux séparer
    emptyOutDir: true,
    rollupOptions: {
      input: {
        // tu peux lister explicitement tes blocks React
        "page-reco": "./blocks/page-reco/page-reco.jsx",
      },
      output: {
        entryFileNames: "blocks/[name]/[name].js",
      },
    },
  },
});
