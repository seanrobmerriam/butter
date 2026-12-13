# ButterUI

Edit component documentation in `scripts/component-docs/` and run `pnpm docs:components` to regenerate the MDX pages and Astro and Vue examples. Verify the result with `pnpm build`.

The files in `src/components/` are generated. Edit the source in `library/src/` (see `library/AGENTS.md`), run `pnpm --dir library install` once, then `pnpm build:components`. `Input` and `InputGroupInput` also have hand-written outputs in `library/overrides/`.
