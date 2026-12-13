# ButterUI

This repo is a pnpm workspace. Run `pnpm install` once at the root.

- `apps/site/` is the Astro website and docs. `pnpm dev` and `pnpm build` at the root run it.
- `packages/source/` holds the component sources (`.uf.tsx`), compiled by Unframework to seven frameworks. See `packages/source/AGENTS.md`.
- `packages/<framework>/` are the published packages, `@butterui/<framework>`. Their `dist/` and `theme.css` are build output.
- `tools/component-docs/` generates the component docs pages; `tools/fixtures/` holds one small app per framework that builds against the packages.

Edit component documentation in `tools/component-docs/` and run `pnpm docs:components` to regenerate the MDX pages and Astro and Vue examples. Verify the result with `pnpm build`.

The files in `apps/site/src/components/` are generated. Edit the source in `packages/source/src/`, then run `pnpm build:packages`, which also writes every `packages/<framework>/dist/`. Check the packages with `pnpm lint:packages` and `pnpm test:packages`. `Input` and `InputGroupInput` also have hand-written outputs in `packages/source/overrides/`, which `packages/source/build.mjs` puts into both the site's components and the packages.

The default theme is `packages/source/theme.css`; the build copies it into every package.
