---
title: Pagination
description: "Page navigation with previous and next links and the pages around the current one."
---

With `href`, pages are links, `{page}` in it replaced by each page's number; without it they're buttons that update the `page` model. `siblings` sets how many pages show on each side of the current one before an ellipsis.

::example{name="pagination/usage"}

Page navigation: previous, the pages around the current one, and next. The list is built here, since a list item must be the list's own child (a component's host element can't sit between).

## Import

:::frameworks

**React**

```ts
import { Pagination, PaginationEllipsis, PaginationLink, PaginationNext, PaginationPrevious } from "@butterui/react";
```

**Vue**

```ts
import { Pagination, PaginationEllipsis, PaginationLink, PaginationNext, PaginationPrevious } from "@butterui/vue";
```

**Svelte**

```ts
import { Pagination, PaginationEllipsis, PaginationLink, PaginationNext, PaginationPrevious } from "@butterui/svelte";
```

**Solid**

```ts
import { Pagination, PaginationEllipsis, PaginationLink, PaginationNext, PaginationPrevious } from "@butterui/solid";
```

**Qwik**

```ts
import { Pagination, PaginationEllipsis, PaginationLink, PaginationNext, PaginationPrevious } from "@butterui/qwik";
```

**Angular**

```ts
import { Pagination, PaginationEllipsis, PaginationLink, PaginationNext, PaginationPrevious } from "@butterui/angular";
```

**Astro**

```ts
import { Pagination, PaginationEllipsis, PaginationLink, PaginationNext, PaginationPrevious } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Pagination } from "@butterui/react";

export function Example() {
  return (
    <Pagination total={12} siblings={1} href="/blog?page={page}" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Pagination } from "@butterui/vue";
</script>

<template>
  <Pagination :total="12" :siblings="1" href="/blog?page={page}" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Pagination } from "@butterui/svelte";
</script>

<Pagination total={12} siblings={1} href={"/blog?page={page}"} />
```

**Solid**

```tsx
import { Pagination } from "@butterui/solid";

export function Example() {
  return (
    <Pagination total={12} siblings={1} href="/blog?page={page}" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Pagination } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Pagination total={12} siblings={1} href="/blog?page={page}" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Pagination } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Pagination],
  template: `
    <uf-pagination [total]="12" [siblings]="1" href="/blog?page={page}" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Pagination } from "@butterui/astro";
---

<Pagination total={12} siblings={1} href="/blog?page={page}" />
```

:::

`PaginationLink`, `PaginationPrevious`, `PaginationNext` and `PaginationEllipsis` are the pieces Pagination renders, exported for building a custom pager.

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Pagination

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `total` * | `number` | — | The number of pages. |
| `siblings` | `number` | `1` | How many pages show on each side of the current one before an ellipsis. |
| `href` | `string` | — | Links each page: `{page}` is replaced by its number. Without it, pages are buttons that set `page`. |

\* Required.

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `page` | `number` | `onPageChange` | The current page, counted from 1. |

Takes no children.

Angular selector: `<uf-pagination>`

### PaginationEllipsis

Takes no children.

Angular selector: `<uf-pagination-ellipsis>`

### PaginationLink

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Renders an anchor when set, a button otherwise (matches Button). |
| `isActive` | `boolean` | `false` | Marks the current page. |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | The component's size. |
| `iconOnly` | `boolean` | `true` | Square link sized for a single icon or page number (matches Button's iconOnly). |

Angular selector: `<uf-pagination-link>`

### PaginationNext

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Renders an anchor when set, a button otherwise (matches Button). |

Angular selector: `<uf-pagination-next>`

### PaginationPrevious

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Renders an anchor when set, a button otherwise (matches Button). |

Angular selector: `<uf-pagination-previous>`
