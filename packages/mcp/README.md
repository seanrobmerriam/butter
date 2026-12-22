# @butterui/mcp

An [MCP](https://modelcontextprotocol.io) server that gives coding agents the [Butter UI](https://butterui.cc) docs: which components exist, and each one's examples, props, models, events and slots in your framework.

It runs on your machine with Node.js 20 or later. The docs come with the package, so it makes no network requests, and it doesn't read your project.

## Set up

Claude Code:

```sh
claude mcp add butterui -- npx -y @butterui/mcp
```

Codex:

```sh
codex mcp add butterui -- npx -y @butterui/mcp
```

Other clients take a JSON configuration, usually in this form:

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

See the [setup guide](https://butterui.cc/docs/mcp-server/) for where each client keeps it.

## Tools

| Tool | What it returns |
| --- | --- |
| `list_components` | The components, with a summary and the parts each exports. Takes an optional `query` and `category`. |
| `get_component` | One component's examples and API for one `framework`. `name` can be the component or any of its parts. |
| `get_guide` | The `installation`, `framework-conventions`, `styling` or `customization` guide for one `framework`. |

Add `--framework react` (or `vue`, `svelte`, `solid`, `qwik`, `angular`, `astro`) after the package name to set the framework used when a request names none.

## Versions

The server's version matches the `@butterui/<framework>` version it describes. If your project is on an older release, pin the same one: `@butterui/mcp@0.7.0` for `@butterui/react` 0.7.0.

## License

MIT
