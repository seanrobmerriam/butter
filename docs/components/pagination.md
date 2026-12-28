---
title: Pagination
description: "Page navigation with previous and next links and the pages around the current one."
---

## Usage

With `href`, pages are links, `{page}` in it replaced by each page's number; without it they're buttons that update the `page` model. `siblings` sets how many pages show on each side of the current one before an ellipsis.

::example{name="pagination/usage"}

## Buttons

Without `href`, the pages are buttons that set the `page` model. Previous and next are disabled at either end.

::example{name="pagination/buttons"}

## Sizes

`size` takes Button's sizes: `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="pagination/sizes"}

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

## Usage code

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

## Buttons code

:::frameworks

**React**

```tsx
import { Pagination } from "@butterui/react";

export function Example() {
  return (
    <Pagination total={8} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Pagination } from "@butterui/vue";
</script>

<template>
  <Pagination :total="8" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Pagination } from "@butterui/svelte";
</script>

<Pagination total={8} />
```

**Solid**

```tsx
import { Pagination } from "@butterui/solid";

export function Example() {
  return (
    <Pagination total={8} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Pagination } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Pagination total={8} />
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
    <uf-pagination [total]="8" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Pagination } from "@butterui/astro";
---

<Pagination total={8} />
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Pagination } from "@butterui/react";

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Pagination total={5} size="xs" href="#{page}" />
      <Pagination total={5} size="lg" href="#{page}" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Pagination } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-col gap-4">
    <Pagination :total="5" size="xs" href="#{page}" />
    <Pagination :total="5" size="lg" href="#{page}" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Pagination } from "@butterui/svelte";
</script>

<div class="flex flex-col gap-4">
  <Pagination total={5} size="xs" href={"#{page}"} />
  <Pagination total={5} size="lg" href={"#{page}"} />
</div>
```

**Solid**

```tsx
import { Pagination } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex flex-col gap-4">
      <Pagination total={5} size="xs" href="#{page}" />
      <Pagination total={5} size="lg" href="#{page}" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Pagination } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex flex-col gap-4">
      <Pagination total={5} size="xs" href="#{page}" />
      <Pagination total={5} size="lg" href="#{page}" />
    </div>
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
    <div class="flex flex-col gap-4">
      <uf-pagination [total]="5" size="xs" href="#{page}" />
      <uf-pagination [total]="5" size="lg" href="#{page}" />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Pagination } from "@butterui/astro";
---

<div class="flex flex-col gap-4">
  <Pagination total={5} size="xs" href="#{page}" />
  <Pagination total={5} size="lg" href="#{page}" />
</div>
```

:::

`PaginationLink`, `PaginationPrevious`, `PaginationNext` and `PaginationEllipsis` are the pieces Pagination renders, exported for building a custom pager. The Astro version's page buttons dispatch a `pagechange` event on the nav, with `{ page }`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size`, `data-icon-only` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="pagination"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Pagination

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `total` * | `number` | — | The number of pages. |
| `siblings` | `number` | `1` | How many pages show on each side of the current one before an ellipsis. |
| `href` | `string` | — | Links each page: `{page}` is replaced by its number. Without it, pages are buttons that set `page`. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |
| `label` | `string` | `"Pagination"` | Names the navigation landmark for screen readers. |

\* Required.

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `page` | `number` | `onPageChange` | The current page, counted from 1. |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"pagination"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-pagination>`

### PaginationEllipsis

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |
| `label` | `string` | `"More pages"` | Read by screen readers in place of the skipped pages. |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"pagination-ellipsis"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-pagination-ellipsis>`

### PaginationLink

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Renders an anchor when set, a button otherwise (matches Button). |
| `isActive` | `boolean` | `false` | Marks the current page: outlined, with `aria-current="page"`. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |
| `iconOnly` | `boolean` | `true` | Square link sized for a single icon or page number (matches Button's iconOnly). |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"pagination-link"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-icon-only` | present or absent | Present when `iconOnly` is true, as it is by default. |

Angular selector: `<uf-pagination-link>`

### PaginationNext

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Renders an anchor when set, a button otherwise (matches Button). |
| `disabled` | `boolean` | `false` | There is no next page: a button is disabled, and a link loses its href and leaves the tab order. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"pagination-next"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-pagination-next>`

### PaginationPrevious

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Renders an anchor when set, a button otherwise (matches Button). |
| `disabled` | `boolean` | `false` | There is no previous page: a button is disabled, and a link loses its href and leaves the tab order. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"pagination-previous"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-pagination-previous>`
