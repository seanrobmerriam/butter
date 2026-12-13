---
title: Spinner
description: "An animated indicator for work in progress."
---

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
      <Spinner size="lg" label="Saving" />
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
  <Spinner size="lg" label="Saving" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Spinner } from "@butterui/svelte";
</script>

<Spinner />
<Spinner size="lg" label="Saving" />
```

**Solid**

```tsx
import { Spinner } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Spinner />
      <Spinner size="lg" label="Saving" />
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
      <Spinner size="lg" label="Saving" />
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
    <uf-spinner size="lg" label="Saving" />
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
<Spinner size="lg" label="Saving" />
```

:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | The component's size. |
| `label` | `string` | `"Loading"` | Accessible loading announcement for screen readers |
| `color` | `string` | — | The icon's color, as any CSS color. |

Takes no children.

Angular selector: `<uf-spinner>`
