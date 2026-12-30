---
title: Separator
description: "A thin line that separates content, horizontally or vertically."
---

## Usage

::example{name="separator/usage"}

## Vertical

A vertical separator stretches to the height of the flex row it sits in.

::example{name="separator/vertical"}

## Labelled

`label` puts text, such as "or", in the middle of the line.

::example{name="separator/labelled"}

Separators are `decorative` by default, so screen readers skip them. Set `decorative` to `false` when the division carries meaning, and it's announced as a separator, with its `label` as its name.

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

## Usage code

:::frameworks

**React**

```tsx
import { Separator } from "@butterui/react";

export function Example() {
  return (
    <div className="w-full max-w-xs">
      <p className="text-sm">Butter UI</p>
      <Separator className="my-4" />
      <p className="text-sm text-muted-foreground">Components for seven frameworks.</p>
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
  <div class="w-full max-w-xs">
    <p class="text-sm">Butter UI</p>
    <Separator class="my-4" />
    <p class="text-sm text-muted-foreground">Components for seven frameworks.</p>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Separator } from "@butterui/svelte";
</script>

<div class="w-full max-w-xs">
  <p class="text-sm">Butter UI</p>
  <Separator class="my-4" />
  <p class="text-sm text-muted-foreground">Components for seven frameworks.</p>
</div>
```

**Solid**

```tsx
import { Separator } from "@butterui/solid";

export function Example() {
  return (
    <div class="w-full max-w-xs">
      <p class="text-sm">Butter UI</p>
      <Separator class="my-4" />
      <p class="text-sm text-muted-foreground">Components for seven frameworks.</p>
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
    <div class="w-full max-w-xs">
      <p class="text-sm">Butter UI</p>
      <Separator class="my-4" />
      <p class="text-sm text-muted-foreground">Components for seven frameworks.</p>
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
    <div class="w-full max-w-xs">
      <p class="text-sm">Butter UI</p>
      <uf-separator class="my-4" />
      <p class="text-sm text-muted-foreground">Components for seven frameworks.</p>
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

<div class="w-full max-w-xs">
  <p class="text-sm">Butter UI</p>
  <Separator class="my-4" />
  <p class="text-sm text-muted-foreground">Components for seven frameworks.</p>
</div>
```

:::

## Vertical code

:::frameworks

**React**

```tsx
import { Separator } from "@butterui/react";

export function Example() {
  return (
    <div className="flex items-center gap-4 text-sm">
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Blog</span>
      <Separator orientation="vertical" />
      <span>Source</span>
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
  <div class="flex items-center gap-4 text-sm">
    <span>Docs</span>
    <Separator orientation="vertical" />
    <span>Blog</span>
    <Separator orientation="vertical" />
    <span>Source</span>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Separator } from "@butterui/svelte";
</script>

<div class="flex items-center gap-4 text-sm">
  <span>Docs</span>
  <Separator orientation="vertical" />
  <span>Blog</span>
  <Separator orientation="vertical" />
  <span>Source</span>
</div>
```

**Solid**

```tsx
import { Separator } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex items-center gap-4 text-sm">
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Blog</span>
      <Separator orientation="vertical" />
      <span>Source</span>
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
    <div class="flex items-center gap-4 text-sm">
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Blog</span>
      <Separator orientation="vertical" />
      <span>Source</span>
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
    <div class="flex items-center gap-4 text-sm">
      <span>Docs</span>
      <uf-separator orientation="vertical" />
      <span>Blog</span>
      <uf-separator orientation="vertical" />
      <span>Source</span>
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

<div class="flex items-center gap-4 text-sm">
  <span>Docs</span>
  <Separator orientation="vertical" />
  <span>Blog</span>
  <Separator orientation="vertical" />
  <span>Source</span>
</div>
```

:::

## Labelled code

:::frameworks

**React**

```tsx
import { Separator } from "@butterui/react";

export function Example() {
  return (
    <div className="w-full max-w-xs"><Separator label="or" /></div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Separator } from "@butterui/vue";
</script>

<template>
  <div class="w-full max-w-xs"><Separator label="or" /></div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Separator } from "@butterui/svelte";
</script>

<div class="w-full max-w-xs"><Separator label="or" /></div>
```

**Solid**

```tsx
import { Separator } from "@butterui/solid";

export function Example() {
  return (
    <div class="w-full max-w-xs"><Separator label="or" /></div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Separator } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="w-full max-w-xs"><Separator label="or" /></div>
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
    <div class="w-full max-w-xs"><uf-separator label="or" /></div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Separator } from "@butterui/astro";
---

<div class="w-full max-w-xs"><Separator label="or" /></div>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-orientation`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="separator"][data-orientation="vertical"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the component is laid out in. |
| `decorative` | `boolean` | `true` | Hides the separator from assistive technology. Set it to `false` when the division carries meaning. |
| `label` | `string` | — | Text shown in the middle of the line, such as "or". |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"separator"` | Names the part, on its root element. |
| `data-orientation` | `"horizontal" \| "vertical"` | The `orientation` prop. |

Angular selector: `<uf-separator>`
