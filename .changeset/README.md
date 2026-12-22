# Changesets

A changeset records a change that should go into the next release of the `@butterui/*` packages, with a line for the changelog.

Add one to any pull request that changes what the packages ship (components in `packages/source/src/`, the overrides, `theme.css`, or a package's manifest):

```sh
pnpm changeset
```

Pick any `@butterui/<framework>` package and a bump type. The seven packages and `@butterui/mcp` are versioned together, so all of them get the new version whatever you pick. Changes that only touch the site, the docs or the tooling need no changeset, but a docs change reaches `@butterui/mcp` users only with the next release.

When changesets reach `main`, the release workflow opens a "Version Packages" pull request. Merging it publishes the new version to npm. See `docs/internal/releasing.md`.
