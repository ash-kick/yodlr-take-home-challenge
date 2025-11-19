import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
     plugins: [react()],
     server: {
          port: 5173,
          proxy: {
               "/users": {
                    target: "http://localhost:3000",
                    changeOrigin: true,
               },
          },
     },
     build: {
          outDir: "public", // the folder we want to use for output of vite build
          emptyOutDir: false, // leave current files in directory alone
     },
});
