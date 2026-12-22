---
title: Agent Skills
description: Skills and Markdown docs that help coding agents find and use Butter UI components.
---

## Install the skills

Skills are instructions a coding agent loads when a task calls for them. Butter UI's follow the open [Agent Skills](https://agentskills.io) format, which Claude Code, Codex, Cursor and others read. Run this in your project and choose your agent:

```sh
npx skills add seanrobmerriam/butter
```

| Skill | What the agent learns |
| --- | --- |
| [`butterui`](https://github.com/seanrobmerriam/butter/tree/main/skills/butterui) | Which components exist, and how to write their props, bindings, events and slots in your framework |
| [`butterui-setup`](https://github.com/seanrobmerriam/butter/tree/main/skills/butterui-setup) | How to install Butter UI, connect it to Tailwind and fix missing styles |
| [`butterui-theming`](https://github.com/seanrobmerriam/butter/tree/main/skills/butterui-theming) | How to change colors, dark mode and single components |

To install only one, add its name: `npx skills add seanrobmerriam/butter --skill butterui`.

Then ask for what you want, such as "add a settings form with Butter UI". The agent picks the skill up by itself.

## Point an agent at the docs

An agent without skills can read the docs directly. [llms.txt](https://butterui.cc/llms.txt) lists every guide and component, with a link to each page as plain Markdown.

Each framework also has its own index, whose pages show only that framework's code. They're much shorter, so give your agent the one you use:

| Framework | Index |
| --- | --- |
| React | [/react/llms.txt](https://butterui.cc/react/llms.txt) |
| Vue | [/vue/llms.txt](https://butterui.cc/vue/llms.txt) |
| Svelte | [/svelte/llms.txt](https://butterui.cc/svelte/llms.txt) |
| Solid | [/solid/llms.txt](https://butterui.cc/solid/llms.txt) |
| Qwik | [/qwik/llms.txt](https://butterui.cc/qwik/llms.txt) |
| Angular | [/angular/llms.txt](https://butterui.cc/angular/llms.txt) |
| Astro | [/astro/llms.txt](https://butterui.cc/astro/llms.txt) |

For example, add this line to your project's `AGENTS.md` or `CLAUDE.md`:

```text
This project uses Butter UI. Before using a component, read its page from https://butterui.cc/react/llms.txt.
```

## Add your own conventions

The skills don't know your project's choices. Put those in the same file, for example:

```text
Use the outline variant for secondary actions.
Wrap every form control in a Field.
Test keyboard focus and both color themes.
```
