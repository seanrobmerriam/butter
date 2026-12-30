// Generates docs/components/<component>.md for every component, and the references of the
// butterui agent skill (skills/butterui/references/).
// Run: node tools/component-docs/generate.mjs
//
// The pages are plain Markdown with a few directives that the site turns into live previews and
// framework tabs (see apps/site/integrations/markdown-docs.mjs).
//
// The API reference comes from the component sources (see extract.mjs); the summaries and
// examples come from content.mjs. Re-run after changing either.
//
// Each example is also written as an Astro file under apps/site/src/examples/<component>/ and rendered
// live on its page, above the per-framework code, with Astro components or hydrated Vue islands.
import fs from "node:fs";
import path from "node:path";
import { extract } from "./extract.mjs";
import { FRAMEWORKS, importBase, renderExample } from "./render.mjs";
import { CONTENT } from "./content.mjs";
import { describe } from "./descriptions.mjs";
import { componentGroups, componentList, readDocs, toAgentMarkdown } from "./agent-docs.mjs";
import { DATA_ATTRIBUTES } from "../../packages/source/data-attributes.mjs";

const outDir = path.resolve(import.meta.dirname, "../../docs/components");
const examplesDir = path.resolve(import.meta.dirname, "../../apps/site/src/examples");
const api = extract();

// ---------- text helpers ----------

/** Plain prose from the sources, written framework-neutrally. */
function prose(text) {
  const neutral = text
    .replace(/`v-model:(\w+)`/g, "the `$1` model")
    .replace(/emits `(\w+)`/g, "emits the `$1` event")
    .replace(/\s*\(from \.\/toast\)/, "");
  // Outside code spans, a tag name like <Tabs> is put in code so Markdown doesn't read it as HTML.
  return neutral
    .split(/(`[^`]*`)/)
    .map((piece, i) => (i % 2 ? piece : piece.replace(/<(\w+)>/g, "`<$1>`")))
    .join("");
}

const cell = (text) => text.replace(/\|/g, "\\|").replace(/\n/g, " ");
const code = (text) => (text ? `\`${cell(text)}\`` : "—");

function table(head, rows) {
  if (!rows.length) return "";
  return [`| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
}

/** The slot's name in Vue, Svelte, Qwik, Angular and Astro (React and Solid add `render`). */
const slotName = (name) => (name === "children" ? "default" : name.replace(/^render([A-Z])/, (_, c) => c.toLowerCase()));
/** The event's name without its React `on` prefix. */
const eventName = (name) => name.replace(/^on([A-Z])/, (_, c) => c.toLowerCase());

/** An event handler's argument type, e.g. `(sort: TableSort) => void` → `TableSort`. */
function payload(type) {
  const m = type.match(/^\(\w+\??: (.+)\) => void$/);
  return m ? m[1] : type.startsWith("() =>") ? "" : type;
}
/** A scoped slot's props, e.g. `(props: { column: TableColumn }) => ReactNode` → `{ column: TableColumn }`. */
function slotProps(type) {
  return type?.match(/^\(props: (\{.*\})\) =>/)?.[1] ?? "";
}

// ---------- data attributes ----------

/** The attribute's value as a selector: `[data-variant="outline"]`, or `[data-loading]` for a flag. */
function attrSelector(name, value) {
  return value === true ? `[${name}]` : `[${name}="${value}"]`;
}

/** The values an attribute takes: a mirrored prop's type, else the list's own description. */
function attrValues(part, attr) {
  if (attr.values) return attr.values;
  const member = [...part.props, ...part.models].find((m) => m.name === attr.prop);
  return member?.type ?? "";
}

function dataAttributes(part, spec, heading) {
  if (!spec) throw new Error(`${part.name} isn't in packages/source/data-attributes.mjs`);
  const rows = [
    [
      "`data-slot`",
      code(`"${spec.slot}"`),
      cell(spec.root === false ? `Names the part. ${spec.note ?? ""}`.trim() : "Names the part, on its root element."),
    ],
    ...(spec.attrs ?? []).map((attr) => {
      const values = attrValues(part, attr);
      return [`\`${attr.name}\``, values === "present or absent" ? "present or absent" : code(values), cell(prose(attr.description))];
    }),
  ];
  const sections = [`${heading} Data attributes\n\n${table(["Attribute", "Values", "Description"], rows)}`];
  const inner = (spec.inner ?? []).map((i) => `- \`[data-slot="${i.slot}"]\`: ${prose(i.description ?? "")}`);
  if (inner.length) sections.push(`Inside it:\n\n${inner.join("\n")}`);
  return sections.join("\n\n");
}

/** A selector for the page's styling example: the first part with an attribute that changes. */
function exampleSelector(dir, parts) {
  const specs = parts.map((p) => ({ part: p, spec: DATA_ATTRIBUTES[dir]?.[p.name] })).filter((p) => p.spec);
  for (const { spec } of specs) {
    for (const attr of spec.attrs ?? []) {
      const [, value] = attr.cases.find(([, expected, parent]) => expected !== null && !parent && expected !== attr.cases[0][1]) ?? [];
      if (value !== undefined) return `[data-slot="${spec.slot}"]${attrSelector(attr.name, value)}`;
    }
  }
  return `[data-slot="${specs[0].spec.slot}"]`;
}

/** `a`, `a and b`, `a, b and c`. */
function list(items) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

function stylingSection(dir, parts) {
  // Name only the attributes this component's parts really carry.
  const names = [...new Set(parts.flatMap((p) => DATA_ATTRIBUTES[dir]?.[p.name]?.attrs ?? []).map((a) => `\`${a.name}\``))];
  const has = names.length
    ? `Each part has a \`data-slot\`, and this component also sets ${list(names)}. The API reference below lists them part by part.`
    : "Each part has a `data-slot`, listed in the API reference below.";
  return [
    "## Styling",
    `${has} Select them in your stylesheet, or with Tailwind's \`data-*\` variants in \`class\`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).`,
    `\`\`\`css\n${exampleSelector(dir, parts)} {\n  /* your styles */\n}\n\`\`\``,
  ].join("\n\n");
}

// ---------- API reference ----------

function partReference(part, single, spec) {
  const sections = [];
  const heading = single ? "###" : "####";
  const props = table(
    ["Prop", "Type", "Default", "Description"],
    part.props.map((p) => [`\`${p.name}\`${p.optional ? "" : " *"}`, code(p.type), code(p.default), cell(prose(describe(part, "props", p)))]),
  );
  if (props) sections.push(`${heading} Props\n\n${props}${part.props.some((p) => !p.optional) ? "\n\n\\* Required." : ""}`);

  const values = part.models.filter((m) => !/^on[A-Z]/.test(m.name));
  const models = table(
    ["Model", "Type", "React / Solid callback", "Description"],
    values.map((m) => {
      const callback = part.models.find((c) => c.name === `on${m.name[0].toUpperCase()}${m.name.slice(1)}Change`);
      return [`\`${m.name}\``, code(m.type), code(callback?.name), cell(prose(describe(part, "models", m)))];
    }),
  );
  if (models) sections.push(`${heading} Models\n\nTwo-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).\n\n${models}`);

  const events = table(
    ["Event", "React / Solid prop", "Payload", "Description"],
    part.events.map((ev) => [`\`${eventName(ev.name)}\``, `\`${ev.name}\``, code(payload(ev.type)), cell(prose(describe(part, "events", ev)))]),
  );
  if (events) sections.push(`${heading} Events\n\n${events}`);
  for (const ev of part.events.filter((ev) => ev.angularName)) {
    sections.push(`In Angular, \`${eventName(ev.name)}\` is named \`${ev.angularName}\`, so it doesn't clash with the native event: \`(${ev.angularName})="…"\`.`);
  }

  const named = part.slots.filter((s) => s.name !== "children");
  const scoped = part.slots.some((s) => slotProps(s.type));
  const slots = table(
    ["Slot", "React / Solid prop", ...(scoped ? ["Slot props"] : []), "Description"],
    part.slots.map((s) => [
      `\`${slotName(s.name)}\``,
      `\`${s.name}\``,
      ...(scoped ? [code(slotProps(s.type))] : []),
      cell(prose(s.name === "children" ? s.doc || "The component's content." : describe(part, "slots", s))),
    ]),
  );
  if (slots && named.length) sections.push(`${heading} Slots\n\n${slots}`);
  else if (!part.slots.length) sections.push(`${single ? "" : ""}Takes no children.`);

  sections.push(dataAttributes(part, spec, heading));

  if (part.selector) sections.push(`Angular selector: \`<${part.selector}>\``);
  return sections.join("\n\n");
}

// ---------- page ----------

function importTabs(component) {
  const names = component.parts.map((p) => p.name).join(", ");
  const items = FRAMEWORKS.map(({ id, label, lang }) => {
    const ext = lang === "tsx" || lang === "ts" ? "ts" : "ts";
    return `**${label}**\n\n\`\`\`${ext}\nimport { ${names} } from "${importBase(id)}";\n\`\`\``;
  });
  return `:::frameworks\n\n${items.join("\n\n")}\n\n:::`;
}

function exampleTabs(example, apiLookup) {
  const items = FRAMEWORKS.map(({ id, label, lang }) => {
    const snippet = renderExample(id, example, apiLookup);
    return `**${label}**\n\n\`\`\`${lang}\n${snippet}\n\`\`\``;
  });
  return `:::frameworks\n\n${items.join("\n\n")}\n\n:::`;
}

/** The live examples' Astro file names for one component, e.g. `Usage`, `Variants`. */
function exampleNames(content) {
  const used = new Set();
  return (content.examples ?? []).map((example, i) => {
    const title = example.title ?? (i === 0 ? "Usage" : `Example ${i + 1}`);
    let name = title.replace(/[^A-Za-z0-9]+(.)?/g, (_, c) => (c ? c.toUpperCase() : "")).replace(/^./, (c) => c.toUpperCase());
    if (/^\d/.test(name)) name = `Example${name}`;
    while (used.has(name)) name += "2";
    used.add(name);
    return name;
  });
}

function writeExamples(dir, content, lookup, framework) {
  const target = path.join(examplesDir, dir);
  fs.rmSync(target, { recursive: true, force: true });
  if ((content.examples ?? []).every((example) => example.preview === false)) return [];
  fs.mkdirSync(target, { recursive: true });
  const names = exampleNames(content);
  // An example with `preview: false` (one with nothing to see without client script) gets no live preview.
  return (content.examples ?? []).map((example, i) => {
    if (example.previewComponent) return example.previewComponent;
    if (example.preview === false) return null;
    fs.writeFileSync(path.join(target, `${names[i]}.${framework}`), `${renderExample(framework, example, lookup)}\n`);
    return names[i];
  });
}

/**
 * Whether an Astro component gets its browser behaviour from another one it renders, as Reasoning
 * does from Collapsible: that one's inline script comes along with it.
 */
function rendersScriptedPart(dir) {
  const compiled = path.join(import.meta.dirname, "../../packages/source/dist/astro", dir);
  return fs
    .readdirSync(compiled)
    .filter((f) => f.endsWith(".astro"))
    .flatMap((f) => [...fs.readFileSync(path.join(compiled, f), "utf8").matchAll(/from "\.\.\/([\w-]+)\/\w+\.astro"/g)].map((m) => m[1]))
    .some((other) => fs.existsSync(path.join(import.meta.dirname, "../../packages/source/astro-scripts", other)));
}

function page(dir, component, content) {
  const parts = component.parts;
  const lookup = {
    part: (name) => {
      const part = Object.values(api).flatMap((c) => c.parts).find((p) => p.name === name);
      if (!part) throw new Error(`${dir}: unknown component ${name}`);
      return part;
    },
    isInput: (part, key) =>
      ["class", "style"].includes(key) || [...part.props, ...part.models, ...part.events].some((m) => m.name === key),
  };
  const interactive = parts.some((p) => p.models.length || p.events.length);
  // Some components rely on mounted DOM behavior without exposing a model or event.
  const internalInteraction = ["avatar", "field", "hover-card", "image-compare", "navigation-menu", "tooltip", "toast", "chat", "context", "copy-button", "inline-citation", "terminal", "test-results"];
  const framework = interactive || internalInteraction.includes(dir) ? "vue" : "astro";
  const previews = writeExamples(dir, content, lookup, framework);
  const rootDoc = parts.map((p) => p.doc).filter(Boolean);

  const out = [];
  out.push(`---\ntitle: ${content.title}\ndescription: ${JSON.stringify(content.summary)}\n---`);
  /** The directive for a live preview: `button/variants-and-sizes` for examples/button/VariantsAndSizes.vue. */
  const preview = (name, i) =>
    content.examples[i].previewComponent
      ? `::example{component="${name}"}`
      : `::example{name="${dir}/${name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}"}`;
  const examples = content.examples ?? [];
  const title = (example, i) => example.title ?? (i === 0 ? "Usage" : "Example");
  for (const [i, example] of examples.entries()) {
    if (!previews[i]) continue;
    if (examples.length > 1) out.push(`## ${title(example, i)}`);
    if (example.description) out.push(example.description);
    out.push(preview(previews[i], i));
  }

  if (content.intro) out.push(content.intro);
  for (const doc of rootDoc) out.push(prose(doc));

  out.push(`## Import`);
  out.push(importTabs(component));

  for (const [i, example] of examples.entries()) {
    const label = title(example, i);
    out.push(`## ${previews[i] ? (examples.length > 1 ? label + " code" : "Code") : label}`);
    if (!previews[i] && example.description) out.push(example.description);
    out.push(exampleTabs(example, lookup));
  }
  if (content.extra) out.push(content.extra);

  // A component with a script in packages/source/astro-scripts/ works in the browser in Astro too.
  const scriptDir = path.join(import.meta.dirname, "../../packages/source/astro-scripts", dir);
  const ownScript = fs.existsSync(scriptDir);
  const astroScript = ownScript || rendersScriptedPart(dir);
  if ((interactive || internalInteraction.includes(dir)) && astroScript) {
    // Name an event the script really dispatches: it can differ from the prop (Command's `select`
    // clashes with the native event, so the script sends `itemselect`).
    const dispatched = (ownScript ? fs.readdirSync(scriptDir) : [])
      .filter((f) => f.endsWith(".client.ts"))
      .sort()
      .flatMap((f) => [...fs.readFileSync(path.join(scriptDir, f), "utf8").matchAll(/new CustomEvent\("([a-z]+)"/g)].map((m) => m[1]));
    const propEvents = parts.flatMap((p) => p.events).map((ev) => eventName(ev.name));
    const example = propEvents.find((name) => dispatched.includes(name)) ?? dispatched[0];
    out.push(
      `:::note\nThe Astro version adds a small inline script after itself, so it works in the browser with no framework island.${
        parts.some((p) => p.events.length) && example
          ? ` Its events are DOM events on the component's root element, such as \`addEventListener("${example}", …)\`.`
          : ""
      }\n:::`,
    );
  } else if (interactive) {
    out.push(
      `:::note\nThe Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).\n:::`,
    );
  }

  out.push(stylingSection(dir, parts));

  out.push(`## API reference`);
  const single = parts.length === 1;
  for (const part of parts) {
    if (!single) out.push(`### ${part.name}`);
    out.push(partReference(part, single, DATA_ATTRIBUTES[dir]?.[part.name]));
  }
  if (component.types.length) {
    out.push(`### Types`);
    out.push(`\`\`\`ts\n${component.types.map((t) => t.text.replace(/\t/g, "  ")).join("\n\n")}\n\`\`\``);
  }
  return `${out.join("\n\n")}\n`;
}

fs.mkdirSync(outDir, { recursive: true });
const missing = Object.keys(api).filter((dir) => !CONTENT[dir]);
if (missing.length) throw new Error(`No content for: ${missing.join(", ")}`);
for (const [dir, component] of Object.entries(api)) {
  fs.writeFileSync(path.join(outDir, `${dir}.md`), page(dir, component, CONTENT[dir]));
}
console.log(`Wrote ${Object.keys(api).length} pages to ${path.relative(process.cwd(), outDir)}`);

// ---------- agent skill ----------

const SITE = "https://butterui.cc";
const referencesDir = path.resolve(import.meta.dirname, "../../skills/butterui/references");
const generated = "<!-- Generated by tools/component-docs/generate.mjs. Don't edit. -->";
fs.mkdirSync(referencesDir, { recursive: true });
const docs = readDocs();
fs.writeFileSync(
  path.join(referencesDir, "components.md"),
  `${generated}\n\n# Components\n\nEvery component by purpose, with everything it exports. The page for one is \`${SITE}/<framework>/components/<name>.md\`, where \`<name>\` is the name in code before the colon.\n\n${componentList(componentGroups(docs), (c) => `${c.title} (\`${c.slug.replace("components/", "")}\`)`)}\n`,
);
const conventions = docs.find((doc) => doc.slug === "framework-conventions");
for (const framework of FRAMEWORKS) {
  const url = (slug) => `${SITE}/${framework.id}/${slug}.md`;
  fs.writeFileSync(path.join(referencesDir, `${framework.id}.md`), `${generated}\n\n${toAgentMarkdown(conventions, { framework, url, origin: SITE })}`);
}
console.log(`Wrote ${FRAMEWORKS.length + 1} skill references`);
