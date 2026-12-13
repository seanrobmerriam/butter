---
title: Aspect Ratio
description: "Keeps its content at a fixed width-to-height ratio as it resizes."
---

`ratio` is width divided by height; it defaults to 16 / 9.

::example{name="aspect-ratio/usage"}

## Import

:::frameworks

**React**

```ts
import { AspectRatio } from "@butterui/react";
```

**Vue**

```ts
import { AspectRatio } from "@butterui/vue";
```

**Svelte**

```ts
import { AspectRatio } from "@butterui/svelte";
```

**Solid**

```ts
import { AspectRatio } from "@butterui/solid";
```

**Qwik**

```ts
import { AspectRatio } from "@butterui/qwik";
```

**Angular**

```ts
import { AspectRatio } from "@butterui/angular";
```

**Astro**

```ts
import { AspectRatio } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { AspectRatio } from "@butterui/react";

export function Example() {
  return (
    <div className="w-full max-w-xs">
      <AspectRatio ratio={4 / 3}>
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          className="size-full rounded-lg object-cover"
        />
      </AspectRatio>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { AspectRatio } from "@butterui/vue";
</script>

<template>
  <div class="w-full max-w-xs">
    <AspectRatio :ratio="4 / 3">
      <img
        src="/examples/mountain-lake.svg"
        alt="A mountain lake at dawn"
        class="size-full rounded-lg object-cover"
      />
    </AspectRatio>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { AspectRatio } from "@butterui/svelte";
</script>

<div class="w-full max-w-xs">
  <AspectRatio ratio={4 / 3}>
    <img
      src="/examples/mountain-lake.svg"
      alt="A mountain lake at dawn"
      class="size-full rounded-lg object-cover"
    />
  </AspectRatio>
</div>
```

**Solid**

```tsx
import { AspectRatio } from "@butterui/solid";

export function Example() {
  return (
    <div class="w-full max-w-xs">
      <AspectRatio ratio={4 / 3}>
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          class="size-full rounded-lg object-cover"
        />
      </AspectRatio>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { AspectRatio } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="w-full max-w-xs">
      <AspectRatio ratio={4 / 3}>
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          class="size-full rounded-lg object-cover"
        />
      </AspectRatio>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { AspectRatio } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [AspectRatio],
  template: `
    <div class="w-full max-w-xs">
      <uf-aspect-ratio [ratio]="4 / 3">
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          class="size-full rounded-lg object-cover"
        />
      </uf-aspect-ratio>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { AspectRatio } from "@butterui/astro";
---

<div class="w-full max-w-xs">
  <AspectRatio ratio={4 / 3}>
    <img
      src="/examples/mountain-lake.svg"
      alt="A mountain lake at dawn"
      class="size-full rounded-lg object-cover"
    />
  </AspectRatio>
</div>
```

:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `number` | `1.7777777777777777` | Width divided by height (default 16 / 9). |

Angular selector: `<uf-aspect-ratio>`
