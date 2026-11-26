import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // No GitHub Pages o projeto fica em /Chessup/; localmente fica na raiz.
  base: process.env.GITHUB_ACTIONS ? "/Chessup/" : "/",
  plugins: [react()]
});