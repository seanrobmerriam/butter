---
title: MCP server
description: Connect a coding agent to the Butter UI docs with a local MCP server.
---

`@butterui/mcp` is a [Model Context Protocol](https://modelcontextprotocol.io) server that lets a coding agent look up Butter UI components: which ones exist, and each one's examples and API in your framework.

It runs on your machine and needs Node.js 20 or later. The docs come with the package, so it makes no network requests, and it doesn't read your project.

## Add it to your agent

### Claude Code

Run this in your project:

```sh
claude mcp add butterui -- npx -y @butterui/mcp
```

To share it with your team, add `--scope project` before `butterui`. That writes it to `.mcp.json`, which you can commit.

### Codex

```sh
codex mcp add butterui -- npx -y @butterui/mcp
```

### Cursor

Add this to `.cursor/mcp.json` in your project, or to `~/.cursor/mcp.json` for all your projects:

```json
{
  "mcpServers": {
    "butterui": {
      "command": "npx",
      "args": ["-y", "@butterui/mcp"]
    }
  }
}
```

### VS Code

Add this to `.mcp.json` in your project:

```json
{
  "mcpServers": {
    "butterui": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@butterui/mcp"],
      "tools": ["*"]
    }
  }
}
```

### Other clients

Any client that runs local servers can use it. Give it the command `npx` with the arguments `-y` and `@butterui/mcp`.

## Try it

Ask for something that needs a component, such as "add a dialog that confirms deleting a project, with Butter UI". The agent should call `get_component` before it writes the code.

| Tool | What it returns |
| --- | --- |
| `list_components` | The components, with a summary and the parts each exports. It can search by purpose or filter by category. |
| `get_component` | One component's examples and API in one framework. It takes the component's name or the name of any part. |
| `get_guide` | The installation, framework, styling or customization guide in one framework. |

## Set your framework

The agent names the framework in each request, usually from your `package.json`. To set a default, add it to the end of the command:

```sh
npx -y @butterui/mcp --framework vue
```

It can be `react`, `vue`, `svelte`, `solid`, `qwik`, `angular` or `astro`.

## Match your installed version

Each release of the server describes the component packages with the same version number. `npx -y @butterui/mcp` gets the latest. If your project is on an older release, use its number, for example `@butterui/mcp@0.7.0`.

## Without a server

[Agent Skills](/docs/agent-skills/) teach an agent the same library through instructions and links to the docs. You can use both.
