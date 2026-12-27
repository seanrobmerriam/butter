---
title: Aspect Ratio
description: "Keeps its content at a fixed width-to-height ratio as it resizes."
---

## Usage

`ratio` is width divided by height, as a number such as `4 / 3` or a CSS ratio string such as `"4 / 3"`. It defaults to `"16 / 9"`. Fill it with a child that has `size-full`, plus `object-cover` for an image. Content is clipped to the box, so a rounded class on the AspectRatio rounds the image too.

::example{name="aspect-ratio/usage"}

## Square

A `ratio` of `1` makes a square, such as for a thumbnail or a cover.

::example{name="aspect-ratio/square"}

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

## Usage code

:::frameworks

**React**

```tsx
import { AspectRatio } from "@butterui/react";

export function Example() {
  return (
    <div className="w-full max-w-xs">
      <AspectRatio ratio={4 / 3} className="rounded-lg">
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          className="size-full object-cover"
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
    <AspectRatio :ratio="4 / 3" class="rounded-lg">
      <img
        src="/examples/mountain-lake.svg"
        alt="A mountain lake at dawn"
        class="size-full object-cover"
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
  <AspectRatio ratio={4 / 3} class="rounded-lg">
    <img
      src="/examples/mountain-lake.svg"
      alt="A mountain lake at dawn"
      class="size-full object-cover"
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
      <AspectRatio ratio={4 / 3} class="rounded-lg">
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          class="size-full object-cover"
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
      <AspectRatio ratio={4 / 3} class="rounded-lg">
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          class="size-full object-cover"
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
      <uf-aspect-ratio [ratio]="4 / 3" class="rounded-lg">
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          class="size-full object-cover"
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
  <AspectRatio ratio={4 / 3} class="rounded-lg">
    <img
      src="/examples/mountain-lake.svg"
      alt="A mountain lake at dawn"
      class="size-full object-cover"
    />
  </AspectRatio>
</div>
```

:::

## Square code

:::frameworks

**React**

```tsx
import { AspectRatio } from "@butterui/react";

export function Example() {
  return (
    <div className="w-full max-w-40">
      <AspectRatio ratio={1} className="rounded-lg">
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          className="size-full object-cover"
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
  <div class="w-full max-w-40">
    <AspectRatio :ratio="1" class="rounded-lg">
      <img
        src="/examples/mountain-lake.svg"
        alt="A mountain lake at dawn"
        class="size-full object-cover"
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

<div class="w-full max-w-40">
  <AspectRatio ratio={1} class="rounded-lg">
    <img
      src="/examples/mountain-lake.svg"
      alt="A mountain lake at dawn"
      class="size-full object-cover"
    />
  </AspectRatio>
</div>
```

**Solid**

```tsx
import { AspectRatio } from "@butterui/solid";

export function Example() {
  return (
    <div class="w-full max-w-40">
      <AspectRatio ratio={1} class="rounded-lg">
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          class="size-full object-cover"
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
    <div class="w-full max-w-40">
      <AspectRatio ratio={1} class="rounded-lg">
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          class="size-full object-cover"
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
    <div class="w-full max-w-40">
      <uf-aspect-ratio [ratio]="1" class="rounded-lg">
        <img
          src="/examples/mountain-lake.svg"
          alt="A mountain lake at dawn"
          class="size-full object-cover"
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

<div class="w-full max-w-40">
  <AspectRatio ratio={1} class="rounded-lg">
    <img
      src="/examples/mountain-lake.svg"
      alt="A mountain lake at dawn"
      class="size-full object-cover"
    />
  </AspectRatio>
</div>
```

:::

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="aspect-ratio"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `number \| string` | `"16 / 9"` | Width divided by height: a number such as `4 / 3`, or a CSS ratio string such as `"4 / 3"`. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"aspect-ratio"` | Names the part, on its root element. |

Angular selector: `<uf-aspect-ratio>`
