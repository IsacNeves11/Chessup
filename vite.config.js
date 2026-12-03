import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  // No GitHub Pages o projeto fica em /Chessup/; na Vercel fica na raiz.
  base: process.env.GITHUB_ACTIONS ? "/Chessup/" : "/",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      includeAssets: ["imagens/favicon.svg", "imagens/logo-chessup.png"],
      manifest: {
        id: "/",
        name: "Chess Up — Xadrez",
        short_name: "Chess Up",
        description: "Jogue xadrez, pratique e acompanhe sua evolução.",
        lang: "pt-BR",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "any",
        background_color: "#f5f7fa",
        theme_color: "#10283d",
        icons: [
          {
            src: "/imagens/pwa-icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/imagens/pwa-icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/imagens/pwa-icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,woff,woff2}"],
        cleanupOutdatedCaches: true
      }
    })
  ]
});
