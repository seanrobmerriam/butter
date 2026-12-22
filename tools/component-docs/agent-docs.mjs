// Turns the pages in docs/ into Markdown for coding agents, and indexes the components.
//
// Two things use it: the site (apps/site/integrations/agent-docs.mjs), for llms.txt and the .md
// pages, and generate.mjs, for the references in skills/butterui/.
//
// Everything is read from the committed docs, so it needs no package build.
import fs from "node:fs";
import path from "node:path";
import { FRAMEWORKS } from "./render.mjs";

const repo = path.resolve(import.meta.dirname, "../..");
export const docsDir = path.join(repo, "docs");
export { FRAMEWORKS };

/** Calls `fn(line, inFence)` for each line and keeps what it returns; `null` drops the line. */
function mapLines(text, fn) {
  let fence = null;
  const out = [];
  for (const line of text.split("\n")) {
    const mark = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
    const inFence = Boolean(fence || mark);
    if (mark && !fence) fence = mark;
    else if (mark && line.trim() === fence) fence = null;
    const result = fn(line, inFence);
    if (result !== null) out.push(result);
  }
  return out.join("\n");
}

/** Every page in docs/ outside `internal` folders, as `{ slug, title, description, body }`. */
export function readDocs() {
  return fs
    .readdirSync(docsDir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => path.relative(docsDir, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"))
    .filter((file) => !file.split("/").includes("internal"))
    .sort()
    .map((file) => {
      const source = fs.readFileSync(path.join(docsDir, file), "utf8");
      const [, front, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
      if (!front) throw new Error(`docs/${file}: no front matter`);
      const field = (name) => {
        const value = front.match(new RegExp(`^${name}: (.*)$`, "m"))?.[1] ?? "";
        return value.startsWith('"') ? JSON.parse(value) : value;
      };
      return { slug: file.replace(/\.md$/, ""), title: field("title"), description: field("description"), body: body.trim() };
    });
}

/**
 * The components by category, in the site's sidebar order:
 * `[{ label, components: [{ slug, title, description, exports }] }]`.
 */
export function componentGroups(docs = readDocs()) {
  const pages = new Map(docs.filter((doc) => doc.slug.startsWith("components/")).map((doc) => [doc.slug, doc]));
  const theme = JSON.parse(fs.readFileSync(path.join(repo, "apps/site/theme.config.json"), "utf8"));
  const nav = theme.docsNav.find((section) => section.label === "Components").items.filter((item) => item.items);
  const take = (slug) => {
    const doc = pages.get(slug);
    if (!doc) throw new Error(`theme.config.json lists ${slug}, which has no page in docs/`);
    pages.delete(slug);
    const names = doc.body.match(/^import \{ ([^}]+) \} from "@butterui\/react";$/m)?.[1];
    if (!names) throw new Error(`docs/${slug}.md: no import line for @butterui/react`);
    return { slug, title: doc.title, description: doc.description, exports: names.split(", ") };
  };
  const groups = nav.map((group) => ({ label: group.label, components: group.items.map(take) }));
  if (pages.size) groups.push({ label: "Other", components: [...pages.keys()].map(take) });
  return groups.filter((group) => group.components.length);
}

/** Keeps one framework's tab of each `:::frameworks` block, or all of them, with the markers removed. */
function chooseFramework(body, framework) {
  let block = null; // the directive we're in: "frameworks" or "note"
  let tab = null;
  return mapLines(body, (line, inFence) => {
    if (!inFence) {
      const open = line.match(/^:::(\w+)\s*$/)?.[1];
      if (open) {
        if (block || !["frameworks", "note"].includes(open)) throw new Error(`Unexpected :::${open}`);
        block = open;
        tab = null;
        return null;
      }
      if (/^:::\s*$/.test(line)) {
        block = null;
        return null;
      }
      const label = block === "frameworks" && line.match(/^\*\*(\w+)\*\*$/)?.[1];
      if (label && FRAMEWORKS.some((fw) => fw.label === label)) {
        tab = label;
        return framework ? null : line;
      }
    }
    if (block === "note") return line ? `> ${line}` : ">";
    if (block === "frameworks" && framework && tab !== framework.label) return null;
    return line;
  });
}

/**
 * The pages show live previews first and list each one's code further down, as "Sizes" and
 * "Sizes code". Without previews, puts the code where its preview was.
 */
function inlineExamples(body) {
  const sections = [{ title: "", lines: [] }];
  mapLines(body, (line, inFence) => {
    const title = !inFence && line.match(/^## (.+)$/)?.[1];
    if (title) sections.push({ title, lines: [] });
    else sections.at(-1).lines.push(line);
    return line;
  });
  const isPreview = (line) => line.startsWith("::example{");
  const out = [];
  const used = new Set();
  for (const section of sections) {
    if (used.has(section)) continue;
    const code = sections.find((s) => s.title === (section.title ? `${section.title} code` : "Code"));
    const at = section.lines.findIndex(isPreview);
    if (code && at >= 0) {
      used.add(code);
      section.lines.splice(at, 1, code.lines.join("\n").trim());
    }
    if (section.title) out.push(`## ${section.title}`);
    out.push(section.lines.filter((line) => !isPreview(line)).join("\n").trim());
  }
  return out.filter(Boolean).join("\n\n");
}

/** Markdown lists of the components, one per category, under headings of the given level. */
export function componentList(groups, link, level = "##") {
  return groups
    .map(({ label, components }) => {
      const items = components.map((c) => `- ${link(c)}: ${c.description} Exports: ${c.exports.map((name) => `\`${name}\``).join(", ")}.`);
      return `${level} ${label}\n\n${items.join("\n")}`;
    })
    .join("\n\n");
}

/**
 * One docs page as plain Markdown. With `framework` (an entry of FRAMEWORKS), only that
 * framework's code is kept. `url(slug)` gives the address of another page's Markdown, and
 * `origin` replaces the leading `/` of other root links.
 */
export function toAgentMarkdown(doc, { framework, url, origin }) {
  let body = inlineExamples(chooseFramework(doc.body, framework));
  body = mapLines(body, (line, inFence) => {
    if (!inFence && line === '::component{name="Gallery"}') {
      return componentList(componentGroups(), (c) => `[${c.title}](${url(c.slug)})`);
    }
    if (!inFence && /^:::?\w/.test(line)) throw new Error(`docs/${doc.slug}.md: unhandled directive ${line}`);
    if (framework) {
      if (framework.id !== "angular" && line.startsWith("Angular selector:")) return null;
      if (framework.id !== "astro" && line.startsWith("> The Astro version ")) return null;
      line = line.replaceAll("@butterui/<framework>", `@butterui/${framework.id}`);
      // Code that's the same in every framework is written once, with React's package name.
      line = line.replace(/^((?:@import|import \{ toast \} from) "@butterui\/)react\//, `$1${framework.id}/`);
    }
    if (inFence) return line;
    return line
      .replace(/\]\(\/docs\/([\w/-]+?)\/?(\.md)?(#[\w-]+)?\)/g, (_, slug, __, hash = "") => `](${url(slug)}${hash})`)
      .replace(/\]\(\//g, `](${origin}/`);
  });
  const title = framework ? `${doc.title} (${framework.label})` : doc.title;
  return `# ${title}\n\n${doc.description}\n\n${body.replace(/\n{3,}/g, "\n\n").trim()}\n`;
}
