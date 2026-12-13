# Agent guide

This project writes its components as `.uf.tsx` files, and Unframework compiles each one to native
React, Vue, Svelte, Solid, Angular, Qwik and Astro. A component's source isn't any one framework's
code, so read https://unframework.dev/docs before you change one.

- `unframework check` reports diagnostics and writes no file. Add `--format json` to parse them.
- `unframework explain <code>` prints what a diagnostic means, with a link to its documentation.
- `tsc --noEmit -p tsconfig.uf.json` type-checks the sources, once the project has `typescript`.
- `unframework build` writes each target to `dist/<target>`. It cleans that directory first, so
  change the source and build again instead of editing an output.

In this repo, build with `pnpm build` (`node build.mjs`), not `unframework build`: the script also
applies `overrides/`, packages every framework and copies the results to the site and to
`packages/<framework>/dist`. It uses internal modules of `@unframework.dev/cli`, which is why
`@uxfront/unframework` is pinned to an exact version.
