---
title: Installation
description: Install the Butter UI package for your framework and connect it to Tailwind CSS.
---

Butter UI is published as one package per framework: `@butterui/astro`, `@butterui/react`, `@butterui/vue`, `@butterui/svelte`, `@butterui/solid`, `@butterui/qwik` and `@butterui/angular`. Each one needs Tailwind CSS 4 in your app, and works with these framework versions:

| Package | Needs |
| --- | --- |
| `@butterui/react` | React 19 (19.2 or later) |
| `@butterui/vue` | Vue 3 (3.5 or later) |
| `@butterui/svelte` | Svelte 5 (5.29 or later) |
| `@butterui/solid` | Solid 1 (1.9 or later) |
| `@butterui/qwik` | Qwik 2 (`@qwik.dev/core`) |
| `@butterui/angular` | Angular 22 |
| `@butterui/astro` | Astro 7 |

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

## Add the styles

The components use Tailwind utilities like `bg-primary` and `border-input`. In the stylesheet that loads Tailwind, import the package's `styles.css` so Tailwind scans the components for those classes. `theme.css` is optional: it sets the default colors, light and dark. Leave it out to [define the colors yourself](/docs/styling/).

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

Hover over the button to see the accent background, and press Tab to see the focus ring. To show toasts, import `toast()` from `@butterui/<framework>/toast`. Icon data for `HugeIcon` comes from `@hugeicons/core-free-icons`. The package depends on it, but to import icons in your own code, add it to your app as well (`pnpm add @hugeicons/core-free-icons`); pnpm won't let your code import a package you haven't listed.

For how props, two-way bindings, events and slots are spelled in each framework, see [Use](/docs/framework-conventions/).

## Copy the source instead

If you'd rather own a component's code, the [button example](/#start) on the home page links to the Vue source files. Put them in your project, make sure Tailwind scans the folder that holds them, and edit them freely. Copied files don't get updates from new releases.
