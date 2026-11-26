import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { sqliteContent } from "./vite/sqlite-content.ts";

export default defineConfig({
  plugins: [
    sqliteContent(fileURLToPath(new URL("./data/portfolio.sql", import.meta.url))),
    react(),
    tailwindcss(),
  ],
});
