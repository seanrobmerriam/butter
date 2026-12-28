---
title: Scroll Area
description: "A scrollable region with thin, styled scrollbars."
---

## Usage

Give the area a height (or width). Its content scrolls inside it while the page stays put. `label` names it for screen readers.

::example{name="scroll-area/usage"}

## Horizontal

`orientation` can be `vertical`, `horizontal` or `both`.

::example{name="scroll-area/horizontal"}

A scrollable region with thin scrollbars. It takes keyboard focus, so keyboard users can scroll it with the arrow keys in every browser (Safari doesn't make scrollable regions focusable itself).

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

## Usage code

:::frameworks

**React**

```tsx
import { ScrollArea } from "@butterui/react";

export function Example() {
  return (
    <ScrollArea className="h-56 w-48 rounded-md border px-4" label="Releases">
      <ul>
        <li className="border-b py-2 text-sm last:border-0">v1.12.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.11.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.10.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.9.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.8.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.7.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.6.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.5.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.4.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.3.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.2.0</li>
        <li className="border-b py-2 text-sm last:border-0">v1.1.0</li>
      </ul>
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
  <ScrollArea class="h-56 w-48 rounded-md border px-4" label="Releases">
    <ul>
      <li class="border-b py-2 text-sm last:border-0">v1.12.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.11.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.10.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.9.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.8.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.7.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.6.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.5.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.4.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.3.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.2.0</li>
      <li class="border-b py-2 text-sm last:border-0">v1.1.0</li>
    </ul>
  </ScrollArea>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { ScrollArea } from "@butterui/svelte";
</script>

<ScrollArea class="h-56 w-48 rounded-md border px-4" label="Releases">
  <ul>
    <li class="border-b py-2 text-sm last:border-0">v1.12.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.11.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.10.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.9.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.8.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.7.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.6.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.5.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.4.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.3.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.2.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.1.0</li>
  </ul>
</ScrollArea>
```

**Solid**

```tsx
import { ScrollArea } from "@butterui/solid";

export function Example() {
  return (
    <ScrollArea class="h-56 w-48 rounded-md border px-4" label="Releases">
      <ul>
        <li class="border-b py-2 text-sm last:border-0">v1.12.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.11.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.10.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.9.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.8.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.7.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.6.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.5.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.4.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.3.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.2.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.1.0</li>
      </ul>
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
    <ScrollArea class="h-56 w-48 rounded-md border px-4" label="Releases">
      <ul>
        <li class="border-b py-2 text-sm last:border-0">v1.12.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.11.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.10.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.9.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.8.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.7.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.6.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.5.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.4.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.3.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.2.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.1.0</li>
      </ul>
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
    <uf-scroll-area class="h-56 w-48 rounded-md border px-4" label="Releases">
      <ul>
        <li class="border-b py-2 text-sm last:border-0">v1.12.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.11.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.10.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.9.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.8.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.7.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.6.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.5.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.4.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.3.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.2.0</li>
        <li class="border-b py-2 text-sm last:border-0">v1.1.0</li>
      </ul>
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

<ScrollArea class="h-56 w-48 rounded-md border px-4" label="Releases">
  <ul>
    <li class="border-b py-2 text-sm last:border-0">v1.12.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.11.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.10.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.9.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.8.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.7.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.6.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.5.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.4.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.3.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.2.0</li>
    <li class="border-b py-2 text-sm last:border-0">v1.1.0</li>
  </ul>
</ScrollArea>
```

:::

## Horizontal code

:::frameworks

**React**

```tsx
import { ScrollArea } from "@butterui/react";

export function Example() {
  return (
    <ScrollArea
      orientation="horizontal"
      className="w-full max-w-sm rounded-md border"
      label="Colours"
    >
      <div className="flex w-max gap-3 p-4">
        <div className="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Butter
        </div>
        <div className="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Cream
        </div>
        <div className="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Honey
        </div>
        <div className="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Lemon
        </div>
        <div className="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Saffron
        </div>
        <div className="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Mustard
        </div>
      </div>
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
  <ScrollArea
    orientation="horizontal"
    class="w-full max-w-sm rounded-md border"
    label="Colours"
  >
    <div class="flex w-max gap-3 p-4">
      <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
        Butter
      </div>
      <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
        Cream
      </div>
      <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
        Honey
      </div>
      <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
        Lemon
      </div>
      <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
        Saffron
      </div>
      <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
        Mustard
      </div>
    </div>
  </ScrollArea>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { ScrollArea } from "@butterui/svelte";
</script>

<ScrollArea
  orientation="horizontal"
  class="w-full max-w-sm rounded-md border"
  label="Colours"
>
  <div class="flex w-max gap-3 p-4">
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Butter
    </div>
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Cream
    </div>
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Honey
    </div>
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Lemon
    </div>
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Saffron
    </div>
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Mustard
    </div>
  </div>
</ScrollArea>
```

**Solid**

```tsx
import { ScrollArea } from "@butterui/solid";

export function Example() {
  return (
    <ScrollArea
      orientation="horizontal"
      class="w-full max-w-sm rounded-md border"
      label="Colours"
    >
      <div class="flex w-max gap-3 p-4">
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Butter
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Cream
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Honey
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Lemon
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Saffron
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Mustard
        </div>
      </div>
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
    <ScrollArea
      orientation="horizontal"
      class="w-full max-w-sm rounded-md border"
      label="Colours"
    >
      <div class="flex w-max gap-3 p-4">
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Butter
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Cream
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Honey
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Lemon
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Saffron
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Mustard
        </div>
      </div>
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
    <uf-scroll-area
      orientation="horizontal"
      class="w-full max-w-sm rounded-md border"
      label="Colours"
    >
      <div class="flex w-max gap-3 p-4">
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Butter
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Cream
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Honey
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Lemon
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Saffron
        </div>
        <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
          Mustard
        </div>
      </div>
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

<ScrollArea
  orientation="horizontal"
  class="w-full max-w-sm rounded-md border"
  label="Colours"
>
  <div class="flex w-max gap-3 p-4">
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Butter
    </div>
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Cream
    </div>
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Honey
    </div>
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Lemon
    </div>
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Saffron
    </div>
    <div class="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm">
      Mustard
    </div>
  </div>
</ScrollArea>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-orientation`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="scroll-area"][data-orientation="horizontal"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical" \| "both"` | `"vertical"` | The direction the content scrolls. |
| `label` | `string` | — | Names the area for screen readers and makes it a landmark region. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"scroll-area"` | Names the part, on its root element. |
| `data-orientation` | `"horizontal" \| "vertical" \| "both"` | The `orientation` prop. |

Angular selector: `<uf-scroll-area>`
