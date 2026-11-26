// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Cambia por la URL real donde publiques el sitio (la usan Open Graph y canonical)
  site: "https://camill.example",
  vite: {
    plugins: [tailwindcss()],
  },
});
