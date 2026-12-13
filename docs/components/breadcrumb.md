---
title: Breadcrumb
description: "Shows where the current page sits in the site's hierarchy."
---

The items are data. The last item is the current page and never links.

::example{name="breadcrumb/usage"}

A breadcrumb trail. Its items are data rather than child components, since a list item must be the list's own child (a component's host element can't sit between them). Customize an item with the `item` slot (BreadcrumbLink, BreadcrumbPage and BreadcrumbEllipsis fit there), and the separator with `separator`.

## Import

:::frameworks

**React**

```ts
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbLink, BreadcrumbPage } from "@butterui/react";
```

**Vue**

```ts
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbLink, BreadcrumbPage } from "@butterui/vue";
```

**Svelte**

```ts
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbLink, BreadcrumbPage } from "@butterui/svelte";
```

**Solid**

```ts
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbLink, BreadcrumbPage } from "@butterui/solid";
```

**Qwik**

```ts
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbLink, BreadcrumbPage } from "@butterui/qwik";
```

**Angular**

```ts
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbLink, BreadcrumbPage } from "@butterui/angular";
```

**Astro**

```ts
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbLink, BreadcrumbPage } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Breadcrumb } from "@butterui/react";

const items = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs/" },
  { label: "Breadcrumb" },
];

export function Example() {
  return (
    <Breadcrumb items={items} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Breadcrumb } from "@butterui/vue";

const items = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs/" },
  { label: "Breadcrumb" },
];
</script>

<template>
  <Breadcrumb :items="items" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Breadcrumb } from "@butterui/svelte";

  const items = [
    { label: "Home", href: "/" },
    { label: "Docs", href: "/docs/" },
    { label: "Breadcrumb" },
  ];
</script>

<Breadcrumb items={items} />
```

**Solid**

```tsx
import { Breadcrumb } from "@butterui/solid";

const items = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs/" },
  { label: "Breadcrumb" },
];

export function Example() {
  return (
    <Breadcrumb items={items} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Breadcrumb } from "@butterui/qwik";

const items = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs/" },
  { label: "Breadcrumb" },
];

export const Example = component$(() => {
  return (
    <Breadcrumb items={items} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Breadcrumb } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Breadcrumb],
  template: `
    <uf-breadcrumb [items]="items" />
  `,
})
export class Example {
  protected readonly items = [
    { label: "Home", href: "/" },
    { label: "Docs", href: "/docs/" },
    { label: "Breadcrumb" },
  ];
}
```

**Astro**

```astro
---
import { Breadcrumb } from "@butterui/astro";

const items = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs/" },
  { label: "Breadcrumb" },
];
---

<Breadcrumb items={items} />
```

:::

`BreadcrumbLink`, `BreadcrumbPage` and `BreadcrumbEllipsis` are building blocks for Breadcrumb's `item` slot, which receives `{ item, index, current }` for each item. See [slots](/docs/framework-conventions/#slots) for how to pass a slot in each framework.

## API reference

### Breadcrumb

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `BreadcrumbItemData[]` | — | The items to show, in order. |

\* Required.

#### Slots

| Slot | React / Solid prop | Slot props | Description |
| --- | --- | --- | --- |
| `item` | `renderItem` | `{ item: BreadcrumbItemData; index: number; current: boolean }` | Replaces an item's content. |
| `separator` | `separator` | — | Replaces the separator between items. |

Angular selector: `<uf-breadcrumb>`

### BreadcrumbEllipsis

Takes no children.

Angular selector: `<uf-breadcrumb-ellipsis>`

### BreadcrumbLink

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` * | `string` | — | The URL of the page this item links to. |

\* Required.

Angular selector: `<uf-breadcrumb-link>`

### BreadcrumbPage

Angular selector: `<uf-breadcrumb-page>`

### Types

```ts
export interface BreadcrumbItemData {
  label: string;
  /** Links the item; the last item is the current page and never links. */
  href?: string;
}
```
