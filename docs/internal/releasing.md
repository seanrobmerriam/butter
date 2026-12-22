# Releasing the packages

The seven `@butterui/<framework>` packages and `@butterui/mcp` are versioned and published together with [Changesets](https://changesets.dev). `@butterui/source`, the site and the fixtures are private and never published.

## Day to day

1. A pull request that changes what the packages ship includes a changeset: run `pnpm changeset`, pick any `@butterui` package and a bump type, and write the changelog line. All eight packages get the new version.
2. When changesets reach `main`, `.github/workflows/release.yml` opens or updates a "Version Packages" pull request with the new version and the changelogs.
3. Merging that pull request runs the workflow again. It builds the packages, runs `lint:packages` and `test:packages`, packs them and publishes them to npm with trusted publishing, then pushes git tags and creates GitHub releases.

Publishing only runs once the repository variable `NPM_PUBLISH` is `true`. Until then, the workflow still opens Version Packages pull requests but stops before building and publishing.

## First release (0.1.0, by hand)

npm can only attach a trusted publisher to a package that exists, so 0.1.0 is published once from a maintainer's machine.

1. Sign in to npm with the account that owns the `butterui` organization: `npm login`. Use npm 11.5.1 or later.
2. From a clean checkout of `main`:

   ```sh
   pnpm install --frozen-lockfile
   pnpm build:packages
   pnpm lint:packages
   pnpm test:packages
   pnpm changeset publish
   git push --follow-tags
   ```

   `changeset publish` publishes every package whose version isn't on npm yet (all seven at 0.1.0), asks for your one-time password if your account uses 2FA, and tags each release (`@butterui/react@0.1.0`, …).
3. For each of the seven packages on npmjs.com, open **Settings → Trusted publishing** and add a GitHub Actions publisher: owner `seanrobmerriam`, repository `butter`, workflow `release.yml`, no environment. The settings are case-sensitive and npm only checks them at the next publish, which must happen within two days of saving or the configuration expires.
4. Optionally, in the same settings, set publishing access to require 2FA and disallow tokens, so only the workflow and 2FA sign-ins can publish.
5. In the GitHub repository settings:
   - **Actions → General**: allow GitHub Actions to create and approve pull requests (needed for the Version Packages pull request).
   - **Secrets and variables → Actions → Variables**: add `NPM_PUBLISH` with the value `true`.

From then on, releases go through the Version Packages pull request.

## Adding a package

The workflow can't publish a package that npm has never seen, because a trusted publisher can only be attached to an existing one. Its first release is by hand, like 0.1.0 above:

1. Add the package with the version the others have now and no changeset, then merge it. The release workflow tries to publish it and fails, which is expected.
2. On an up-to-date `main`, run `npm login`, then the commands from step 2 above. `changeset publish` skips every version npm already has, so it publishes only what's missing.
3. Add the package's trusted publisher as in step 3 above, at most two days before the next release.

## Provenance

npm adds provenance statements automatically when it publishes through trusted publishing from a public repository. While this repository is private, packages are published without provenance, which is why `publishConfig` doesn't ask for it.
