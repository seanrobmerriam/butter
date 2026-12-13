---
title: Badge
description: "A small label for a status, count or category."
---

Pick a `variant`; pass `href` to render the badge as a link.

::example{name="badge/usage"}

## Import

:::frameworks

**React**

```ts
import { Badge } from "@butterui/react";
```

**Vue**

```ts
import { Badge } from "@butterui/vue";
```

**Svelte**

```ts
import { Badge } from "@butterui/svelte";
```

**Solid**

```ts
import { Badge } from "@butterui/solid";
```

**Qwik**

```ts
import { Badge } from "@butterui/qwik";
```

**Angular**

```ts
import { Badge } from "@butterui/angular";
```

**Astro**

```ts
import { Badge } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Badge } from "@butterui/react";

export function Example() {
  return (
    <>
      <Badge>New</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="outline" href="/changelog">v2.0</Badge>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Badge } from "@butterui/vue";
</script>

<template>
  <Badge>New</Badge>
  <Badge variant="success">Paid</Badge>
  <Badge variant="outline" href="/changelog">v2.0</Badge>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Badge } from "@butterui/svelte";
</script>

<Badge>New</Badge>
<Badge variant="success">Paid</Badge>
<Badge variant="outline" href="/changelog">v2.0</Badge>
```

**Solid**

```tsx
import { Badge } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Badge>New</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="outline" href="/changelog">v2.0</Badge>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Badge } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Badge>New</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="outline" href="/changelog">v2.0</Badge>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Badge } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Badge],
  template: `
    <uf-badge>New</uf-badge>
    <uf-badge variant="success">Paid</uf-badge>
    <uf-badge variant="outline" href="/changelog">v2.0</uf-badge>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Badge } from "@butterui/astro";
---

<Badge>New</Badge>
<Badge variant="success">Paid</Badge>
<Badge variant="outline" href="/changelog">v2.0</Badge>
```

:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "secondary" \| "outline"` | `"default"` | The visual style. |
| `href` | `string` | — | Renders the badge as a link. |

Angular selector: `<uf-badge>`
