---
title: Rating
description: "A read-only star rating, including partial stars."
---

Fractional values fill part of a star. Screen readers announce the `label`, or “Rated 3.5 out of 5”.

::example{name="rating/usage"}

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

## Code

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

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `number` | — | Rating value; fractions render partially filled stars (e.g. 4.5). |
| `max` | `number` | `5` | The number of stars. |
| `label` | `string` | — | Custom accessible label. Defaults to "Rated {value} out of {max}". |

\* Required.

Takes no children.

Angular selector: `<uf-rating>`
