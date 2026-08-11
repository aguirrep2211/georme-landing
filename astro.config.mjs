import { defineConfig } from "astro/config";

export default defineConfig({
  outDir: ".cloudflare-dist",
  publicDir: "public",
  site: "https://georme.com",
  build: {
    format: "file"
  },
  output: "static"
});
