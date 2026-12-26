// Checks that every component part renders the data attributes listed in ../data-attributes.mjs,
// in two of the compiled packages: React (react-dom/server) and Vue (vue/server-renderer). Build
// the packages first: `pnpm build:packages` at the root, then `pnpm --filter @butterui/source test`.
import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";
import { extract } from "../../../tools/component-docs/extract.mjs";
import { allParts } from "../data-attributes.mjs";

const react = await import("../../react/dist/index.js");
const vue = await import("../../vue/dist/index.js");

// Vue warns about things a server render can't do (missing injections, refs); they don't matter here.
// React logs about a <textarea> given children, which the test passes to every part.
const { warn, error } = console;
console.warn = () => {};
console.error = () => {};

const renderers = {
  react: {
    module: react,
    render(Part, props, parent) {
      const tree = (children) => {
        const child = createElement(Part, props, ...children);
        return parent ? createElement(react[parent[0]], parent[1], child) : child;
      };
      // Void elements (an input) take no children, so try without when React refuses them.
      try {
        return renderToStaticMarkup(tree(["x"]));
      } catch {
        return renderToStaticMarkup(tree([]));
      }
    },
  },
  vue: {
    module: vue,
    async render(Part, props, parent) {
      const child = () => h(Part, props, { default: () => "x" });
      const app = createSSRApp({ render: () => (parent ? h(vue[parent[0]], parent[1], { default: child }) : child()) });
      app.config.warnHandler = () => {};
      return renderToString(app);
    },
  },
};

/** Every opening tag in the markup, with its attributes. */
function tags(html) {
  const found = [];
  for (const m of html.matchAll(/<([a-zA-Z][\w-]*)((?:\s+[^\s=/>]+(?:="[^"]*")?)*)\s*\/?>/g)) {
    const attrs = {};
    for (const a of m[2].matchAll(/\s+([^\s=/>]+)(?:="([^"]*)")?/g)) attrs[a[1]] = a[2] ?? "";
    found.push({ tag: m[1], attrs });
  }
  return found;
}

/** The element of the part: the root when rendered alone, else the first with its data-slot. */
function element(html, slot, alone) {
  const all = tags(html);
  // React hoists <link rel="preload"> for images ahead of the markup.
  if (alone) return all.find((t) => t.tag !== "link");
  return all.find((t) => t.attrs["data-slot"] === slot);
}

it("lists every component part", () => {
  // The compiled sources' index exports each part as `export { default as Name } from "./dir/…"`.
  const index = fs.readFileSync(new URL("../dist/react/index.ts", import.meta.url), "utf8");
  const exported = [...index.matchAll(/export \{ default as (\w+) \} from "\.\/([\w-]+)\//g)].map((m) => `${m[2]}/${m[1]}`);
  const listed = allParts().map((p) => `${p.dir}/${p.name}`);
  assert.deepEqual(listed.toSorted(), exported.toSorted());
});

it("mirrors real props, with values the props take", () => {
  const api = Object.fromEntries(Object.values(extract()).flatMap((c) => c.parts.map((p) => [p.name, p])));
  for (const part of allParts()) {
    for (const attr of part.attrs ?? []) {
      if (!attr.prop) continue;
      const member = [...api[part.name].props, ...api[part.name].models].find((m) => m.name === attr.prop);
      assert.ok(member, `${part.name} has a \`${attr.prop}\` prop`);
      if (!/^"[^"]+"( \| "[^"]+")*$/.test(member.type)) continue;
      const allowed = member.type.split(" | ").map((v) => JSON.parse(v));
      for (const [props] of attr.cases) {
        if (attr.prop in props) assert.ok(allowed.includes(props[attr.prop]), `${part.name} ${attr.prop}=${props[attr.prop]} isn't one of ${member.type}`);
      }
    }
  }
});

for (const [framework, { module, render }] of Object.entries(renderers)) {
  describe(framework, () => {
    for (const part of allParts()) {
      describe(part.name, () => {
        const Part = module[part.name];

        // A part whose slot is on an inner element (`root: false`) is looked up by its slot.
        const alone = part.root !== false;

        it(`renders data-slot="${part.slot}"${alone ? " on its root" : ""}`, async () => {
          assert.ok(Part, `${part.name} is exported`);
          const html = await render(Part, part.props ?? {});
          const el = element(html, part.slot, alone);
          assert.equal(el?.attrs["data-slot"], part.slot, html.slice(0, 300));
        });

        for (const inner of part.inner ?? []) {
          it(`renders data-slot="${inner.slot}" inside`, async () => {
            const html = await render(Part, { ...part.props, ...inner.props });
            assert.ok(tags(html).some((t) => t.attrs["data-slot"] === inner.slot), html.slice(0, 300));
          });
        }

        for (const attr of part.attrs ?? []) {
          for (const [props, expected, parent] of attr.cases) {
            const label = `${parent ? `in ${parent[0]} ${JSON.stringify(parent[1])}, ` : ""}${JSON.stringify(props)}`;
            it(`${attr.name} is ${expected === true ? "present" : expected === null ? "absent" : `"${expected}"`} with ${label}`, async () => {
              const html = await render(Part, props, parent);
              const el = element(html, part.slot, alone && !parent);
              assert.ok(el, `no element with data-slot="${part.slot}" in ${html.slice(0, 300)}`);
              const actual = el.attrs[attr.name];
              if (expected === true) assert.notEqual(actual, undefined, `${attr.name} missing on <${el.tag} ${JSON.stringify(el.attrs)}>`);
              else if (expected === null) assert.equal(actual, undefined, `${attr.name} should be absent`);
              else assert.equal(actual, expected);
            });
          }
        }
      });
    }
  });
}

process.on("exit", () => {
  console.warn = warn;
  console.error = error;
});
