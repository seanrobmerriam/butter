// Writes dist/docs.json: the component index, and every page the server can return, as Markdown
// for each framework. The docs come from docs/ through tools/component-docs/agent-docs.mjs, which
// also makes the site's llms.txt and .md pages, so agents read the same text everywhere.
import fs from "node:fs";
import path from "node:path";
import { FRAMEWORKS, componentGroups, readDocs, toAgentMarkdown } from "../../tools/component-docs/agent-docs.mjs";

const ORIGIN = "https://butterui.cc";
const GUIDES = ["installation", "framework-conventions", "styling", "customization"];

const docs = readDocs();
const components = componentGroups(docs).flatMap(({ label, components }) =>
  components.map(({ slug, title, description, exports }) => ({
    slug: slug.replace("components/", ""),
    title,
    category: label,
    description,
    exports,
  })),
);
const guides = GUIDES.map((slug) => {
  const { title, description } = docs.find((doc) => doc.slug === slug);
  return { slug, title, description };
});

const pages = {};
for (const framework of FRAMEWORKS) {
  const url = (slug) => `${ORIGIN}/${framework.id}/${slug}.md`;
  const page = (slug) => toAgentMarkdown(docs.find((doc) => doc.slug === slug), { framework, url, origin: ORIGIN });
  pages[framework.id] = {
    components: Object.fromEntries(components.map(({ slug }) => [slug, page(`components/${slug}`)])),
    guides: Object.fromEntries(GUIDES.map((slug) => [slug, page(slug)])),
  };
}

const dist = path.join(import.meta.dirname, "dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);
const frameworks = FRAMEWORKS.map(({ id, label }) => ({ id, label }));
fs.writeFileSync(path.join(dist, "docs.json"), JSON.stringify({ frameworks, components, guides, pages }));
console.log(`Wrote ${components.length} components and ${guides.length} guides for ${frameworks.length} frameworks to packages/mcp/dist/docs.json`);
