import { defineConfig } from "vite";
import dyadComponentTagger from "@dyad-sh/react-vite-component-tagger";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  // Builds elements with src/cms/jsx-runtime.ts, so the admin can change any text or picture.
  plugins: [dyadComponentTagger(), react({ jsxImportSource: "@/cms" })],
  build: {
    rollupOptions: {
      output: {
        // Keeps the folder in the file name, so the admin can tell pictures with the same name apart.
        assetFileNames: ({ originalFileNames }) => {
          const source = originalFileNames[0]?.match(/^src\/assets\/(.+)\.\w+$/)?.[1];
          return source ? `assets/${source}-[hash][extname]` : "assets/[name]-[hash][extname]";
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
