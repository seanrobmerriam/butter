---
title: Progress
description: "Shows how far a task has progressed."
---

::example{name="progress/usage"}

## Import

:::frameworks

**React**

```ts
import { Progress } from "@butterui/react";
```

**Vue**

```ts
import { Progress } from "@butterui/vue";
```

**Svelte**

```ts
import { Progress } from "@butterui/svelte";
```

**Solid**

```ts
import { Progress } from "@butterui/solid";
```

**Qwik**

```ts
import { Progress } from "@butterui/qwik";
```

**Angular**

```ts
import { Progress } from "@butterui/angular";
```

**Astro**

```ts
import { Progress } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Progress } from "@butterui/react";

export function Example() {
  return (
    <Progress value={60} aria-label="Upload progress" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Progress } from "@butterui/vue";
</script>

<template>
  <Progress :value="60" aria-label="Upload progress" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Progress } from "@butterui/svelte";
</script>

<Progress value={60} aria-label="Upload progress" />
```

**Solid**

```tsx
import { Progress } from "@butterui/solid";

export function Example() {
  return (
    <Progress value={60} aria-label="Upload progress" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Progress } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Progress value={60} aria-label="Upload progress" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Progress } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Progress],
  template: `
    <uf-progress [value]="60" [ufAttributes]="{ 'aria-label': 'Upload progress' }" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Progress } from "@butterui/astro";
---

<Progress value={60} aria-label="Upload progress" />
```

:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `0` | How much is complete, from 0 to `max`. |
| `max` | `number` | `100` | The value that means complete. |

Takes no children.

Angular selector: `<uf-progress>`
