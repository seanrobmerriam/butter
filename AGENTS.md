# ButterUI

This repo is a pnpm workspace. Run `pnpm install` once at the root.

- `apps/site/` is the Astro website and docs. `pnpm dev` and `pnpm build` at the root run it.
- `packages/source/` holds the component sources (`.uf.tsx`), compiled by Unframework to seven frameworks. See `packages/source/AGENTS.md`.
- `tools/component-docs/` generates the component docs pages.

Edit component documentation in `tools/component-docs/` and run `pnpm docs:components` to regenerate the MDX pages and Astro and Vue examples. Verify the result with `pnpm build`.

The files in `apps/site/src/components/` are generated. Edit the source in `packages/source/src/`, then run `pnpm build:components`. `Input` and `InputGroupInput` also have hand-written outputs in `packages/source/overrides/`.
