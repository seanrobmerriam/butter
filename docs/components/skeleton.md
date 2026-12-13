---
title: Skeleton
description: "A pulsing placeholder shown while content loads."
---

Size and shape it with classes.

::example{name="skeleton/usage"}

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

## Code

:::frameworks

**React**

```tsx
import { Skeleton } from "@butterui/react";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-32" />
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
  <div class="flex items-center gap-4">
    <Skeleton class="size-12 rounded-full" />
    <div class="space-y-2">
      <Skeleton class="h-4 w-48" />
      <Skeleton class="h-4 w-32" />
    </div>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Skeleton } from "@butterui/svelte";
</script>

<div class="flex items-center gap-4">
  <Skeleton class="size-12 rounded-full" />
  <div class="space-y-2">
    <Skeleton class="h-4 w-48" />
    <Skeleton class="h-4 w-32" />
  </div>
</div>
```

**Solid**

```tsx
import { Skeleton } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex items-center gap-4">
      <Skeleton class="size-12 rounded-full" />
      <div class="space-y-2">
        <Skeleton class="h-4 w-48" />
        <Skeleton class="h-4 w-32" />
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
    <div class="flex items-center gap-4">
      <Skeleton class="size-12 rounded-full" />
      <div class="space-y-2">
        <Skeleton class="h-4 w-48" />
        <Skeleton class="h-4 w-32" />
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
    <div class="flex items-center gap-4">
      <uf-skeleton class="size-12 rounded-full" />
      <div class="space-y-2">
        <uf-skeleton class="h-4 w-48" />
        <uf-skeleton class="h-4 w-32" />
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

<div class="flex items-center gap-4">
  <Skeleton class="size-12 rounded-full" />
  <div class="space-y-2">
    <Skeleton class="h-4 w-48" />
    <Skeleton class="h-4 w-32" />
  </div>
</div>
```

:::

## API reference

Takes no children.

Angular selector: `<uf-skeleton>`
