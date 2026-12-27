---
title: Breadcrumb
description: "Shows where the current page sits in the site's hierarchy."
---

## Usage

The items are data. The last item is the current page and never links.

::example{name="breadcrumb/usage"}

## Custom separator

Replace the arrow with the `separator` slot.

::example{name="breadcrumb/custom-separator"}

A breadcrumb trail. Its items are data rather than child components, since a list item must be the list's own child (a component's host element can't sit between them). Customize an item with the `item` slot (BreadcrumbLink, BreadcrumbPage and BreadcrumbEllipsis fit there), and the separator with `separator`. The default separator flips in right-to-left pages.

Stands in for collapsed items. Put it inside a menu trigger to reveal them.

The current page, the last item of the trail. It isn't a link.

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

## Usage code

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

## Custom separator code

:::frameworks

**React**

```tsx
import { Breadcrumb } from "@butterui/react";

const items = [
  { label: "Home", href: "/" },
  { label: "Components", href: "/docs/components/" },
  { label: "Breadcrumb" },
];

export function Example() {
  return (
    <Breadcrumb items={items} separator={<span>/</span>} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Breadcrumb } from "@butterui/vue";

const items = [
  { label: "Home", href: "/" },
  { label: "Components", href: "/docs/components/" },
  { label: "Breadcrumb" },
];
</script>

<template>
  <Breadcrumb :items="items">
    <template #separator>
      <span>/</span>
    </template>
  </Breadcrumb>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Breadcrumb } from "@butterui/svelte";

  const items = [
    { label: "Home", href: "/" },
    { label: "Components", href: "/docs/components/" },
    { label: "Breadcrumb" },
  ];
</script>

<Breadcrumb items={items}>
  {#snippet separator()}
    <span>/</span>
  {/snippet}
</Breadcrumb>
```

**Solid**

```tsx
import { Breadcrumb } from "@butterui/solid";

const items = [
  { label: "Home", href: "/" },
  { label: "Components", href: "/docs/components/" },
  { label: "Breadcrumb" },
];

export function Example() {
  return (
    <Breadcrumb items={items} separator={<span>/</span>} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Breadcrumb } from "@butterui/qwik";

const items = [
  { label: "Home", href: "/" },
  { label: "Components", href: "/docs/components/" },
  { label: "Breadcrumb" },
];

export const Example = component$(() => {
  return (
    <Breadcrumb items={items} separator$={() => <span>/</span>} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Breadcrumb, BreadcrumbSeparator } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Breadcrumb, BreadcrumbSeparator],
  template: `
    <uf-breadcrumb [items]="items">
      <ng-template ufBreadcrumbSeparator>
        <span>/</span>
      </ng-template>
    </uf-breadcrumb>
  `,
})
export class Example {
  protected readonly items = [
    { label: "Home", href: "/" },
    { label: "Components", href: "/docs/components/" },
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
  { label: "Components", href: "/docs/components/" },
  { label: "Breadcrumb" },
];
---

<Breadcrumb items={items}><span slot="separator">/</span></Breadcrumb>
```

:::

`BreadcrumbLink`, `BreadcrumbPage` and `BreadcrumbEllipsis` are building blocks for Breadcrumb's `item` slot, which receives `{ item, index, current }` for each item. See [slots](/docs/framework-conventions/#slots) for how to pass a slot in each framework.

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="breadcrumb"] {
  /* your styles */
}
```

## API reference

### Breadcrumb

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `BreadcrumbItemData[]` | — | The items to show, in order. |
| `label` | `string` | `"Breadcrumb"` | Names the navigation landmark for screen readers. |

\* Required.

#### Slots

| Slot | React / Solid prop | Slot props | Description |
| --- | --- | --- | --- |
| `item` | `renderItem` | `{ item: BreadcrumbItemData; index: number; current: boolean }` | Replaces an item's content. |
| `separator` | `separator` | — | Replaces the separator between items. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"breadcrumb"` | Names the part, on its root element. |

Inside it:

- `[data-slot="breadcrumb-item"]`: Each item.
- `[data-slot="breadcrumb-separator"]`: The separator before each item but the first.
- `[data-slot="breadcrumb-link"]`: An item's link.
- `[data-slot="breadcrumb-page"]`: The last item, the current page.

Angular selector: `<uf-breadcrumb>`

### BreadcrumbEllipsis

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"More"` | Read by screen readers in place of the hidden items. |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"breadcrumb-ellipsis"` | Names the part, on its root element. |

Angular selector: `<uf-breadcrumb-ellipsis>`

### BreadcrumbLink

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` * | `string` | — | The URL of the page this item links to. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"breadcrumb-link"` | Names the part, on its root element. |

Angular selector: `<uf-breadcrumb-link>`

### BreadcrumbPage

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"breadcrumb-page"` | Names the part, on its root element. |

Angular selector: `<uf-breadcrumb-page>`

### Types

```ts
export interface BreadcrumbItemData {
  label: string;
  /** Links the item; the last item is the current page and never links. */
  href?: string;
}
```
