import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://prompt.xiaoming728.com",
  trailingSlash: "never",
  build: { format: "file" },
});
