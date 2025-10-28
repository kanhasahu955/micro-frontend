import { defineConfig } from "vite";
import federation from '@originjs/vite-plugin-federation'
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'dashboard',
      filename: 'remoteEntry.js',
      exposes: {
        './DashboardApp': './src/App.tsx',
      },
      shared: ['react', 'react-dom', 'react-router', 'zustand'],
    }),
  ],
  server: {
    port: 5001,
  },
  build: {
    target: "esnext",
    modulePreload: false,
    cssCodeSplit: false,
  },
});
