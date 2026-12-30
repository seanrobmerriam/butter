# Butter UI

Tailwind-styled UI components for **React, Vue, Svelte, Solid, Qwik, Angular and Astro**. Every component is written once and compiled to each framework with [Unframework](https://unframework.dev), so the names, props and behavior match wherever you use them.

**[Documentation](https://butterui.cc)** · **[Components](https://butterui.cc/docs/components/)** · **[Installation](https://butterui.cc/docs/installation/)**

## Packages

| Framework | Package | |
| --- | --- | --- |
| React | [`@butterui/react`](https://www.npmjs.com/package/@butterui/react) | ![npm](https://img.shields.io/npm/v/@butterui/react) |
| Vue | [`@butterui/vue`](https://www.npmjs.com/package/@butterui/vue) | ![npm](https://img.shields.io/npm/v/@butterui/vue) |
| Svelte | [`@butterui/svelte`](https://www.npmjs.com/package/@butterui/svelte) | ![npm](https://img.shields.io/npm/v/@butterui/svelte) |
| Solid | [`@butterui/solid`](https://www.npmjs.com/package/@butterui/solid) | ![npm](https://img.shields.io/npm/v/@butterui/solid) |
| Qwik | [`@butterui/qwik`](https://www.npmjs.com/package/@butterui/qwik) | ![npm](https://img.shields.io/npm/v/@butterui/qwik) |
| Angular | [`@butterui/angular`](https://www.npmjs.com/package/@butterui/angular) | ![npm](https://img.shields.io/npm/v/@butterui/angular) |
| Astro | [`@butterui/astro`](https://www.npmjs.com/package/@butterui/astro) | ![npm](https://img.shields.io/npm/v/@butterui/astro) |

All seven are released together and always share a version.

[`@butterui/mcp`](https://www.npmjs.com/package/@butterui/mcp) is an MCP server that gives coding agents the docs for the same version. See [MCP server](https://butterui.cc/docs/mcp-server/).

## Quick start

Butter UI needs Tailwind CSS 4 in your app. If you don't have it yet, [set it up first](https://butterui.cc/docs/installation/#set-up-tailwind-css). Then install the package for your framework:

```sh
pnpm add @butterui/react
```

Then import its styles after Tailwind, in the stylesheet that loads Tailwind. `styles.css` lets Tailwind find the classes the components use; `theme.css` is optional and adds the default colors, light and dark.

```css
@import "tailwindcss";
@import "@butterui/react/styles.css";
@import "@butterui/react/theme.css";
```

Use a component:

```tsx
import { Button } from "@butterui/react";

export function App() {
  return <Button variant="outline">Hello</Button>;
}
```

Swap `react` for your framework in both places. The [installation guide](https://butterui.cc/docs/installation/) shows the same steps for every framework, and [Use](https://butterui.cc/docs/framework-conventions/) shows how props, two-way bindings, events and slots are written in each one.

## What's included

82 components, each with live examples and an API reference on the [docs site](https://butterui.cc/docs/components/):

- **Actions:** Button, Button Group, Dropdown Menu, Toggle
- **Data input:** Checkbox, Combobox, Field, File Upload, Input, Input Group, Input OTP, Label, Number Input, Radio, Rating, Select, Slider, Switch, Tags Input, Textarea
- **Data display:** Avatar, Badge, Calendar, Card, Carousel, Hover Card, Icon, Image Compare, Kbd, Marquee, Table, Timeline, Tooltip, Tree
- **Navigation:** Breadcrumb, Command, Context Menu, Menubar, Navigation Menu, Pagination, Sidebar, Stepper, Tabs
- **Feedback:** Alert, Alert Dialog, Banner, Dialog, Empty, Popover, Progress, Sheet, Skeleton, Spinner, Toast
- **Layout:** Accordion, Aspect Ratio, Collapsible, Scroll Area, Separator
- **AI:** Chain of Thought, Chat, Checkpoint, Confirmation, Context, Copy Button, File Tree, Inline Citation, Message, Model Selector, Plan, Prompt Input, Queue, Reasoning, Sources, Stack Trace, Subagent, Suggestion, Task, Terminal, Test Results, Tool
- **Mockup:** browser, computer, credit card, iPad and phone frames

Colors come from theme tokens (`bg-primary`, `border-input`, …), so you can [restyle everything from your Tailwind theme](https://butterui.cc/docs/styling/) or [change one component](https://butterui.cc/docs/customization/). Every part also carries data attributes, such as `data-slot="button"`, `data-variant="outline"` and `data-disabled`, so a stylesheet can [target any part, variant or state](https://butterui.cc/docs/styling/#style-with-data-attributes) without passing it a class. Astro components render on the server, and most interactive ones add a small script so they work in the browser; see [Astro](https://butterui.cc/docs/framework-conventions/#astro).

## For coding agents

[`butterui.cc/llms.txt`](https://butterui.cc/llms.txt) indexes the docs as plain Markdown, with a shorter index per framework, such as [`/react/llms.txt`](https://butterui.cc/react/llms.txt). To teach your agent to find, set up and theme the components, install the [agent skills](skills/):

```sh
npx skills add seanrobmerriam/butter
```

## Contributing

The repository is a pnpm workspace. You need Node.js 24 and pnpm 10.

```sh
pnpm install
pnpm dev        # builds the packages, then starts the docs site
```

```text
packages/source/    component sources (.uf.tsx), compiled by Unframework into every package
packages/<name>/    the published packages: @butterui/react, vue, svelte, solid, qwik, angular, astro
packages/mcp/       @butterui/mcp, the MCP server for coding agents
apps/site/          the docs website (Astro), deployed to butterui.cc
docs/               the documentation as Markdown, rendered by the site
skills/             agent skills for people who use Butter UI
tools/              the component docs generator and one test app per framework
```

| Command | Description |
| --- | --- |
| `pnpm dev` | Build the packages, then start the site's dev server. |
| `pnpm build` | Build the packages, then the site. |
| `pnpm check` | Run Astro type and content checks. |
| `pnpm build:packages` | Compile the components into every `packages/<name>/dist/`. |
| `pnpm lint:packages` | Check each package's manifest and types with publint and attw. |
| `pnpm test:packages` | Build a small app per framework against the packages, test the MCP server, and check every part's data attributes. |
| `pnpm docs:components` | Regenerate the component docs pages and examples. |
| `pnpm changeset` | Record a change for the next release. |

- **Components:** edit `packages/source/src/`, then run `pnpm build:packages` and `pnpm test:packages`. A new component, or a new part of one, needs an entry in `packages/source/data-attributes.mjs` with its `data-slot` and styling attributes; the tests and the docs generator fail without it.
- **Docs:** write plain Markdown in `docs/`. The component pages in `docs/components/` are generated from `tools/component-docs/`; see [AGENTS.md](AGENTS.md) for the directives the site understands.
- **Releases:** a pull request that changes what the packages ship needs a changeset (`pnpm changeset`). Merging the "Version Packages" pull request publishes to npm. See [docs/internal/releasing.md](docs/internal/releasing.md).

## License

[MIT](LICENSE) © Sean Merriam. The components are derived from [Bearnie](https://github.com/michael-andreuzza/bearnie) by Michael Andreuzza, also MIT; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
