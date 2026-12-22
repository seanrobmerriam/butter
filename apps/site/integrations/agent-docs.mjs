// Writes the site's files for coding agents, after the build:
//
//   /llms.txt                      what Butter UI is, and links to everything below
//   /docs/<page>.md                each docs page as plain Markdown, with every framework's code
//   /<framework>/llms.txt          the same index for one framework
//   /<framework>/<page>.md         each docs page with only that framework's code
//
// Lotus already writes /llms.txt and /docs/<page>.md, but from the generated MDX, with its import
// lines and preview tags, so this replaces them. `astro dev` still serves Lotus's versions.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FRAMEWORKS, componentGroups, componentList, readDocs, toAgentMarkdown } from "../../../tools/component-docs/agent-docs.mjs";

const REPO = "https://github.com/seanrobmerriam/butter";
const skillsDir = fileURLToPath(new URL("../../../skills", import.meta.url));
const GUIDES = ["installation", "framework-conventions", "styling", "customization", "agent-skills", "mcp-server"];

const link = (title, href, text) => `- [${title}](${href})${text ? `: ${text}` : ""}`;

function skills() {
  return fs.readdirSync(skillsDir).sort().map((name) => {
    const description = fs.readFileSync(path.join(skillsDir, name, "SKILL.md"), "utf8").match(/^description: (.+)$/m)[1];
    return link(name, `${REPO}/blob/main/skills/${name}/SKILL.md`, description);
  });
}

function rootIndex({ docs, groups, origin, url }) {
  const guides = GUIDES.map((slug) => docs.find((doc) => doc.slug === slug)).filter(Boolean);
  return `# Butter UI

> Tailwind CSS 4 components for React, Vue, Svelte, Solid, Qwik, Angular and Astro. Each framework has its own npm package, \`@butterui/<framework>\`, with the same component names and props.

If you know the project's framework, read its index instead of this one: its pages show only that framework's code. Otherwise the pages below show all seven.

Install the package (\`npm install @butterui/react\`), then import \`@butterui/react/styles.css\` and, for the default colors, \`@butterui/react/theme.css\` after \`tailwindcss\` in the app's stylesheet. Every component is a named export: \`import { Button } from "@butterui/react"\`.

## Frameworks

${FRAMEWORKS.map((fw) => link(fw.label, `${origin}/${fw.id}/llms.txt`, `Guides and components for \`@butterui/${fw.id}\`.`)).join("\n")}

## Guides

${guides.map((doc) => link(doc.title, url(doc.slug), doc.description)).join("\n")}

## Agent skills

Install with \`npx skills add seanrobmerriam/butter\`.

${skills().join("\n")}

${componentList(groups, (c) => `[${c.title}](${url(c.slug)})`, "## Components:")}
`;
}

function frameworkIndex({ docs, groups, framework, url }) {
  const guides = ["installation", "framework-conventions", "styling", "customization"].map((slug) => docs.find((doc) => doc.slug === slug));
  return `# Butter UI for ${framework.label}

> Tailwind CSS 4 components for ${framework.label}, in the npm package \`@butterui/${framework.id}\`.

Every component is a named export of \`@butterui/${framework.id}\`. Read a component's page before using it: it has examples and the full list of props, models, events and slots. The pages describe the latest source, so if one disagrees with the types of the installed version, trust the types.

## Guides

${guides.map((doc) => link(doc.title, url(doc.slug), doc.description)).join("\n")}

${componentList(groups, (c) => `[${c.title}](${url(c.slug)})`, "## Components:")}
`;
}

export default function agentDocs() {
  let origin;
  return {
    name: "butterui:agent-docs",
    hooks: {
      "astro:config:done": ({ config }) => {
        // GitHub Pages reports a custom domain as http:// unless it enforces HTTPS.
        const site = (config.site ?? "http://localhost:4321").replace(/^http:\/\/(?!localhost)/, "https://");
        origin = site.replace(/\/+$/, "") + config.base.replace(/\/+$/, "");
      },
      "astro:build:done": ({ dir, logger }) => {
        const docs = readDocs();
        const groups = componentGroups(docs);
        const files = new Map(); // path under the site root → text
        const docsUrl = (slug) => `${origin}/docs/${slug}.md`;
        files.set("llms.txt", rootIndex({ docs, groups, origin, url: docsUrl }));
        for (const doc of docs) files.set(`docs/${doc.slug}.md`, toAgentMarkdown(doc, { url: docsUrl, origin }));
        for (const framework of FRAMEWORKS) {
          const url = (slug) => `${origin}/${framework.id}/${slug}.md`;
          files.set(`${framework.id}/llms.txt`, frameworkIndex({ docs, groups, framework, url }));
          for (const doc of docs) files.set(`${framework.id}/${doc.slug}.md`, toAgentMarkdown(doc, { framework, url, origin }));
        }
        // An agent can't recover from a dead link, so fail the build on one.
        for (const [file, text] of files) {
          for (const [, href] of text.matchAll(/\]\(([^)#?\s]+\.(?:md|txt))(?:[#?][^)]*)?\)/g)) {
            if (!href.startsWith(`${origin}/`)) continue;
            const target = href.slice(origin.length + 1);
            if (!files.has(target) && !fs.existsSync(new URL(target, dir))) throw new Error(`${file} links to ${href}, which doesn't exist`);
          }
        }
        for (const [file, text] of files) {
          const out = fileURLToPath(new URL(file, dir));
          fs.mkdirSync(path.dirname(out), { recursive: true });
          fs.writeFileSync(out, text);
        }
        logger.info(`Wrote ${files.size} files for agents`);
      },
    },
  };
}
