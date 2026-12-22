---
name: butterui
description: Find and use Butter UI components (the @butterui/react, vue, svelte, solid, qwik, angular and astro packages) with the right props, bindings, events and slots. Use when a project depends on a @butterui package and you're building or changing UI such as buttons, forms, dialogs, menus, tables or toasts, or when the user mentions Butter UI.
license: MIT
---

# Butter UI components

Butter UI ships the same Tailwind CSS 4 components for seven frameworks. Names and props match everywhere; how you write bindings, events and slots differs.

## Before writing code

1. Find the framework: look for `@butterui/<framework>` in the app's `package.json`. If there's none, set it up first: https://butterui.cc/docs/installation.md (or the `butterui-setup` skill). In an Astro project that also has `@butterui/react` or `@butterui/vue`, follow the package the file you're editing imports from.
2. Read `references/<framework>.md` once (`references/react.md`, `references/vue.md`, …). It shows how to write models, events and slots in that framework.
3. Pick components from `references/components.md`, which lists each one by purpose with everything it exports. Check it before building a control by hand.
4. Read the page of each component you use: `https://butterui.cc/<framework>/components/<name>.md`, for example https://butterui.cc/react/components/dialog.md. It has examples and the API in that framework only. If the `butterui` MCP server is connected, call its `get_component` tool instead: it returns the same page for the server's version.

The pages describe the latest source. If the installed version is older, or you're offline, read the installed component in `node_modules/@butterui/<framework>/dist/<name>/` (for Angular, `dist/types/`). Where they disagree, the installed version is right. Don't guess a prop from another library: Butter UI isn't shadcn/ui or Radix, and has no `asChild`.

## Rules

- Import components by name from the package root: `import { Button, Dialog } from "@butterui/react"`. Only `toast()` has its own entry, `@butterui/<framework>/toast`.
- Render icons with `HugeIcon` and icon data from `@hugeicons/core-free-icons`, which must be in the app's own dependencies.
- Keep a component's parts inside their root (`DialogContent` in `Dialog`, `TabsTrigger` in `Tabs`): they share state through it.
- A model (`open`, `checked`, `value`, …) is optional. Bind it when other code needs the value; unbound, the component keeps its own state. To set only the starting value, use a `default…` prop if the component's page lists one, such as `defaultOpen`. If it doesn't (Input, for one), bind the model.
- A Button navigates with `href` and acts with a click handler. Without `href` it's `type="button"`, so set `type="submit"` in a form. Give an `iconOnly` button an `aria-label`.
- Add layout classes with `class` (`className` in React). Classes aren't merged, so to override one the component sets, use Tailwind's important suffix: `bg-sky-600!`.
- Color your own markup with theme tokens (`bg-card`, `text-muted-foreground`, `border-border`) so it follows the theme and dark mode.
- In Astro, most interactive components bring their own small script; a component's page says whether it does. If it doesn't, put the whole component in one React, Vue or other island.

## Check your work

Run the project's type check, which catches wrong props. Then try the result with the keyboard, in light and dark.
