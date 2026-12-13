// Renders the repository's top-level docs/ folder on the site.
//
// The docs are plain Markdown so they read well on GitHub. A few remark directives stand in for
// the site's live parts:
//
//   ::example{name="button/usage"}       live preview from src/examples/button/Usage.(astro|vue)
//   ::example{component="ToastPreview"}  live preview from src/docs/ToastPreview.(astro|vue)
//   ::component{name="Gallery"}          src/docs/Gallery.(astro|vue), rendered as is
//   :::frameworks                        synced framework tabs; each tab starts at a paragraph
//     **React**                          that is only a framework's name in bold
//     ```tsx …```
//   :::
//   :::note … :::                        a note callout
//
// Before Astro reads its content collection, every docs/**/*.md (except docs/internal/) is
// converted to MDX in src/content/docs/, which is generated and gitignored. In dev, edits to
// docs/ are converted again as they happen.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkDirective from "remark-directive";
import remarkMdx from "remark-mdx";
import remarkStringify from "remark-stringify";

const site = fileURLToPath(new URL("../", import.meta.url));
const docsDir = path.resolve(site, "../../docs");
const outDir = path.join(site, "src/content/docs");
const FRAMEWORKS = ["React", "Vue", "Svelte", "Solid", "Qwik", "Angular", "Astro"];

const pascal = (slug) => slug.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());

/** Finds `<dir>/<name>.astro` or `.vue` under src/, returning its import path and kind. */
function resolveComponent(dir, name, file) {
  for (const ext of ["astro", "vue"]) {
    if (fs.existsSync(path.join(site, "src", dir, `${name}.${ext}`))) return { spec: `@/${dir}/${name}.${ext}`, vue: ext === "vue" };
  }
  throw new Error(`${file}: no src/${dir}/${name}.astro or .vue`);
}

const jsx = (name, attributes = {}, children = []) => ({
  type: "mdxJsxFlowElement",
  name,
  attributes: Object.entries(attributes).map(([key, value]) => ({ type: "mdxJsxAttribute", name: key, value })),
  children,
});

/** Text of a directive the site doesn't handle, taken back from the source. */
function original(node, source) {
  return { type: "text", value: source.slice(node.position.start.offset, node.position.end.offset) };
}

function transform(tree, source, file) {
  const imports = new Map(); // local name → import specifier
  const use = (local, spec) => {
    if (imports.has(local) && imports.get(local) !== spec) throw new Error(`${file}: ${local} imported twice`);
    imports.set(local, spec);
    return local;
  };

  function framework(node) {
    if (node.type !== "paragraph" || node.children.length !== 1) return null;
    const [strong] = node.children;
    if (strong.type !== "strong" || strong.children.length !== 1 || strong.children[0].type !== "text") return null;
    return FRAMEWORKS.includes(strong.children[0].value) ? strong.children[0].value : null;
  }

  function convert(node) {
    if (node.type === "leafDirective" && node.name === "example") {
      const { name, component } = node.attributes ?? {};
      let target;
      if (component) target = { ...resolveComponent("docs", component, file), local: `${component}Example` };
      else if (name?.includes("/")) {
        const [dir, slug] = name.split("/");
        const base = pascal(slug);
        target = { ...resolveComponent(`examples/${dir}`, base, file), local: `${pascal(dir)}${base}Example` };
      } else throw new Error(`${file}: ::example needs name="component/example" or component="Name"`);
      const element = jsx(use(target.local, target.spec), target.vue ? { "client:load": null } : {});
      return jsx(use("ComponentPreview", "@/docs/ComponentPreview.astro"), {}, [element]);
    }
    if (node.type === "leafDirective" && node.name === "component") {
      const name = node.attributes?.name;
      if (!name) throw new Error(`${file}: ::component needs name="Name"`);
      const target = resolveComponent("docs", name, file);
      return jsx(use(name, target.spec), target.vue ? { "client:load": null } : {});
    }
    if (node.type === "containerDirective" && node.name === "note") {
      use("Callout", "@prosefly/astro-components");
      return jsx("Callout", { type: "note" }, node.children.flatMap(convert));
    }
    if (node.type === "containerDirective" && node.name === "frameworks") {
      use("Tabs", "@prosefly/astro-components");
      use("TabItem", "@prosefly/astro-components");
      const tabs = [];
      for (const child of node.children) {
        const label = framework(child);
        if (label) tabs.push(jsx("TabItem", { label }, []));
        else if (!tabs.length) throw new Error(`${file}: :::frameworks must start with a **Framework** paragraph`);
        else tabs.at(-1).children.push(...[convert(child)].flat());
      }
      return jsx("Tabs", { syncKey: "framework" }, tabs);
    }
    // Anything else that parsed as a directive (such as `:checked` in prose) was plain text.
    if (node.type === "textDirective" || node.type === "leafDirective" || node.type === "containerDirective") {
      return node.type === "textDirective" ? original(node, source) : { type: "paragraph", children: [original(node, source)] };
    }
    // MDX reads `{` and `<` in text as code. remark-stringify doesn't escape them everywhere (table
    // cells), so they're written as expressions instead: `{"{"}`.
    if (node.type === "text" && /[{}<]/.test(node.value)) {
      return node.value
        .split(/([{}<])/)
        .filter(Boolean)
        .map((value) => (/^[{}<]$/.test(value) ? { type: "mdxTextExpression", value: JSON.stringify(value) } : { type: "text", value }));
    }
    if (node.children) node.children = node.children.flatMap(convert);
    return node;
  }

  tree.children = tree.children.flatMap(convert);
  if (!imports.size) return;
  const bySpec = new Map();
  for (const [local, spec] of imports) bySpec.set(spec, [...(bySpec.get(spec) ?? []), local]);
  const lines = [...bySpec].map(([spec, locals]) =>
    spec.startsWith("@/") ? `import ${locals[0]} from "${spec}";` : `import { ${locals.sort().join(", ")} } from "${spec}";`,
  );
  const at = tree.children[0]?.type === "yaml" ? 1 : 0;
  tree.children.splice(at, 0, { type: "mdxjsEsm", value: lines.join("\n") });
}

// Parsing and writing are separate processors: with remark-mdx loaded, the parser would read the
// Markdown as MDX (`{x}` as code), so only the writer knows MDX.
const parser = unified().use(remarkParse).use(remarkFrontmatter).use(remarkGfm).use(remarkDirective).freeze();
const writer = unified()
  .use(remarkFrontmatter)
  .use(remarkGfm)
  .use(remarkMdx)
  .use(remarkStringify, { bullet: "-", emphasis: "_", fences: true, rule: "-" })
  .freeze();

function toMdx(source, file) {
  const tree = parser.parse(source);
  transform(tree, source, file);
  return writer.stringify(tree);
}

function listMarkdown(dir) {
  return fs.readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => path.relative(docsDir, path.join(entry.parentPath, entry.name)))
    .filter((file) => !file.split(path.sep).includes("internal"));
}

function convertFile(file) {
  const source = fs.readFileSync(path.join(docsDir, file), "utf8");
  const out = path.join(outDir, file.replace(/\.md$/, ".mdx"));
  const mdx = toMdx(source, `docs/${file}`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (!fs.existsSync(out) || fs.readFileSync(out, "utf8") !== mdx) fs.writeFileSync(out, mdx);
}

/** Converts every page and removes pages whose Markdown is gone. */
export function syncDocs() {
  const files = listMarkdown(docsDir);
  const wanted = new Set(files.map((file) => file.replace(/\.md$/, ".mdx")));
  if (fs.existsSync(outDir)) {
    for (const entry of fs.readdirSync(outDir, { withFileTypes: true, recursive: true })) {
      const rel = path.relative(outDir, path.join(entry.parentPath, entry.name));
      if (entry.isFile() && !wanted.has(rel)) fs.rmSync(path.join(outDir, rel));
    }
  }
  for (const file of files) convertFile(file);
  return files.length;
}

export default function markdownDocs() {
  return {
    name: "butterui:markdown-docs",
    hooks: {
      "astro:config:setup": ({ logger }) => {
        logger.info(`Converted ${syncDocs()} pages from docs/`);
      },
      "astro:server:setup": ({ server, logger }) => {
        server.watcher.add(docsDir);
        const update = (file) => {
          if (!file.startsWith(docsDir + path.sep) || !file.endsWith(".md")) return;
          try {
            syncDocs();
          } catch (error) {
            logger.error(error.message);
          }
        };
        server.watcher.on("add", update).on("change", update).on("unlink", update);
      },
    },
  };
}

// `node integrations/markdown-docs.mjs` converts once, without Astro.
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(`Converted ${syncDocs()} pages from docs/`);
