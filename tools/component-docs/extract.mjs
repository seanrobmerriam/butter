// Extracts each component's public API from the React sources (the canonical shape every
// framework shares) plus the Angular selectors, and returns it as plain data.
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "../../apps/site/src/components");
const KINDS = ["Props", "Models", "Events", "Slots"];

function readIndex(framework) {
  const text = fs.readFileSync(path.join(root, framework, "index.ts"), "utf8");
  const exports = [];
  for (const m of text.matchAll(/export \{ default as (\w+) \} from "\.\/([\w-]+)\//g)) {
    exports.push({ name: m[1], dir: m[2] });
  }
  return exports;
}

function typeText(checker, node) {
  const type = checker.getTypeAtLocation(node);
  const flags = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType;
  // Expand aliases of literal unions (e.g. ButtonVariant) so readers see the actual values.
  if (type.isUnion() && type.types.every((t) => t.isLiteral() || t.flags & ts.TypeFlags.BooleanLiteral || t.flags & ts.TypeFlags.Undefined)) {
    const parts = type.types
      .filter((t) => !(t.flags & ts.TypeFlags.Undefined))
      .map((t) => checker.typeToString(t, undefined, flags).replace(/'/g, '"'));
    if (parts.length === 2 && parts.includes("false") && parts.includes("true")) return "boolean";
    return parts.join(" | ");
  }
  return node.type ? node.type.getText() : checker.typeToString(type, undefined, flags);
}

function docOf(member) {
  const jsDoc = member.jsDoc ?? [];
  return jsDoc
    .map((d) => (typeof d.comment === "string" ? d.comment : ts.getTextOfJSDocComment(d.comment) ?? ""))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function defaultsOf(sourceFile) {
  const defaults = {};
  const visit = (node) => {
    if (ts.isBindingElement(node) && node.initializer && ts.isIdentifier(node.name)) {
      const key = node.propertyName ? node.propertyName.getText() : node.name.text;
      defaults[key] ??= node.initializer.getText();
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return defaults;
}

/** The JSDoc on a part's default export, read from the original (pre-compile) source in its map. */
function componentDoc(part) {
  if (!part.file) return "";
  const mapPath = path.join(root, "react", `${part.file}.map`);
  if (!fs.existsSync(mapPath)) return "";
  const original = JSON.parse(fs.readFileSync(mapPath, "utf8")).sourcesContent?.[0];
  if (!original) return "";
  const sf = ts.createSourceFile("x.tsx", original, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  for (const stmt of sf.statements) {
    const isDefault = stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword);
    if (isDefault && stmt.jsDoc?.length) return docOf(stmt);
  }
  return "";
}

/** Declarations of the data types a component's API names (e.g. TableColumn), followed transitively. */
function relatedTypes(component) {
  const dir = path.join(root, "react", component.dir);
  const decls = new Map();
  for (const f of fs.readdirSync(dir).filter((f) => /\.tsx?$/.test(f))) {
    const sf = ts.createSourceFile(f, fs.readFileSync(path.join(dir, f), "utf8"), ts.ScriptTarget.Latest, true);
    for (const stmt of sf.statements) {
      if ((ts.isInterfaceDeclaration(stmt) || ts.isTypeAliasDeclaration(stmt)) && stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) {
        decls.set(stmt.name.text, stmt.getText(sf));
      }
    }
  }
  const apiText = component.parts.flatMap((p) => KINDS.flatMap((k) => p[k.toLowerCase()].map((m) => m.type))).join(" ");
  const found = [];
  const queue = [apiText];
  while (queue.length) {
    const text = queue.shift();
    for (const [name, decl] of decls) {
      if (found.includes(name) || !new RegExp(`\\b${name}\\b`).test(text)) continue;
      if (/(Props|Models|Events|Slots|Attributes)$/.test(name)) continue;
      found.push(name);
      queue.push(decl);
    }
  }
  return found.map((name) => ({ name, text: decls.get(name) }));
}

export function extract() {
  const reactDir = path.join(root, "react");
  const exports = readIndex("react");
  const files = [...new Set(exports.map((e) => e.dir))].flatMap((dir) =>
    fs
      .readdirSync(path.join(reactDir, dir))
      .filter((f) => f.endsWith(".tsx"))
      .map((f) => path.join(reactDir, dir, f)),
  );
  const program = ts.createProgram(files, { jsx: ts.JsxEmit.ReactJSX, strict: true, skipLibCheck: true });
  const checker = program.getTypeChecker();

  const components = {};
  for (const { name, dir } of exports) {
    const file = fs
      .readdirSync(path.join(reactDir, dir))
      .find((f) => f === `${name}.tsx`);
    const part = { name, dir, file: file ? `${dir}/${file}` : null };
    for (const kind of KINDS) part[kind.toLowerCase()] = [];
    if (file) {
      const sf = program.getSourceFile(path.join(reactDir, dir, file));
      const defaults = defaultsOf(sf);
      for (const stmt of sf.statements) {
        if (!ts.isInterfaceDeclaration(stmt)) continue;
        const kind = KINDS.find((k) => stmt.name.text === `${name}${k}`);
        if (!kind) continue;
        for (const member of stmt.members) {
          if (!member.name) continue;
          const key = member.name.getText();
          part[kind.toLowerCase()].push({
            name: key,
            type: typeText(checker, member),
            optional: Boolean(member.questionToken),
            default: defaults[key],
            doc: docOf(member),
          });
        }
      }
    }
    (components[dir] ??= { dir, parts: [] }).parts.push(part);
  }

  for (const component of Object.values(components)) {
    component.types = relatedTypes(component);
    for (const part of component.parts) part.doc = componentDoc(part);
  }

  // Angular: each part's element selector and its slots' template directives.
  for (const [dir, component] of Object.entries(components)) {
    const ngDir = path.join(root, "angular", dir);
    const sources = fs.existsSync(ngDir)
      ? fs.readdirSync(ngDir).filter((f) => f.endsWith(".ts")).map((f) => ({ f, text: fs.readFileSync(path.join(ngDir, f), "utf8") }))
      : [];
    for (const part of component.parts) {
      const kebab = part.name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Z])([A-Z][a-z])/g, "$1-$2").toLowerCase();
      const src = sources.find((s) => s.f === `${kebab}.ts`) ?? sources.find((s) => s.text.includes(`export default class ${part.name} `));
      if (!src) continue;
      part.angularFile = `${dir}/${src.f.replace(/\.ts$/, "")}`;
      // An output that would clash with a native DOM event gets a `uf` prefix, e.g. `ufSelect`.
      for (const event of part.events) {
        const prefixed = `uf${event.name.slice(2)}`;
        if (new RegExp(`\\b${prefixed} = output\\b`).test(src.text)) event.angularName = prefixed;
      }
      part.selector = src.text.match(/@Component\(\{\s*selector: "([^"]+)"/)?.[1];
      part.slotDirectives = [...src.text.matchAll(/@Directive\(\{ selector: "ng-template\[(\w+)\]" \}\)\s*export class (\w+)/g)].map(
        (m) => ({ attribute: m[1], className: m[2] }),
      );
    }
  }
  return components;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(extract(), null, 1));
}
