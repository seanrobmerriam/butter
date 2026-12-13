// Builds one small app per framework against the @butterui packages, then checks that each build
// holds the components' Tailwind classes and the theme's tokens. A package with a broken `exports`
// map, a missing file or a `styles.css` that Tailwind can't follow fails here.
// Run after `pnpm build:packages`: node build.mjs [framework…]
import fs from "node:fs";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";

const root = import.meta.dirname;
const out = path.join(root, "dist");

// Framework plugins load lazily, so a run for one framework doesn't load the others' compilers.
const PLUGINS = {
  react: async () => [(await import("@vitejs/plugin-react")).default()],
  vue: async () => [(await import("@vitejs/plugin-vue")).default()],
  // The packaged components' accessibility warnings are the library's to fix, not this check's.
  svelte: async () => [(await import("@sveltejs/vite-plugin-svelte")).svelte({ onwarn: () => {} })],
  solid: async () => [(await import("vite-plugin-solid")).default()],
  qwik: async () => [(await import("@qwik.dev/core/optimizer")).qwikVite({ csr: true, srcDir: path.join(root, "qwik") })],
  angular: async () => [
    (await import("@analogjs/vite-plugin-angular")).default({ tsconfig: path.join(root, "angular/tsconfig.json") }),
  ],
};
const FRAMEWORKS = [...Object.keys(PLUGINS), "astro"];

// Rules each build's CSS must hold: a component class from the package, and a token from theme.css.
const EXPECTED = [/\.bg-primary\b/, /\.border-input\b/, /--color-primary:\s*#fcd748/];

const chosen = process.argv.slice(2);
for (const name of chosen) if (!FRAMEWORKS.includes(name)) throw new Error(`Unknown framework ${name}.`);
const failures = [];

for (const framework of chosen.length > 0 ? chosen : FRAMEWORKS) {
  const target = path.join(out, framework);
  fs.rmSync(target, { recursive: true, force: true });
  try {
    if (framework === "astro") {
      const { build } = await import("astro");
      await build({ root: path.join(root, "astro"), outDir: target, logLevel: "warn" });
    } else {
      const { build } = await import("vite");
      await build({
        root: path.join(root, framework),
        configFile: false,
        logLevel: "warn",
        plugins: [tailwindcss(), ...(await PLUGINS[framework]())],
        // Served under /<framework>/ when a person opens the builds side by side.
        base: `/${framework}/`,
        build: { outDir: target, emptyOutDir: true },
      });
    }
    const css = fs
      .readdirSync(target, { recursive: true })
      .filter((file) => file.endsWith(".css"))
      .map((file) => fs.readFileSync(path.join(target, file), "utf8"))
      .join("\n");
    const missing = EXPECTED.filter((pattern) => !pattern.test(css));
    if (missing.length > 0) throw new Error(`the built CSS lacks ${missing.join(", ")}`);
    console.log(`✓ ${framework}`);
  } catch (error) {
    console.error(`✗ ${framework}: ${error instanceof Error ? error.message : error}`);
    failures.push(framework);
  }
}

if (failures.length > 0) {
  console.error(`\n${failures.length} fixture(s) failed: ${failures.join(", ")}`);
  process.exit(1);
}
