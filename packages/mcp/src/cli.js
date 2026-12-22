#!/usr/bin/env node
// Serves the docs over stdio, which is how coding agents run a local MCP server. Only protocol
// messages may go to stdout while it runs.
import fs from "node:fs";
import { parseArgs } from "node:util";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createServer } from "./server.js";

const readJson = (file) => JSON.parse(fs.readFileSync(new URL(file, import.meta.url), "utf8"));

const { version } = readJson("../package.json");
const docs = readJson("../dist/docs.json");
const ids = docs.frameworks.map((f) => f.id);

const HELP = `Butter UI MCP server ${version}

Usage: butterui-mcp [--framework <name>]

Your coding agent starts this command and talks to it over stdin and stdout.
Setup: https://butterui.cc/docs/mcp-server/

  --framework <name>  Framework to use when a request names none: ${ids.join(", ")}
  --version           Print the version
  --help              Print this help`;

function fail(message) {
  console.error(`butterui-mcp: ${message}`);
  process.exit(1);
}

function readOptions() {
  try {
    return parseArgs({
      options: { framework: { type: "string" }, version: { type: "boolean" }, help: { type: "boolean" } },
    }).values;
  } catch (error) {
    return fail(error.message);
  }
}

const options = readOptions();
if (options.help) console.log(HELP);
else if (options.version) console.log(version);
else {
  const { framework } = options;
  if (framework !== undefined && !ids.includes(framework)) fail(`unknown framework "${framework}". Use one of: ${ids.join(", ")}.`);
  serveStdio(() => createServer({ docs, version, framework }));
}
