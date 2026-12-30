---
title: Rating
description: "A read-only star rating, including partial stars."
---

## Usage

Fractional values fill part of a star. Screen readers announce the `label`, or “Rated 3.5 out of 5”.

::example{name="rating/usage"}

## Sizes

`size` is `xs`, `sm`, `default`, `lg` or `xl`. `max` sets the number of stars.

::example{name="rating/sizes"}

A read-only star rating. A partial star fills from the start side, so right to left in RTL pages.

## Import

:::frameworks

**React**

```ts
import { Rating } from "@butterui/react";
```

**Vue**

```ts
import { Rating } from "@butterui/vue";
```

**Svelte**

```ts
import { Rating } from "@butterui/svelte";
```

**Solid**

```ts
import { Rating } from "@butterui/solid";
```

**Qwik**

```ts
import { Rating } from "@butterui/qwik";
```

**Angular**

```ts
import { Rating } from "@butterui/angular";
```

**Astro**

```ts
import { Rating } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Rating } from "@butterui/react";

export function Example() {
  return (
    <Rating value={3.5} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Rating } from "@butterui/vue";
</script>

<template>
  <Rating :value="3.5" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Rating } from "@butterui/svelte";
</script>

<Rating value={3.5} />
```

**Solid**

```tsx
import { Rating } from "@butterui/solid";

export function Example() {
  return (
    <Rating value={3.5} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Rating } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Rating value={3.5} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Rating } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Rating],
  template: `
    <uf-rating [value]="3.5" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Rating } from "@butterui/astro";
---

<Rating value={3.5} />
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Rating } from "@butterui/react";

export function Example() {
  return (
    <div className="flex flex-col items-center gap-3">
      <Rating value={4} size="xs" />
      <Rating value={4} />
      <Rating value={7.5} max={10} size="xl" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Rating } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <Rating :value="4" size="xs" />
    <Rating :value="4" />
    <Rating :value="7.5" :max="10" size="xl" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Rating } from "@butterui/svelte";
</script>

<div class="flex flex-col items-center gap-3">
  <Rating value={4} size="xs" />
  <Rating value={4} />
  <Rating value={7.5} max={10} size="xl" />
</div>
```

**Solid**

```tsx
import { Rating } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex flex-col items-center gap-3">
      <Rating value={4} size="xs" />
      <Rating value={4} />
      <Rating value={7.5} max={10} size="xl" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Rating } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex flex-col items-center gap-3">
      <Rating value={4} size="xs" />
      <Rating value={4} />
      <Rating value={7.5} max={10} size="xl" />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Rating } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Rating],
  template: `
    <div class="flex flex-col items-center gap-3">
      <uf-rating [value]="4" size="xs" />
      <uf-rating [value]="4" />
      <uf-rating [value]="7.5" [max]="10" size="xl" />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Rating } from "@butterui/astro";
---

<div class="flex flex-col items-center gap-3">
  <Rating value={4} size="xs" />
  <Rating value={4} />
  <Rating value={7.5} max={10} size="xl" />
</div>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="rating"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `number` | — | Rating value; fractions render partially filled stars (e.g. 4.5). |
| `max` | `number` | `5` | The number of stars. |
| `label` | `string` | — | Custom accessible label. Defaults to "Rated {value} out of {max}". |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |

\* Required.

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"rating"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-rating>`
