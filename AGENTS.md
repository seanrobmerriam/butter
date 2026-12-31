# ButterUI

This repo is a pnpm workspace. Run `pnpm install` once at the root.

- `docs/` is the documentation, as plain Markdown. `docs/internal/` holds design notes that the site leaves out.
- `apps/site/` is the Astro website. `pnpm dev` and `pnpm build` at the root run it. Its own scripts, such as `public/sidebar-scroll.js` (keeps the docs sidebar's scroll position between pages), are tested with `pnpm --filter site test`.
- `packages/source/` holds the component sources (`.uf.tsx`), compiled by Unframework to seven frameworks. See `packages/source/AGENTS.md`.
- `packages/<framework>/` are the published packages, `@butterui/<framework>`. Their `dist/` and `theme.css` are build output.
- `packages/mcp/` is `@butterui/mcp`, an MCP server for coding agents. Its `build.mjs` saves the docs into `dist/docs.json`, using the same `tools/component-docs/agent-docs.mjs` as the site's Markdown pages, so a docs change needs no change there.
- `tools/component-docs/` generates the component docs pages; `tools/fixtures/` holds one small app per framework that builds against the packages.

Write docs in `docs/*.md`. They have to read well on GitHub, so use plain Markdown plus these directives, which the site turns into its live parts (`apps/site/integrations/markdown-docs.mjs` converts every page to MDX in the gitignored `apps/site/src/content/docs/`):

- `::example{name="button/usage"}` shows `apps/site/src/examples/button/Usage.astro` (or `.vue`) as a live preview.
- `:::frameworks` … `:::` makes synced framework tabs. Start each tab with a paragraph that is only the framework's name in bold, `**React**`, followed by its code.
- `:::note` … `:::` is a callout.

`apps/site/integrations/agent-docs.mjs` also publishes every page as plain Markdown for coding agents, with an `llms.txt` for the site and one per framework. `skills/` holds the agent skills that people who use Butter UI install. Their `SKILL.md` files are written by hand; `skills/butterui/references/` is generated.

The component pages in `docs/components/` are generated: edit `tools/component-docs/` and run `pnpm docs:components` to regenerate them, the Astro and Vue examples and the skill references. Run it after editing `docs/framework-conventions.md` too. Verify the result with `pnpm build` and `pnpm check`.

Every exported part has an entry in `packages/source/data-attributes.mjs`: its `data-slot` and the data attributes it sets for styling (`data-variant`, `data-size`, `data-state`, flags such as `data-disabled`). When you add a component or part, or change a prop that one mirrors, update that list first: `pnpm --filter @butterui/source test` checks every part against it in React and Vue, and the docs generator writes each page's Data attributes tables from it, so both fail on a part it doesn't list.

Edit components in `packages/source/src/`, then run `pnpm build:packages`, which writes every `packages/<framework>/dist/` (and `packages/source/dist/<framework>/`, the compiled sources the docs generator reads). The site imports `@butterui/astro` and `@butterui/vue` from the workspace, so `pnpm dev` and `pnpm build` build the packages first. Check the packages with `pnpm lint:packages` and `pnpm test:packages`. `Input` and `InputGroupInput` also have hand-written outputs in `packages/source/overrides/`, which `packages/source/build.mjs` puts into the packages.

The default theme is `packages/source/theme.css`; the build copies it into every package.

A pull request that changes what the packages ship needs a changeset: `pnpm changeset`, picking any `@butterui/<framework>` package (all seven and `@butterui/mcp` are versioned together). Releases go out through the Version Packages pull request that `.github/workflows/release.yml` opens; see `docs/internal/releasing.md`. Never publish to npm by hand without the maintainer asking.
