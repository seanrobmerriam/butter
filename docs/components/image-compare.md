---
title: Image Compare
description: "Compares two images with a draggable divider."
---

::example{name="image-compare/usage"}

Two images with a handle between them: drag anywhere, or move the focused handle with the arrows (Shift for bigger steps).

## Import

:::frameworks

**React**

```ts
import { ImageCompare } from "@butterui/react";
```

**Vue**

```ts
import { ImageCompare } from "@butterui/vue";
```

**Svelte**

```ts
import { ImageCompare } from "@butterui/svelte";
```

**Solid**

```ts
import { ImageCompare } from "@butterui/solid";
```

**Qwik**

```ts
import { ImageCompare } from "@butterui/qwik";
```

**Angular**

```ts
import { ImageCompare } from "@butterui/angular";
```

**Astro**

```ts
import { ImageCompare } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { ImageCompare } from "@butterui/react";

export function Example() {
  return (
    <ImageCompare
      before="/examples/kitchen-before.svg"
      after="/examples/kitchen-after.svg"
      beforeAlt="Kitchen before the remodel"
      afterAlt="Kitchen after the remodel"
      defaultPosition={40}
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { ImageCompare } from "@butterui/vue";
</script>

<template>
  <ImageCompare
    before="/examples/kitchen-before.svg"
    after="/examples/kitchen-after.svg"
    beforeAlt="Kitchen before the remodel"
    afterAlt="Kitchen after the remodel"
    :defaultPosition="40"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { ImageCompare } from "@butterui/svelte";
</script>

<ImageCompare
  before="/examples/kitchen-before.svg"
  after="/examples/kitchen-after.svg"
  beforeAlt="Kitchen before the remodel"
  afterAlt="Kitchen after the remodel"
  defaultPosition={40}
/>
```

**Solid**

```tsx
import { ImageCompare } from "@butterui/solid";

export function Example() {
  return (
    <ImageCompare
      before="/examples/kitchen-before.svg"
      after="/examples/kitchen-after.svg"
      beforeAlt="Kitchen before the remodel"
      afterAlt="Kitchen after the remodel"
      defaultPosition={40}
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { ImageCompare } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <ImageCompare
      before="/examples/kitchen-before.svg"
      after="/examples/kitchen-after.svg"
      beforeAlt="Kitchen before the remodel"
      afterAlt="Kitchen after the remodel"
      defaultPosition={40}
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { ImageCompare } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [ImageCompare],
  template: `
    <uf-image-compare
      before="/examples/kitchen-before.svg"
      after="/examples/kitchen-after.svg"
      beforeAlt="Kitchen before the remodel"
      afterAlt="Kitchen after the remodel"
      [defaultPosition]="40"
    />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { ImageCompare } from "@butterui/astro";
---

<ImageCompare
  before="/examples/kitchen-before.svg"
  after="/examples/kitchen-after.svg"
  beforeAlt="Kitchen before the remodel"
  afterAlt="Kitchen after the remodel"
  defaultPosition={40}
/>
```

:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `before` * | `string` | — | Image shown on the left of the handle |
| `after` * | `string` | — | Image shown on the right of the handle |
| `beforeAlt` | `string` | `"Before"` | Alternative text for the `before` image. |
| `afterAlt` | `string` | `"After"` | Alternative text for the `after` image. |
| `defaultPosition` | `number` | `50` | Initial handle position, 0–100 |

\* Required.

Takes no children.

Angular selector: `<uf-image-compare>`
