---
title: Separator
description: "A thin line that separates content, horizontally or vertically."
---

Separators are `decorative` by default; set it to `false` when the division carries meaning, so assistive tech announces it.

::example{name="separator/usage"}

## Import

:::frameworks

**React**

```ts
import { Separator } from "@butterui/react";
```

**Vue**

```ts
import { Separator } from "@butterui/vue";
```

**Svelte**

```ts
import { Separator } from "@butterui/svelte";
```

**Solid**

```ts
import { Separator } from "@butterui/solid";
```

**Qwik**

```ts
import { Separator } from "@butterui/qwik";
```

**Angular**

```ts
import { Separator } from "@butterui/angular";
```

**Astro**

```ts
import { Separator } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Separator } from "@butterui/react";

export function Example() {
  return (
    <div>
      <p>Butter UI</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Blog</span>
      </div>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Separator } from "@butterui/vue";
</script>

<template>
  <div>
    <p>Butter UI</p>
    <Separator class="my-4" />
    <div class="flex h-5 items-center gap-4">
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Blog</span>
    </div>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Separator } from "@butterui/svelte";
</script>

<div>
  <p>Butter UI</p>
  <Separator class="my-4" />
  <div class="flex h-5 items-center gap-4">
    <span>Docs</span>
    <Separator orientation="vertical" />
    <span>Blog</span>
  </div>
</div>
```

**Solid**

```tsx
import { Separator } from "@butterui/solid";

export function Example() {
  return (
    <div>
      <p>Butter UI</p>
      <Separator class="my-4" />
      <div class="flex h-5 items-center gap-4">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Blog</span>
      </div>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Separator } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div>
      <p>Butter UI</p>
      <Separator class="my-4" />
      <div class="flex h-5 items-center gap-4">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Blog</span>
      </div>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Separator } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Separator],
  template: `
    <div>
      <p>Butter UI</p>
      <uf-separator class="my-4" />
      <div class="flex h-5 items-center gap-4">
        <span>Docs</span>
        <uf-separator orientation="vertical" />
        <span>Blog</span>
      </div>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Separator } from "@butterui/astro";
---

<div>
  <p>Butter UI</p>
  <Separator class="my-4" />
  <div class="flex h-5 items-center gap-4">
    <span>Docs</span>
    <Separator orientation="vertical" />
    <span>Blog</span>
  </div>
</div>
```

:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the component is laid out in. |
| `decorative` | `boolean` | `true` | A purely visual separator, hidden from assistive technology. |

Takes no children.

Angular selector: `<uf-separator>`
