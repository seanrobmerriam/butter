# Butter UI

Butter UI is a component library for Astro, React, Vue, Svelte, Solid, Qwik and Angular. Every component is written once and compiled to each framework with [Unframework](https://unframework.dev), then published as `@butterui/<framework>`.

## Repository layout

```text
apps/site/          the website (Astro), which renders docs/
packages/source/    component sources (.uf.tsx) and the Unframework build
packages/<name>/    the published packages: @butterui/astro, react, vue, svelte, solid, qwik, angular
tools/              the component docs generator and per-framework test apps
docs/               the documentation as Markdown; docs/internal/ holds design notes
```

## Commands

Run these from the repository root after `pnpm install`.

| Command | Description |
| --- | --- |
| `pnpm dev` | Build the packages, then start the site's dev server. |
| `pnpm build` | Build the packages, then the site. |
| `pnpm check` | Run Astro type and content checks. |
| `pnpm build:packages` | Compile the components into every `packages/<name>/dist/`. |
| `pnpm lint:packages` | Check each package's manifest and types with publint and attw. |
| `pnpm test:packages` | Build a small app per framework against the packages. |
| `pnpm docs:components` | Regenerate the component docs pages and examples. |
| `pnpm changeset` | Record a change for the next release of the packages. |
