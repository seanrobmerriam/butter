import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({ base: "/astro/", vite: { plugins: [tailwindcss()] } });
