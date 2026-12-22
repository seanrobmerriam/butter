---
name: butterui-setup
description: Add Butter UI to an app or fix a broken install. Covers choosing the @butterui package, Tailwind CSS 4, the stylesheet imports and icons. Use when asked to install or set up Butter UI, or when its components render without styles or colors.
license: MIT
---

# Set up Butter UI

## 1. Check the app

Read `package.json` and find the framework, its version and the package manager (from the lockfile). The version each package needs is in its peer dependencies: `npm view @butterui/<framework> peerDependencies`. If the app is on an older major version, tell the user before upgrading anything.

| Framework | Package |
| --- | --- |
| React | `@butterui/react` |
| Vue | `@butterui/vue` |
| Svelte | `@butterui/svelte` |
| Solid | `@butterui/solid` |
| Qwik 2 | `@butterui/qwik` |
| Angular | `@butterui/angular` |
| Astro | `@butterui/astro` |

Tailwind CSS must be version 4 and already working; the package doesn't install it. If it's missing, set it up first with the steps for the framework in `https://butterui.cc/<framework>/installation.md`, or https://tailwindcss.com/docs/installation for other setups such as Next.js. A Tailwind 3 app needs upgrading; ask the user first, because that touches the whole app.

## 2. Install

Use the app's package manager:

```sh
npm install @butterui/react
```

The icons inside components work with just that. Add `@hugeicons/core-free-icons` as well only if the app's own code imports icons, for example to pass one to `HugeIcon`.

In a pnpm workspace, install into the app, not the root: `pnpm --filter <app> add @butterui/react`. Use `-w` only when the root is the app.

## 3. Import the styles

Find the stylesheet that has `@import "tailwindcss"` and add these after it, with the app's framework:

```css
@import "tailwindcss";
@import "@butterui/react/styles.css";
@import "@butterui/react/theme.css";
```

- `styles.css` is required. It tells Tailwind to scan the package for the classes the components use, and in React and Vue it also holds the components' own styles.
- `theme.css` sets the default colors, light and dark. If the app defines its own color tokens, import `theme.css` before them so the app's win, or leave it out and define every token (see https://butterui.cc/docs/styling.md).

## 4. Check it

Render one button, start the app and look at it:

```tsx
import { Button } from "@butterui/react";

<Button>Save changes</Button>
```

It should have a filled background, rounded corners and a focus ring when you press Tab. Remove the test button when you're done. The syntax for other frameworks is on `https://butterui.cc/<framework>/installation.md`.

## If it looks wrong

| Symptom | Cause |
| --- | --- |
| No padding or layout at all | `styles.css` isn't imported, or is in a stylesheet that doesn't load Tailwind |
| Layout but no colors | `theme.css` isn't imported and the tokens aren't defined |
| Dark mode doesn't switch | `theme.css` looks for `data-theme="dark"`, not a `dark` class; put the attribute on `<html>` |
| Can't resolve `@hugeicons/core-free-icons` | It isn't in the app's own `package.json`; pnpm requires that |
| `ERR_PNPM_ADDING_TO_ROOT` | The command ran in a pnpm workspace root; see step 2 |
| `Unknown file extension ".css"` on a server-rendered page | `@butterui/vue` or `@butterui/react` is 0.7.1 or older; update it |
| No toasts appear | The page has no `<Toaster />` |
