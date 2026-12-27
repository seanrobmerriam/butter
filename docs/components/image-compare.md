---
title: Image Compare
description: "Compares two images with a draggable divider."
---

::example{name="image-compare/usage"}

Two images with a handle between them (the `position` model, 0–100): drag anywhere, or move the focused handle with the arrows (Shift for bigger steps), Page Up and Page Down, Home and End. The images keep their places right to left, as a picture would.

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
      beforeLabel="Before"
      afterLabel="After"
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
    beforeLabel="Before"
    afterLabel="After"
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
  beforeLabel="Before"
  afterLabel="After"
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
      beforeLabel="Before"
      afterLabel="After"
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
      beforeLabel="Before"
      afterLabel="After"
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
      beforeLabel="Before"
      afterLabel="After"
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
  beforeLabel="Before"
  afterLabel="After"
  defaultPosition={40}
/>
```

:::

Drag anywhere over the images, or focus the handle and use the arrows (Shift for steps of 10), Page Up and Page Down, Home and End. Bind the `position` model (0 to 100) to read or set the divider; `label` names the handle for screen readers. In Astro, where there is no `v-model`, the root dispatches a `positionchange` DOM event with `{ position }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="image-compare"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `before` * | `string` | — | Image shown on the left of the handle |
| `after` * | `string` | — | Image shown on the right of the handle |
| `beforeAlt` | `string` | `"Before"` | Alternative text for the `before` image. |
| `afterAlt` | `string` | `"After"` | Alternative text for the `after` image. |
| `beforeLabel` | `string` | — | A caption over the before image's corner, such as "Before". |
| `afterLabel` | `string` | — | A caption over the after image's corner, such as "After". |
| `defaultPosition` | `number` | `50` | Initial handle position, 0–100, when the `position` model isn't bound |
| `label` | `string` | `"Compare images"` | The handle's accessible name. |

\* Required.

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `position` | `number` | `onPositionChange` | Where the divider sits, from 0 (all after) to 100 (all before). |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"image-compare"` | Names the part, on its root element. |

Inside it:

- `[data-slot="image-compare-handle"]`: The draggable handle.

Angular selector: `<uf-image-compare>`
