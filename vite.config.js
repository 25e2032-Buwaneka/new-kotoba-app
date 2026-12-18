import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// ビルド結果は dist フォルダに出る（wrangler.jsonc の assets.directory と同じ）
export default defineConfig({
  plugins: [react()],
  server: { host: "0.0.0.0", port: 3000, allowedHosts: true },
  build: { outDir: "dist" },
});
