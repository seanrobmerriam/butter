---
title: Spinner
description: "An animated indicator for work in progress."
---

`size` takes the same names as Icon (`xs` to `2xl`) or a number of pixels, and defaults to `lg` (24 px). The spinner uses the text colour unless you set `color`. `label` is read out to screen readers but not shown, and `class` and `style` go to the spinning icon.

::example{name="spinner/usage"}

## Import

:::frameworks

**React**

```ts
import { Spinner } from "@butterui/react";
```

**Vue**

```ts
import { Spinner } from "@butterui/vue";
```

**Svelte**

```ts
import { Spinner } from "@butterui/svelte";
```

**Solid**

```ts
import { Spinner } from "@butterui/solid";
```

**Qwik**

```ts
import { Spinner } from "@butterui/qwik";
```

**Angular**

```ts
import { Spinner } from "@butterui/angular";
```

**Astro**

```ts
import { Spinner } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Spinner } from "@butterui/react";

export function Example() {
  return (
    <>
      <Spinner />
      <Spinner size="2xl" label="Saving" color="tomato" />
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Spinner } from "@butterui/vue";
</script>

<template>
  <Spinner />
  <Spinner size="2xl" label="Saving" color="tomato" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Spinner } from "@butterui/svelte";
</script>

<Spinner />
<Spinner size="2xl" label="Saving" color="tomato" />
```

**Solid**

```tsx
import { Spinner } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Spinner />
      <Spinner size="2xl" label="Saving" color="tomato" />
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Spinner } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Spinner />
      <Spinner size="2xl" label="Saving" color="tomato" />
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Spinner } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Spinner],
  template: `
    <uf-spinner />
    <uf-spinner size="2xl" label="Saving" color="tomato" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Spinner } from "@butterui/astro";
---

<Spinner />
<Spinner size="2xl" label="Saving" color="tomato" />
```

:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `HugeIconSize \| number` | `"lg"` | A named size, as on Icon, or a number of pixels. |
| `label` | `string` | `"Loading"` | Read out to screen readers, not shown. |
| `color` | `string` | — | A CSS colour for the spinner. Without one, it uses the text colour. |

Takes no children.

Angular selector: `<uf-spinner>`
