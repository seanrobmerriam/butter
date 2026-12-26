// Renders one framework-neutral example tree as a complete snippet for each framework.
//
// A tree is built with:
//   h(tag, props, ...children)  an element; a PascalCase tag is a library component
//   slot(name, ...children)     content for a component's named slot
//   v(name)                     a reference to a value in the example's `data` or `icons`
//   e(code)                     an inline JS expression, e.g. e("[25, 75]")
// Strings are text. Number, boolean and v()/e() props are bound; string props are static.

export const h = (tag, props = {}, ...children) => ({ kind: "el", tag, props: props ?? {}, children: children.flat() });
export const slot = (name, ...children) => ({ kind: "slot", name, children: children.flat() });
export const v = (name) => ({ kind: "expr", code: name });
export const e = (code) => ({ kind: "expr", code });

export const FRAMEWORKS = [
  { id: "react", label: "React", lang: "tsx" },
  { id: "vue", label: "Vue", lang: "vue" },
  { id: "svelte", label: "Svelte", lang: "svelte" },
  { id: "solid", label: "Solid", lang: "tsx" },
  { id: "qwik", label: "Qwik", lang: "tsx" },
  { id: "angular", label: "Angular", lang: "ts" },
  { id: "astro", label: "Astro", lang: "astro" },
];

export const importBase = (fw) => `@butterui/${fw}`;

const isComponent = (tag) => /^[A-Z]/.test(tag);
const indent = (text, n) => text.split("\n").map((l) => (l ? " ".repeat(n) + l : l)).join("\n");
const isExpr = (val) => val && typeof val === "object" && val.kind === "expr";

function collectComponents(nodes, out = new Set()) {
  for (const node of nodes) {
    if (typeof node === "string") continue;
    if (node.kind === "el" && isComponent(node.tag)) out.add(node.tag);
    collectComponents(node.children, out);
  }
  return out;
}

function collectSlots(nodes, out = []) {
  for (const node of nodes) {
    if (typeof node === "string") continue;
    if (node.kind === "el") {
      for (const child of node.children) if (child.kind === "slot") out.push({ tag: node.tag, name: child.name });
    }
    collectSlots(node.children, out);
  }
  return out;
}

/** Splits an element's children into default content and named slots. */
function split(children) {
  return {
    content: children.filter((c) => typeof c === "string" || c.kind !== "slot"),
    slots: children.filter((c) => typeof c !== "string" && c.kind === "slot"),
  };
}

// ---------- JSX family (React, Solid, Qwik, Astro) ----------

function jsxAttr(fw, key, val) {
  if (fw === "react" && key === "class") key = "className";
  if (fw === "react" && key === "for") key = "htmlFor";
  if (val === true) return key;
  if (typeof val === "string") return `${key}=${JSON.stringify(val)}`;
  if (isExpr(val)) return `${key}={${val.code}}`;
  return `${key}={${JSON.stringify(val)}}`;
}

function jsxNode(fw, node) {
  if (typeof node === "string") return node;
  const { content, slots } = split(node.children);
  const attrs = Object.entries(node.props).map(([k, val]) => jsxAttr(fw, k, val));
  const inner = content.map((c) => jsxNode(fw, c));
  if (fw === "astro") {
    for (const s of slots) {
      const kids = s.children.map((c) => jsxNode(fw, c));
      inner.push(kids.length === 1 && typeof s.children[0] !== "string"
        ? kids[0].replace(/^<([\w.]+)/, `<$1 slot="${s.name}"`)
        : `<Fragment slot="${s.name}">${kids.join("")}</Fragment>`);
    }
  } else {
    for (const s of slots) {
      const kids = s.children.map((c) => jsxNode(fw, c));
      const body = kids.length === 1 ? kids[0] : `<>${kids.join("")}</>`;
      attrs.push(fw === "qwik" ? `${s.name}$={() => ${body}}` : `${s.name}={${body}}`);
    }
  }
  return element(node.tag, attrs, inner);
}

// ---------- Vue ----------

function vueNode(node) {
  if (typeof node === "string") return node;
  const { content, slots } = split(node.children);
  const attrs = Object.entries(node.props).map(([k, val]) => {
    if (val === true) return k;
    if (typeof val === "string") return `${k}=${JSON.stringify(val)}`;
    return `:${k}="${isExpr(val) ? val.code.replace(/"/g, "'") : JSON.stringify(val).replace(/"/g, "'")}"`;
  });
  const inner = content.map(vueNode);
  for (const s of slots) inner.push(block(`<template #${s.name}>`, s.children.map(vueNode), "</template>"));
  return element(node.tag, attrs, inner, isComponent(node.tag) || VOID.has(node.tag));
}

// ---------- Svelte ----------

function svelteNode(node) {
  if (typeof node === "string") return node;
  const { content, slots } = split(node.children);
  const attrs = Object.entries(node.props).map(([k, val]) => {
    if (val === true) return k;
    // Svelte reads braces in a quoted attribute as an expression, so bind such strings instead.
    if (typeof val === "string") return val.includes("{") ? `${k}={${JSON.stringify(val)}}` : `${k}=${JSON.stringify(val)}`;
    return `${k}={${isExpr(val) ? val.code : JSON.stringify(val)}}`;
  });
  const inner = content.map(svelteNode);
  for (const s of slots) inner.push(block(`{#snippet ${s.name}()}`, s.children.map(svelteNode), "{/snippet}"));
  return element(node.tag, attrs, inner, isComponent(node.tag) || VOID.has(node.tag));
}

// ---------- Angular ----------

function angularNode(node, api) {
  if (typeof node === "string") return node;
  const { content, slots } = split(node.children);
  const part = isComponent(node.tag) ? api.part(node.tag) : null;
  const tag = part ? part.selector : node.tag;
  const attrs = [];
  const passthrough = [];
  for (const [k, val] of Object.entries(node.props)) {
    const code = (isExpr(val) ? val.code : JSON.stringify(val)).replace(/"/g, "'");
    if (part && !api.isInput(part, k)) {
      // Attributes a component doesn't declare reach its element through `ufAttributes`.
      passthrough.push(`'${k}': ${typeof val === "string" ? `'${val}'` : code}`);
    } else if (typeof val === "string") {
      attrs.push(`${k}=${JSON.stringify(val)}`);
    } else {
      attrs.push(`[${k}]="${code}"`);
    }
  }
  if (passthrough.length) attrs.push(`[ufAttributes]="{ ${passthrough.join(", ")} }"`);
  let inner = content.map((c) => angularNode(c, api));
  const defaultDirective = part?.slotDirectives?.find((d) => /Default$/.test(d.attribute));
  if (defaultDirective && inner.length) inner = [block(`<ng-template ${defaultDirective.attribute}>`, inner, "</ng-template>")];
  for (const s of slots) {
    const directive = part?.slotDirectives?.find((d) => d.attribute.toLowerCase() === `${part.selector.replace(/^uf-/, "uf").replace(/-/g, "")}${s.name}`.toLowerCase());
    if (!directive) throw new Error(`No Angular slot directive for ${node.tag}.${s.name}`);
    inner.push(block(`<ng-template ${directive.attribute}>`, s.children.map((c) => angularNode(c, api)), "</ng-template>"));
  }
  return element(tag, attrs, inner, Boolean(part) || VOID.has(node.tag));
}

// ---------- shared markup layout ----------

const VOID = new Set(["img", "input", "br", "hr", "source", "col"]);

function element(tag, attrs, inner, selfClose = true) {
  if (!inner.length && !selfClose) inner = [];
  const open = attrs.length ? `<${tag} ${attrs.join(" ")}` : `<${tag}`;
  const openLine = open.length > 80 && attrs.length > 1 ? `<${tag}\n${attrs.map((a) => `  ${a}`).join("\n")}\n` : open;
  if (!inner.length && selfClose) return `${openLine}${openLine.endsWith("\n") ? "" : " "}/>`;
  if (!inner.length) return `${openLine}></${tag}>`;
  const close = `</${tag}>`;
  const single = inner.length === 1 && !inner[0].includes("\n");
  if (single && !openLine.includes("\n") && `${openLine}>${inner[0]}${close}`.length <= 90) return `${openLine}>${inner[0]}${close}`;
  return block(`${openLine}>`, inner, close);
}

function block(open, inner, close) {
  return `${open}\n${inner.map((i) => indent(i, 2)).join("\n")}\n${close}`;
}

// ---------- full snippets ----------

function dataLines(example, { keyword = "const", sep = ";" } = {}) {
  return Object.entries(example.data ?? {}).map(([name, code]) => `${keyword} ${name} = ${code}${sep}`);
}

function iconImport(fw, example, quoteSemi = ";") {
  const icons = example.icons ?? [];
  return icons.length ? [`import { ${icons.join(", ")} } from "@hugeicons/core-free-icons"${quoteSemi}`] : [];
}

export function renderExample(fw, example, api) {
  const roots = Array.isArray(example.tree) ? example.tree : [example.tree];
  const names = [...collectComponents(roots)].sort();
  const imports = [`import { ${names.join(", ")} } from "${importBase(fw)}";`, ...iconImport(fw, example)];
  const data = dataLines(example);
  const extra = example.extraImports?.[fw] ?? [];

  if (fw === "react" || fw === "solid" || fw === "qwik") {
    const body = roots.length === 1 ? jsxNode(fw, roots[0]) : block("<>", roots.map((r) => jsxNode(fw, r)), "</>");
    const head = [...(fw === "qwik" ? [`import { component$ } from "@qwik.dev/core";`] : []), ...extra, ...imports];
    const fn = fw === "qwik"
      ? `export const Example = component$(() => {\n  return (\n${indent(body, 4)}\n  );\n});`
      : `export function Example() {\n  return (\n${indent(body, 4)}\n  );\n}`;
    return [head.join("\n"), data.join("\n\n"), fn].filter(Boolean).join("\n\n");
  }
  if (fw === "astro") {
    const body = roots.map((r) => jsxNode(fw, r)).join("\n");
    return `---\n${[...extra, ...imports].join("\n")}${data.length ? `\n\n${data.join("\n\n")}` : ""}\n---\n\n${body}`;
  }
  if (fw === "vue") {
    const body = roots.map(vueNode).join("\n");
    const script = [...extra, ...imports, ...(data.length ? ["", ...data] : [])].join("\n");
    return `<script setup lang="ts">\n${script}\n</script>\n\n<template>\n${indent(body, 2)}\n</template>`;
  }
  if (fw === "svelte") {
    const body = roots.map(svelteNode).join("\n");
    const script = [...extra, ...imports, ...(data.length ? ["", ...data] : [])].join("\n");
    return `<script lang="ts">\n${indent(script, 2)}\n</script>\n\n${body}`;
  }
  if (fw === "angular") {
    const body = roots.map((r) => angularNode(r, api)).join("\n");
    const slotImports = new Map();
    for (const s of collectSlots(roots)) {
      const part = api.part(s.tag);
      const directive = part.slotDirectives.find((d) => d.attribute.toLowerCase().endsWith(s.name.toLowerCase()));
      if (!slotImports.has(part.angularFile)) slotImports.set(part.angularFile, new Set());
      slotImports.get(part.angularFile).add(directive.className);
    }
    for (const root of roots) {
      // A part whose default slot is a template (e.g. Marquee) needs that directive too.
      const walk = (n) => {
        if (typeof n === "string") return;
        if (n.kind === "el" && isComponent(n.tag)) {
          const part = api.part(n.tag);
          const d = part.slotDirectives?.find((x) => /Default$/.test(x.attribute));
          if (d) {
            if (!slotImports.has(part.angularFile)) slotImports.set(part.angularFile, new Set());
            slotImports.get(part.angularFile).add(d.className);
          }
        }
        n.children.forEach(walk);
      };
      walk(root);
    }
    const directiveNames = [...slotImports.values()].flatMap((s) => [...s]);
    // The package's entry exports the slot directives beside the components.
    const head = [
      `import { Component } from "@angular/core";`,
      ...extra,
      `import { ${[...names, ...directiveNames].sort().join(", ")} } from "${importBase("angular")}";`,
      ...iconImport(fw, example),
    ];
    const fields = [
      ...(example.icons ?? []).map((i) => `protected readonly ${i} = ${i};`),
      ...Object.entries(example.data ?? {}).map(([name, code]) => `protected readonly ${name} = ${code};`),
    ];
    const cls = fields.length ? `export class Example {\n${indent(fields.join("\n"), 2)}\n}` : "export class Example {}";
    return `${head.join("\n")}\n\n@Component({\n  selector: "app-example",\n  imports: [${[...names, ...directiveNames].join(", ")}],\n  template: \`\n${indent(body, 4)}\n  \`,\n})\n${cls}`;
  }
  throw new Error(`Unknown framework ${fw}`);
}
