// Talks to the real command over stdio, as a coding agent does. Run `pnpm build` first.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { after, before, describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

const cli = fileURLToPath(new URL("../src/cli.js", import.meta.url));
const { version } = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const FRAMEWORKS = ["react", "vue", "svelte", "solid", "qwik", "angular", "astro"];

async function connect(...args) {
  const client = new Client({ name: "test", version: "1.0.0" });
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [cli, ...args] }));
  const call = async (name, args = {}) => {
    const result = await client.callTool({ name, arguments: args });
    return { text: result.content.map((block) => block.text).join("\n"), isError: Boolean(result.isError) };
  };
  return { client, call };
}

describe("the server", () => {
  let client, call;
  before(async () => ({ client, call } = await connect()));
  after(() => client.close());

  test("offers three read-only tools and says which version it describes", async () => {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map((tool) => tool.name).sort(), ["get_component", "get_guide", "list_components"]);
    assert.ok(tools.every((tool) => tool.annotations.readOnlyHint));
    assert.match(client.getInstructions(), new RegExp(version.replaceAll(".", "\\.")));
  });

  test("returns every component in every framework, importing only that framework's package", async () => {
    const { text } = await call("list_components");
    const titles = [...text.matchAll(/^- \*\*(.+?)\*\*/gm)].map((match) => match[1]);
    const pages = fs.readdirSync(new URL("../../../docs/components", import.meta.url));
    assert.equal(titles.length, pages.length);
    for (const framework of FRAMEWORKS) {
      for (const name of titles) {
        const page = await call("get_component", { name, framework });
        assert.equal(page.isError, false, `${name} for ${framework}`);
        assert.match(page.text, /## API reference/, `${name} for ${framework}`);
        const packages = new Set([...page.text.matchAll(/(?:from|import) "@butterui\/(\w+)/g)].map((match) => match[1]));
        assert.deepEqual([...packages], [framework], `imports on ${name} for ${framework}`);
      }
    }
  });

  test("returns every guide in every framework", async () => {
    for (const framework of FRAMEWORKS) {
      for (const topic of ["installation", "framework-conventions", "styling", "customization"]) {
        const guide = await call("get_guide", { topic, framework });
        assert.equal(guide.isError, false);
        assert.match(guide.text, new RegExp(`^Docs for @butterui/${framework} `));
      }
    }
  });

  test("finds a component by title, slug or part", async () => {
    for (const name of ["Dropdown Menu", "dropdown-menu", "DropdownMenu", "<DropdownMenuTrigger>"]) {
      const { text } = await call("get_component", { name, framework: "react" });
      assert.match(text, /^# Dropdown Menu \(React\)$/m, name);
    }
  });

  test("suggests close names for an unknown component", async () => {
    const { text, isError } = await call("get_component", { name: "Dialogue", framework: "react" });
    assert.equal(isError, true);
    assert.match(text, /Did you mean .*Dialog/);
    assert.match((await call("get_component", { name: "Modal", framework: "react" })).text, /Did you mean .*Dialog/);
    assert.match((await call("get_component", { name: "Zzzzzz", framework: "react" })).text, /list_components/);
  });

  test("searches by purpose and filters by category", async () => {
    assert.match((await call("list_components", { query: "date" })).text, /^- \*\*Calendar\*\*/);
    const layout = (await call("list_components", { category: "Layout" })).text.split("\n");
    assert.ok(layout.length > 1 && layout.every((line) => line.includes("(Layout)")));
    assert.match((await call("list_components", { query: "zzzzzz" })).text, /No component matches.*Button/);
  });

  test("asks for the framework when none was set", async () => {
    assert.equal((await call("get_component", { name: "Button" })).isError, true);
  });
});

test("--framework sets the default, and a call can still name another", async () => {
  const { client, call } = await connect("--framework", "svelte");
  assert.match((await call("get_component", { name: "Button" })).text, /@butterui\/svelte/);
  assert.match((await call("get_component", { name: "Button", framework: "vue" })).text, /@butterui\/vue/);
  await client.close();
});

test("the command explains bad options and prints its version", () => {
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });
  assert.equal(run("--version").stdout.trim(), version);
  const bad = run("--framework", "ember");
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /unknown framework "ember"/);
});
