// Compiles src/ to every framework, applies overrides/ and astro-scripts/, packages each framework, and writes:
//   - dist/<framework>/            the framework's source tree, which the docs generator reads
//   - packages/<framework>/dist/   the packaged build that @butterui/<framework> publishes
// Run: pnpm build
//
// overrides/ holds hand-written outputs for the two components whose attributes (id, class, aria-*)
// Unframework can't forward: their root is a conditional, which takes no fallthrough (UF3045). If one's
// source changes, the build stops until its overrides are updated and its hash below is too.
//
// `unframework build --package` packages straight from the compiler, so it would ship the compiled
// versions instead. This script runs the same steps as that command (compile, write the trees, run
// each framework's packager) through the CLI's own modules, and puts the overrides into the compiled
// files in between. Those modules aren't a public API, so @uxfront/unframework is pinned to an exact
// version in package.json: check this script still runs before upgrading it.
import { createHash } from "node:crypto";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = import.meta.dirname;
const dist = path.join(root, "dist");
const packages = path.resolve(root, "..");
const OVERRIDDEN = {
  "input/Input.uf.tsx": "6120002e74ea83a5",
  "input-group/InputGroupInput.uf.tsx": "6aa7e2d46722e035",
};

for (const [file, expected] of Object.entries(OVERRIDDEN)) {
  const hash = createHash("sha256").update(fs.readFileSync(path.join(root, "src", file))).digest("hex").slice(0, 16);
  if (hash !== expected) throw new Error(`${file} changed (${hash}). Update its files in overrides/, then its hash in build.mjs.`);
}

// The CLI that `unframework build` runs, resolved through the umbrella package that depends on it.
const require = createRequire(import.meta.url);
const umbrella = path.dirname(require.resolve("@uxfront/unframework/package.json"));
const cli = path.dirname(createRequire(path.join(umbrella, "package.json")).resolve("@unframework.dev/cli/package.json"));
const load = (file) => import(pathToFileURL(path.join(cli, "dist", file)).href);
const { compileSources, printable } = await load("compilation.js");
const { PACKAGE_DIRECTORY, planPackage } = await load("package/index.js");
const { formatDiagnostics } = await import(
  pathToFileURL(createRequire(path.join(cli, "package.json")).resolve("@unframework.dev/diagnostics")).href
);

const io = {
  cwd: root,
  stdout: (text) => void process.stdout.write(text),
  stderr: (text) => void process.stderr.write(text),
};

// 1. Compile, as `unframework build --package` does. Warnings print; errors stop the build.
const compiled = await compileSources(io, undefined, [PACKAGE_DIRECTORY]);
const { status, diagnostics, sources, config, trees, helpers, authored, configFile } = compiled;
io.stderr(printable(formatDiagnostics(diagnostics, sources)));
if (status !== 0 || !config) process.exit(status || 1);

// 2. Put each override in place of the compiled file at the same path in its framework's tree.
for (const framework of fs.readdirSync(path.join(root, "overrides"))) {
  const files = trees.get(framework);
  if (!files) throw new Error(`overrides/${framework} has no compiled tree. Is ${framework} in unframework.config.ts?`);
  const directory = path.join(root, "overrides", framework);
  for (const relative of fs.readdirSync(directory, { recursive: true })) {
    const from = path.join(directory, relative);
    if (!fs.statSync(from).isFile()) continue;
    const filePath = relative.split(path.sep).join("/");
    const file = files.find((each) => each.path === filePath);
    if (!file) throw new Error(`overrides/${framework}/${filePath} replaces no compiled file. Check its path.`);
    file.contents = fs.readFileSync(from, "utf8");
    delete file.map;
  }
}

// 2a. Small fixes to compiled files, for compiler output that is wrong in one framework. Each one
// must match exactly, so the build stops when a new Unframework version changes the output and the
// fix can be checked (and dropped, if the compiler now gets it right).
const FIXES = [
  {
    // Solid types Spinner's attributes as HugeIcon's props minus the ones Spinner declares, but keeps
    // `icon`, which Spinner sets itself, so `<Spinner />` failed to type-check for want of an `icon`.
    // The other frameworks leave it out.
    framework: "solid",
    file: "spinner/Spinner.tsx",
    from: 'Omit<ComponentProps<typeof HugeIcon>, "size" | "label" | "color">',
    to: 'Omit<ComponentProps<typeof HugeIcon>, "size" | "label" | "color" | "icon">',
  },
  // Angular passes Tree's `node` slot down through each TreeBranch, but without the slot's props, so
  // filling the slot (as FileTree does) read `node` from undefined.
  ...[
    ["tree/tree.ts", "          "],
    ["tree/tree-branch.ts", "                  "],
  ].map(([file, indent]) => ({
    framework: "angular",
    file,
    from: `${indent}<ng-template ufTreeBranchNode>\n${indent}  <ng-container [ngTemplateOutlet]="template" />`,
    to: `${indent}<ng-template ufTreeBranchNode let-slot>\n${indent}  <ng-container [ngTemplateOutlet]="template" [ngTemplateOutletContext]="{ $implicit: slot, node: slot.node, open: slot.open }" />`,
  })),
];
for (const { framework, file: filePath, from, to } of FIXES) {
  const file = trees.get(framework)?.find((each) => each.path === filePath);
  if (!file?.contents.includes(from)) throw new Error(`The ${framework} fix for ${filePath} no longer matches its compiled output. Check it, then update or remove it in build.mjs.`);
  file.contents = file.contents.replace(from, () => to);
}

// 2b. Astro components render on the server only, so a component's browser behaviour lives in
// astro-scripts/<dir>/<Name>.client.ts. Each one is bundled into a small script and inlined right
// after the component's markup (Astro doesn't bundle a <script> in a component that comes from a
// package). It runs as soon as the browser parses it, before the page paints, so it must set each
// element up once however many copies of the component, and so of the script, a page holds.
//
// `tsconfig: false`, here and in step 4: packages/source has no tsconfig.json, so tsdown would look in
// every folder above it, the ones outside the repo too, and fail on a stray one there.
const { build: tsdownAstro } = await import("tsdown");
const astroScripts = path.join(root, "astro-scripts");
const astroFiles = trees.get("astro");
for (const relative of fs.existsSync(astroScripts) ? fs.readdirSync(astroScripts, { recursive: true }) : []) {
  const match = /^(.*)\.client\.ts$/.exec(relative.split(path.sep).join("/"));
  if (!match) continue;
  const component = astroFiles?.find((each) => each.path === `${match[1]}.astro`);
  if (!component) throw new Error(`astro-scripts/${match[0]} has no ${match[1]}.astro to load it. Check its path.`);
  const outDir = fs.mkdtempSync(path.join(root, "node_modules", ".astro-script-"));
  await tsdownAstro({
    entry: { script: path.join(astroScripts, relative) },
    outDir,
    format: "iife",
    platform: "browser",
    // A page script can't import anything, so icon data and helpers are bundled in.
    deps: { alwaysBundle: [/.*/] },
    minify: true,
    dts: false,
    logLevel: "warn",
    config: false,
    tsconfig: false,
  });
  const script = fs.readdirSync(outDir).find((name) => name.endsWith(".js"));
  const code = fs.readFileSync(path.join(outDir, script), "utf8").trim();
  fs.rmSync(outDir, { recursive: true, force: true });
  component.contents += `\n<script is:inline set:html={${JSON.stringify(code)}} />\n`;
}

// 3. Check every packager is installed, write the trees, then package them.
const plan = await planPackage({ root, config, trees, authored, configFile });
if (plan.diagnostics.length > 0) {
  io.stderr(printable(formatDiagnostics(plan.diagnostics, sources)));
  process.exit(1);
}
for (const [target, files] of trees) {
  const directory = path.join(config.outDir, target);
  fs.rmSync(directory, { recursive: true, force: true });
  const shared = helpers.get(target) ?? new Set();
  for (const file of files) writeOutput(directory, file, config.srcDir, shared.has(file.path));
}
const failed = await plan.run();
if (failed.length > 0) {
  io.stderr(printable(formatDiagnostics(failed, sources)));
  process.exit(1);
}

// 4. `toast()` is plain TypeScript that each framework's Toaster listens to through a window event,
// so every package ships the same build of it as `@butterui/<framework>/toast`.
const { build: tsdown } = await import("tsdown");
const shared = path.join(dist, "shared");
await tsdown({
  entry: { toast: path.join(root, "src/toast/toast.ts") },
  outDir: shared,
  format: "esm",
  platform: "neutral",
  dts: true,
  clean: true,
  logLevel: "warn",
  config: false,
  tsconfig: false,
});

// 5. Each @butterui/<framework> package publishes its framework's packaged build as dist/.
const packaged = path.join(dist, PACKAGE_DIRECTORY);
for (const framework of trees.keys()) {
  const target = path.join(packages, framework, "dist");
  fs.rmSync(target, { recursive: true, force: true });
  fs.cpSync(path.join(packaged, framework), target, { recursive: true });
  // ng-packagr writes a manifest of its own; @butterui/angular's package.json replaces it.
  fs.rmSync(path.join(target, "package.json"), { force: true });
  fs.cpSync(shared, path.join(target, "shared"), { recursive: true });
  fs.copyFileSync(path.join(root, "theme.css"), path.join(packages, framework, "theme.css"));
}

// 5a. The React and Vue builds are plain JavaScript, which a server-rendered app (Nuxt, React Router)
// loads straight into Node, and Node can't import a .css file ('Unknown file extension ".css"'). So
// their component styles go into one dist/components.css, which the package's styles.css imports, and
// the JavaScript imports none. Svelte, Solid and Astro keep theirs beside each component: on a server,
// those packages always go through the app's bundler, which has to compile them.
for (const framework of ["react", "vue"]) {
  const target = path.join(packages, framework, "dist");
  const files = fs.readdirSync(target, { recursive: true }).map((file) => path.join(target, file));
  const stylesheets = files.filter((file) => file.endsWith(".css")).sort();
  if (stylesheets.length === 0) throw new Error(`The ${framework} build has no .css files. If the compiler stopped writing them, remove step 5a.`);
  const css = stylesheets.map((file) => fs.readFileSync(file, "utf8").trim()).join("\n\n");
  for (const file of stylesheets) fs.rmSync(file);
  fs.writeFileSync(path.join(target, "components.css"), `${css}\n`);
  for (const file of files.filter((each) => each.endsWith(".js"))) {
    const code = fs.readFileSync(file, "utf8");
    const without = code.replace(/^import "[^"]+\.css";\n/gm, "");
    if (/["'][^"'\n]+\.css["']/.test(without)) throw new Error(`${path.relative(packages, file)} still refers to a .css file. Update step 5a in build.mjs.`);
    if (without !== code) fs.writeFileSync(file, without);
  }
}

// 6. Angular's compiled templates escape `&` and `>` (as `&amp;` and `&gt;` in static attributes,
// `\u0026` and `\u003e` in bound expressions), so Tailwind, which scans dist/ through styles.css, can't read classes such as
// `[&_svg]:size-4` there. A copy of the build with them unescaped, beside it, lets it find them.
const angularDist = path.join(packages, "angular", "dist");
if (fs.existsSync(angularDist)) {
  const bundles = fs.readdirSync(path.join(angularDist, "fesm2022")).filter((name) => name.endsWith(".mjs"));
  const text = bundles
    .map((name) => fs.readFileSync(path.join(angularDist, "fesm2022", name), "utf8"))
    .join("\n")
    .replaceAll("&amp;", "&")
    .replaceAll("&gt;", ">")
    .replace(/\\+u0026/g, "&")
    .replace(/\\+u003e/g, ">");
  fs.writeFileSync(path.join(angularDist, "tailwind-classes.txt"), text);
}
// 6a. Svelte's and Astro's sources write a static `class` as HTML, with `&` as `&amp;`, which hides
// its `[&_svg]:size-4` from Tailwind in the same way. Those attributes, unescaped, go in a file too.
for (const framework of ["svelte", "astro"]) {
  const target = path.join(packages, framework, "dist");
  if (!fs.existsSync(target)) continue;
  const classes = fs
    .readdirSync(target, { recursive: true })
    .filter((file) => file.endsWith(`.${framework}`))
    .sort()
    .flatMap((file) => fs.readFileSync(path.join(target, file), "utf8").match(/class="[^"]*&amp;[^"]*"/g) ?? [])
    .map((attribute) => attribute.replaceAll("&amp;", "&").replaceAll("&gt;", ">"));
  fs.writeFileSync(path.join(target, "tailwind-classes.txt"), `${[...new Set(classes)].join("\n")}\n`);
}
console.log(`Wrote ${[...trees.keys()].join(", ")} to packages/*/dist`);

/** Writes one compiled file, with its source map beside it, as `unframework build` does. */
function writeOutput(directory, file, srcDir, helper) {
  const target = path.join(directory, file.path);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  if (!file.map || !/\.[cm]?[jt]sx?$/.test(file.path)) {
    fs.writeFileSync(target, file.contents);
    return;
  }
  const end = file.contents.endsWith("\n") ? "" : "\n";
  fs.writeFileSync(target, `${file.contents}${end}//# sourceMappingURL=${path.basename(target)}.map\n`);
  const mapSources = helper
    ? file.map.sources
    : file.map.sources.map((source) =>
        path.relative(path.dirname(target), path.join(srcDir, path.dirname(file.path), source)).split(path.sep).join("/"),
      );
  fs.writeFileSync(`${target}.map`, JSON.stringify({ ...file.map, sources: mapSources }));
}
