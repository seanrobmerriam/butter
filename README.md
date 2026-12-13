# Butter UI

Butter UI is a component library for Astro, React, Vue, Svelte, Solid, Qwik and Angular. Every component is written once and compiled to each framework with [Unframework](https://unframework.dev).

## Repository layout

```text
apps/site/          the website and docs (Astro)
packages/source/    component sources (.uf.tsx) and the Unframework build
tools/              the component docs generator
docs/               design notes
```

## Commands

Run these from the repository root after `pnpm install`.

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the site's dev server. |
| `pnpm build` | Build the site. |
| `pnpm check` | Run Astro type and content checks. |
| `pnpm build:components` | Compile the components into `apps/site/src/components/`. |
| `pnpm docs:components` | Regenerate the component docs pages and examples. |
