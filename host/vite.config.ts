import { defineConfig } from "vite";
import federation from "@originjs/vite-plugin-federation";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "pfm-web-app",
      remotes: {
        dashboard: "http://localhost:5001/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom", "react-router", "zustand"],
    }),
  ],
  server: {
    port: 5000,
  },
  build: {
    target: "esnext",
  },
});
