// @ts-check
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";

const env = loadEnv("development", ".", "");

export default defineConfig({
  site: env.PUBLIC_SITE_URL || undefined,
  vite: {
    plugins: [tailwindcss()],
  },
});
