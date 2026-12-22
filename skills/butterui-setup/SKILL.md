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

Tailwind CSS must be version 4 and already working. If it isn't, set it up from https://tailwindcss.com/docs/installation first. A Tailwind 3 app needs upgrading; ask the user first, because that touches the whole app.

## 2. Install

Use the app's package manager. Add the icon data too, if the app will render icons:

```sh
npm install @butterui/react @hugeicons/core-free-icons
```

## 3. Import the styles

Find the stylesheet that has `@import "tailwindcss"` and add these after it, with the app's framework:

```css
@import "tailwindcss";
@import "@butterui/react/styles.css";
@import "@butterui/react/theme.css";
```

- `styles.css` is required. It tells Tailwind to scan the package for the classes the components use.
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
| No toasts appear | The page has no `<Toaster />` |
