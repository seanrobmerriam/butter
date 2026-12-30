---
title: Skeleton
description: "A pulsing placeholder shown while content loads."
---

## Usage

Skeleton is an inline-block `<span>`, so it fits inside a paragraph or a button. Stack lines in a flex column. `shape` is `rect` (the default), `circle` or `text`. A `circle` is 40 px wide unless a class sizes it, and a `text` line is one line high and as wide as its container. A `rect` has no size of its own.

::example{name="skeleton/usage"}

## Card placeholder

Classes you pass win over the shape's own size and rounding.

::example{name="skeleton/card-placeholder"}

## Import

:::frameworks

**React**

```ts
import { Skeleton } from "@butterui/react";
```

**Vue**

```ts
import { Skeleton } from "@butterui/vue";
```

**Svelte**

```ts
import { Skeleton } from "@butterui/svelte";
```

**Solid**

```ts
import { Skeleton } from "@butterui/solid";
```

**Qwik**

```ts
import { Skeleton } from "@butterui/qwik";
```

**Angular**

```ts
import { Skeleton } from "@butterui/angular";
```

**Astro**

```ts
import { Skeleton } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Skeleton } from "@butterui/react";

export function Example() {
  return (
    <div className="flex w-full max-w-xs items-center gap-4">
      <Skeleton shape="circle" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton shape="text" />
        <Skeleton shape="text" className="w-2/3" />
      </div>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Skeleton } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-xs items-center gap-4">
    <Skeleton shape="circle" />
    <div class="flex flex-1 flex-col gap-2">
      <Skeleton shape="text" />
      <Skeleton shape="text" class="w-2/3" />
    </div>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Skeleton } from "@butterui/svelte";
</script>

<div class="flex w-full max-w-xs items-center gap-4">
  <Skeleton shape="circle" />
  <div class="flex flex-1 flex-col gap-2">
    <Skeleton shape="text" />
    <Skeleton shape="text" class="w-2/3" />
  </div>
</div>
```

**Solid**

```tsx
import { Skeleton } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full max-w-xs items-center gap-4">
      <Skeleton shape="circle" />
      <div class="flex flex-1 flex-col gap-2">
        <Skeleton shape="text" />
        <Skeleton shape="text" class="w-2/3" />
      </div>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Skeleton } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-xs items-center gap-4">
      <Skeleton shape="circle" />
      <div class="flex flex-1 flex-col gap-2">
        <Skeleton shape="text" />
        <Skeleton shape="text" class="w-2/3" />
      </div>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Skeleton } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Skeleton],
  template: `
    <div class="flex w-full max-w-xs items-center gap-4">
      <uf-skeleton shape="circle" />
      <div class="flex flex-1 flex-col gap-2">
        <uf-skeleton shape="text" />
        <uf-skeleton shape="text" class="w-2/3" />
      </div>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Skeleton } from "@butterui/astro";
---

<div class="flex w-full max-w-xs items-center gap-4">
  <Skeleton shape="circle" />
  <div class="flex flex-1 flex-col gap-2">
    <Skeleton shape="text" />
    <Skeleton shape="text" class="w-2/3" />
  </div>
</div>
```

:::

## Card placeholder code

:::frameworks

**React**

```tsx
import { Skeleton } from "@butterui/react";

export function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 rounded-lg border border-border p-4">
      <Skeleton className="h-32 w-full" />
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" className="size-8" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton shape="text" className="w-1/2" />
          <Skeleton shape="text" className="w-1/3" />
        </div>
      </div>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Skeleton } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-3 rounded-lg border border-border p-4">
    <Skeleton class="h-32 w-full" />
    <div class="flex items-center gap-3">
      <Skeleton shape="circle" class="size-8" />
      <div class="flex flex-1 flex-col gap-2">
        <Skeleton shape="text" class="w-1/2" />
        <Skeleton shape="text" class="w-1/3" />
      </div>
    </div>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Skeleton } from "@butterui/svelte";
</script>

<div class="flex w-full max-w-xs flex-col gap-3 rounded-lg border border-border p-4">
  <Skeleton class="h-32 w-full" />
  <div class="flex items-center gap-3">
    <Skeleton shape="circle" class="size-8" />
    <div class="flex flex-1 flex-col gap-2">
      <Skeleton shape="text" class="w-1/2" />
      <Skeleton shape="text" class="w-1/3" />
    </div>
  </div>
</div>
```

**Solid**

```tsx
import { Skeleton } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full max-w-xs flex-col gap-3 rounded-lg border border-border p-4">
      <Skeleton class="h-32 w-full" />
      <div class="flex items-center gap-3">
        <Skeleton shape="circle" class="size-8" />
        <div class="flex flex-1 flex-col gap-2">
          <Skeleton shape="text" class="w-1/2" />
          <Skeleton shape="text" class="w-1/3" />
        </div>
      </div>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Skeleton } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-xs flex-col gap-3 rounded-lg border border-border p-4">
      <Skeleton class="h-32 w-full" />
      <div class="flex items-center gap-3">
        <Skeleton shape="circle" class="size-8" />
        <div class="flex flex-1 flex-col gap-2">
          <Skeleton shape="text" class="w-1/2" />
          <Skeleton shape="text" class="w-1/3" />
        </div>
      </div>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Skeleton } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Skeleton],
  template: `
    <div class="flex w-full max-w-xs flex-col gap-3 rounded-lg border border-border p-4">
      <uf-skeleton class="h-32 w-full" />
      <div class="flex items-center gap-3">
        <uf-skeleton shape="circle" class="size-8" />
        <div class="flex flex-1 flex-col gap-2">
          <uf-skeleton shape="text" class="w-1/2" />
          <uf-skeleton shape="text" class="w-1/3" />
        </div>
      </div>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Skeleton } from "@butterui/astro";
---

<div class="flex w-full max-w-xs flex-col gap-3 rounded-lg border border-border p-4">
  <Skeleton class="h-32 w-full" />
  <div class="flex items-center gap-3">
    <Skeleton shape="circle" class="size-8" />
    <div class="flex flex-1 flex-col gap-2">
      <Skeleton shape="text" class="w-1/2" />
      <Skeleton shape="text" class="w-1/3" />
    </div>
  </div>
</div>
```

:::

## Accessibility

Skeletons are hidden from screen readers. Put `aria-busy="true"` on the region that is loading, and remove it once the content arrives, so assistive technology knows to wait for it.

The pulse stops for users who turn on reduced motion.

## Styling

Each part has a `data-slot`, and this component also sets `data-shape`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="skeleton"][data-shape="circle"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `"text" \| "rect" \| "circle"` | `"rect"` | `rect` has no size of its own, so give it one with classes. `circle` is round and 40 px wide unless a class sizes it. `text` is one line high and as wide as its container. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"skeleton"` | Names the part, on its root element. |
| `data-shape` | `"text" \| "rect" \| "circle"` | The `shape` prop. |

Angular selector: `<uf-skeleton>`
