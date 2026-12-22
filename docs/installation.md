---
title: Installation
description: Set up Tailwind CSS, install the Butter UI package for your framework and connect the two.
---

Butter UI is published as one package per framework: `@butterui/astro`, `@butterui/react`, `@butterui/vue`, `@butterui/svelte`, `@butterui/solid`, `@butterui/qwik` and `@butterui/angular`. Each one works with these framework versions:

| Package | Needs |
| --- | --- |
| `@butterui/react` | React 19 (19.2 or later) |
| `@butterui/vue` | Vue 3 (3.5 or later) |
| `@butterui/svelte` | Svelte 5 (5.29 or later) |
| `@butterui/solid` | Solid 1 (1.9 or later) |
| `@butterui/qwik` | Qwik 2 (`@qwik.dev/core`) |
| `@butterui/angular` | Angular 22 |
| `@butterui/astro` | Astro 7 |

## Set up Tailwind CSS

The components are styled with Tailwind CSS 4, which the Butter UI package doesn't install for you. If your app already uses it, go to the next step. If it uses Tailwind 3, [upgrade](https://tailwindcss.com/docs/upgrade-guide) first.

Install Tailwind and add its plugin to your build:

:::frameworks

**React**

```sh
pnpm add tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss(), react()],
});
```

Next.js uses PostCSS instead of Vite: follow [Tailwind's Next.js guide](https://tailwindcss.com/docs/installation/framework-guides/nextjs).

**Vue**

```sh
pnpm add tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss(), vue()],
});
```

In a Nuxt app, run the same command, but add the plugin and your stylesheet to the Nuxt config instead:

```ts
// nuxt.config.ts
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  css: ["~/assets/css/main.css"],
  build: { transpile: ["@butterui/vue"] },
  vite: { plugins: [tailwindcss()] },
});
```

Then create `app/assets/css/main.css` and put the imports from [Add the styles](#add-the-styles) in it. `transpile` has Nuxt bundle the components for the server; without it, server-rendered pages fail with `Unknown file extension ".css"`. The other steps follow [Tailwind's Nuxt guide](https://tailwindcss.com/docs/installation/framework-guides/nuxt).

**Svelte**

```sh
pnpm add tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from "vite";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss(), sveltekit()],
});
```

Without SvelteKit, keep the `svelte()` plugin you have in place of `sveltekit()`.

**Solid**

```sh
pnpm add tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from "vite";
import solid from "vite-plugin-solid";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss(), solid()],
});
```

**Qwik**

```sh
pnpm add tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from "vite";
import { qwikVite } from "@qwik.dev/core/optimizer";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss(), qwikVite()],
});
```

Keep any other plugins your app has, such as the Qwik router's.

**Angular**

```sh
pnpm add tailwindcss @tailwindcss/postcss postcss
```

Create `.postcssrc.json` in the root of your app:

```json
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

**Astro**

```sh
pnpm add tailwindcss @tailwindcss/vite
```

```js
// astro.config.mjs
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
});
```

:::

For other setups, see [Tailwind's installation guide](https://tailwindcss.com/docs/installation).

## Install the package

:::frameworks

**React**

```sh
pnpm add @butterui/react
```

**Vue**

```sh
pnpm add @butterui/vue
```

**Svelte**

```sh
pnpm add @butterui/svelte
```

**Solid**

```sh
pnpm add @butterui/solid
```

**Qwik**

```sh
pnpm add @butterui/qwik
```

**Angular**

```sh
pnpm add @butterui/angular
```

**Astro**

```sh
pnpm add @butterui/astro
```

:::

npm, Yarn and Bun work the same way: `npm install @butterui/react`.

This is the only Butter UI package you need. The icons inside the components come with it; [add the icon package](#use-icons-in-your-own-code) only if your own code uses icons.

:::note
If pnpm stops with `ERR_PNPM_ADDING_TO_ROOT`, you're in the root of a pnpm workspace. Run the command in your app's folder instead, or name the app from anywhere in the workspace: `pnpm --filter my-app add @butterui/react`. If the root is your app, add `-w`.
:::

## Add the styles

The components use Tailwind utilities like `bg-primary` and `border-input`. In the stylesheet that loads Tailwind, import the package's `styles.css` so Tailwind scans the components for those classes. If you just installed Tailwind, use your app's global stylesheet, and make sure your app imports it. `theme.css` is optional: it sets the default colors, light and dark. Leave it out to [define the colors yourself](/docs/styling/).

:::frameworks

**React**

```css
@import "tailwindcss";
@import "@butterui/react/styles.css";
@import "@butterui/react/theme.css";
```

**Vue**

```css
@import "tailwindcss";
@import "@butterui/vue/styles.css";
@import "@butterui/vue/theme.css";
```

**Svelte**

```css
@import "tailwindcss";
@import "@butterui/svelte/styles.css";
@import "@butterui/svelte/theme.css";
```

**Solid**

```css
@import "tailwindcss";
@import "@butterui/solid/styles.css";
@import "@butterui/solid/theme.css";
```

**Qwik**

```css
@import "tailwindcss";
@import "@butterui/qwik/styles.css";
@import "@butterui/qwik/theme.css";
```

**Angular**

```css
@import "tailwindcss";
@import "@butterui/angular/styles.css";
@import "@butterui/angular/theme.css";
```

**Astro**

```css
@import "tailwindcss";
@import "@butterui/astro/styles.css";
@import "@butterui/astro/theme.css";
```

:::

## Render a button

Every component is a named export of the package.

:::frameworks

**React**

```tsx
import { Button } from "@butterui/react";

export function Trips() {
  return <Button variant="outline" href="/trips">View trips</Button>;
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button } from "@butterui/vue";
</script>

<template>
  <Button variant="outline" href="/trips">View trips</Button>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button } from "@butterui/svelte";
</script>

<Button variant="outline" href="/trips">View trips</Button>
```

**Solid**

```tsx
import { Button } from "@butterui/solid";

export function Trips() {
  return <Button variant="outline" href="/trips">View trips</Button>;
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button } from "@butterui/qwik";

export const Trips = component$(() => {
  return <Button variant="outline" href="/trips">View trips</Button>;
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button } from "@butterui/angular";

@Component({
  selector: "app-trips",
  imports: [Button],
  template: `<uf-button variant="outline" href="/trips">View trips</uf-button>`,
})
export class Trips {}
```

**Astro**

```astro
---
import { Button } from "@butterui/astro";
---

<Button variant="outline" href="/trips">View trips</Button>
```

:::

Hover over the button to see the accent background, and press Tab to see the focus ring. To show toasts, import `toast()` from `@butterui/<framework>/toast`.

For how props, two-way bindings, events and slots are spelled in each framework, see [Use](/docs/framework-conventions/).

## Use icons in your own code

This step is optional. Components that draw icons, such as the chevron in Accordion, work without it.

To show an icon yourself with [`HugeIcon`](/docs/components/icon/), add the package that holds the icon data to your app:

```sh
pnpm add @hugeicons/core-free-icons
```

Butter UI already depends on it, but your app should list every package its own code imports, and pnpm requires that.

## Copy the source instead

If you'd rather own a component's code, the [button example](/#start) on the home page links to the Vue source files. Put them in your project, make sure Tailwind scans the folder that holds them, and edit them freely. Copied files don't get updates from new releases.
