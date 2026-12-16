---
title: Scroll Area
description: "A scrollable region with thin, styled scrollbars."
---

::example{name="scroll-area/usage"}

## Import

:::frameworks

**React**

```ts
import { ScrollArea } from "@butterui/react";
```

**Vue**

```ts
import { ScrollArea } from "@butterui/vue";
```

**Svelte**

```ts
import { ScrollArea } from "@butterui/svelte";
```

**Solid**

```ts
import { ScrollArea } from "@butterui/solid";
```

**Qwik**

```ts
import { ScrollArea } from "@butterui/qwik";
```

**Angular**

```ts
import { ScrollArea } from "@butterui/angular";
```

**Astro**

```ts
import { ScrollArea } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { ScrollArea } from "@butterui/react";

export function Example() {
  return (
    <ScrollArea className="h-48 w-56 rounded-md border p-4">
      <p>
        Long content scrolls inside the area while the page stays put. Add as much as you need; the scrollbar appears when it overflows.
      </p>
    </ScrollArea>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { ScrollArea } from "@butterui/vue";
</script>

<template>
  <ScrollArea class="h-48 w-56 rounded-md border p-4">
    <p>
      Long content scrolls inside the area while the page stays put. Add as much as you need; the scrollbar appears when it overflows.
    </p>
  </ScrollArea>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { ScrollArea } from "@butterui/svelte";
</script>

<ScrollArea class="h-48 w-56 rounded-md border p-4">
  <p>
    Long content scrolls inside the area while the page stays put. Add as much as you need; the scrollbar appears when it overflows.
  </p>
</ScrollArea>
```

**Solid**

```tsx
import { ScrollArea } from "@butterui/solid";

export function Example() {
  return (
    <ScrollArea class="h-48 w-56 rounded-md border p-4">
      <p>
        Long content scrolls inside the area while the page stays put. Add as much as you need; the scrollbar appears when it overflows.
      </p>
    </ScrollArea>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { ScrollArea } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <ScrollArea class="h-48 w-56 rounded-md border p-4">
      <p>
        Long content scrolls inside the area while the page stays put. Add as much as you need; the scrollbar appears when it overflows.
      </p>
    </ScrollArea>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { ScrollArea } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [ScrollArea],
  template: `
    <uf-scroll-area class="h-48 w-56 rounded-md border p-4">
      <p>
        Long content scrolls inside the area while the page stays put. Add as much as you need; the scrollbar appears when it overflows.
      </p>
    </uf-scroll-area>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { ScrollArea } from "@butterui/astro";
---

<ScrollArea class="h-48 w-56 rounded-md border p-4">
  <p>
    Long content scrolls inside the area while the page stays put. Add as much as you need; the scrollbar appears when it overflows.
  </p>
</ScrollArea>
```

:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical" \| "both"` | `"vertical"` | The direction the content scrolls. |

Angular selector: `<uf-scroll-area>`
