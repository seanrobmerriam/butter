# ButterUI

This repo is a pnpm workspace. Run `pnpm install` once at the root.

- `apps/site/` is the Astro website and docs. `pnpm dev` and `pnpm build` at the root run it.
- `packages/source/` holds the component sources (`.uf.tsx`), compiled by Unframework to seven frameworks. See `packages/source/AGENTS.md`.
- `packages/<framework>/` are the published packages, `@butterui/<framework>`. Their `dist/` and `theme.css` are build output.
- `tools/component-docs/` generates the component docs pages; `tools/fixtures/` holds one small app per framework that builds against the packages.

Edit component documentation in `tools/component-docs/` and run `pnpm docs:components` to regenerate the MDX pages and Astro and Vue examples. Verify the result with `pnpm build` and `pnpm check`.

Edit components in `packages/source/src/`, then run `pnpm build:packages`, which writes every `packages/<framework>/dist/` (and `packages/source/dist/<framework>/`, the compiled sources the docs generator reads). The site imports `@butterui/astro` and `@butterui/vue` from the workspace, so `pnpm dev` and `pnpm build` build the packages first. Check the packages with `pnpm lint:packages` and `pnpm test:packages`. `Input` and `InputGroupInput` also have hand-written outputs in `packages/source/overrides/`, which `packages/source/build.mjs` puts into the packages.

The default theme is `packages/source/theme.css`; the build copies it into every package.
