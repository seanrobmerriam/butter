import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "@uxfront/unframework/config";

const previewTheme = decodeURIComponent(new URL("./preview/theme.css", import.meta.url).pathname);

export default defineConfig({
  targets: ["react", "vue", "svelte", "solid", "angular", "qwik", "astro"],
  srcDir: "src",
  outDir: "dist",
  typeOracle: "tsgo",
  // `unframework preview`: Tailwind, and a stand-in theme loaded into every preview frame.
  vite: () => ({
    plugins: [
      tailwindcss(),
      {
        name: "astroaccess:preview-theme",
        transform(code: string, id: string) {
          if (!/[\\/]preview[\\/]frame\.js$/.test(id.split("?")[0] ?? "")) return null;
          return { code: `import ${JSON.stringify(previewTheme)};\n${code}`, map: null };
        },
      },
    ],
  }),
});
