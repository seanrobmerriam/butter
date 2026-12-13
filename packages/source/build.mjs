// Compiles src/ to every framework, applies overrides/, and writes the result to apps/site/src/components.
// Run: pnpm build
//
// overrides/ holds hand-written outputs for the two components whose attributes (id, class, aria-*)
// Unframework can't forward: their root is a conditional, which takes no fallthrough (UF3045). If one's
// source changes, the build stops until its overrides are updated and its hash below is too.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const root = import.meta.dirname;
const dist = path.join(root, "dist");
const out = path.resolve(root, "../../apps/site/src/components");
const OVERRIDDEN = {
  "input/Input.uf.tsx": "d747e224a2d4fa4c",
  "input-group/InputGroupInput.uf.tsx": "6aa7e2d46722e035",
};

for (const [file, expected] of Object.entries(OVERRIDDEN)) {
  const hash = createHash("sha256").update(fs.readFileSync(path.join(root, "src", file))).digest("hex").slice(0, 16);
  if (hash !== expected) throw new Error(`${file} changed (${hash}). Update its files in overrides/, then its hash in build.mjs.`);
}

execFileSync(path.join(root, "node_modules/.bin/unframework"), ["build"], { cwd: root, stdio: ["ignore", "ignore", "inherit"] });

for (const framework of fs.readdirSync(path.join(root, "overrides"))) {
  fs.cpSync(path.join(root, "overrides", framework), path.join(dist, framework), { recursive: true });
}
for (const framework of fs.readdirSync(dist)) {
  fs.rmSync(path.join(out, framework), { recursive: true, force: true });
  fs.cpSync(path.join(dist, framework), path.join(out, framework), { recursive: true });
}
console.log(`Wrote ${fs.readdirSync(dist).join(", ")} to ${path.relative(process.cwd(), out)}`);
