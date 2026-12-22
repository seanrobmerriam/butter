// The MCP server: three read-only tools over the docs that build.mjs saved. It has no transport,
// network or file access of its own, so the same server could also run behind HTTP.
import { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { closestTitles, findComponent, searchComponents } from "./find.js";

const text = (value) => ({ content: [{ type: "text", text: value }] });
const error = (value) => ({ ...text(value), isError: true });

/**
 * `docs` is the content of dist/docs.json and `version` the version it describes. `framework` is
 * the id to use when a call names none; without it, calls must name one.
 */
export function createServer({ docs, version, framework }) {
  const { frameworks, components, guides, pages } = docs;
  const categories = [...new Set(components.map((c) => c.category))];

  const server = new McpServer(
    { name: "butterui", title: "Butter UI", version, websiteUrl: "https://butterui.cc" },
    {
      instructions: `Docs for Butter UI, a Tailwind CSS 4 component library published as @butterui/<framework> for ${frameworks.map((f) => f.label).join(", ")}. Before writing a Butter UI component, call get_component for it: props differ from other libraries such as shadcn/ui. Take the framework from the project's @butterui/* dependency. These docs describe version ${version}; if the project has another version installed, the installed types are right where they disagree. If the project has no @butterui package yet, call get_guide with topic "installation".`,
    },
  );

  const frameworkInput = z.enum(frameworks.map((f) => f.id));
  const frameworkField = framework
    ? frameworkInput.default(framework).describe(`The project's framework. Defaults to ${framework}.`)
    : frameworkInput.describe("The project's framework: the end of its @butterui/<framework> dependency.");
  const annotations = { readOnlyHint: true, idempotentHint: true, openWorldHint: false };
  const note = (id) => `Docs for @butterui/${id} ${version}.\n\n`;

  server.registerTool(
    "list_components",
    {
      title: "List Butter UI components",
      description:
        "Lists Butter UI components with a summary and the parts each exports. Use it to find which component fits a need, or to see everything there is.",
      inputSchema: z.object({
        query: z.string().optional().describe('Words to look for in names and summaries, such as "date" or "menu". Leave out to list all.'),
        category: z.enum(categories).optional().describe("Only this category."),
      }),
      annotations,
    },
    async ({ query = "", category }) => {
      const pool = category ? components.filter((c) => c.category === category) : components;
      const found = searchComponents(pool, query);
      if (!found.length) {
        return text(`No component matches "${query}". The components are: ${pool.map((c) => c.title).join(", ")}.`);
      }
      return text(found.map((c) => `- **${c.title}** (${c.category}): ${c.description} Exports: ${c.exports.join(", ")}.`).join("\n"));
    },
  );

  server.registerTool(
    "get_component",
    {
      title: "Get a Butter UI component",
      description:
        "Returns one component's docs for one framework: import line, code examples, and every part's props, models, events and slots.",
      inputSchema: z.object({
        name: z.string().describe('The component or one of its parts, such as "Dialog", "dropdown-menu" or "CardHeader".'),
        framework: frameworkField,
      }),
      annotations,
    },
    async ({ name, framework: id }) => {
      const component = findComponent(components, name);
      if (component) return text(note(id) + pages[id].components[component.slug]);
      const close = closestTitles(components, name);
      // Another library's name for it, such as "Modal", may still be in a summary.
      if (!close.length) close.push(...searchComponents(components, name).slice(0, 3).map((c) => c.title));
      const hint = close.length ? `Did you mean ${close.join(", ")}?` : "Call list_components to see what there is.";
      return error(`Butter UI has no component named "${name}". ${hint}`);
    },
  );

  server.registerTool(
    "get_guide",
    {
      title: "Get a Butter UI guide",
      description: `Returns one guide for one framework. ${guides.map((g) => `${g.slug}: ${g.description}`).join(" ")}`,
      inputSchema: z.object({
        topic: z.enum(guides.map((g) => g.slug)).describe("The guide to read."),
        framework: frameworkField,
      }),
      annotations,
    },
    async ({ topic, framework: id }) => text(note(id) + pages[id].guides[topic]),
  );

  return server;
}
