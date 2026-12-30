---
title: Textarea
description: "A styled multi-line text field."
---

## Usage

::example{name="textarea/usage"}

## Auto resize

With `autoResize`, it grows with its content from `rows` lines up, in browsers that support CSS `field-sizing` (others keep the fixed height).

::example{name="textarea/auto-resize"}

## Sizes and states

`size` matches Input's padding and text: `xs`, `sm`, `default`, `lg` or `xl`. `invalid` marks a wrong value.

::example{name="textarea/sizes-and-states"}

## Import

:::frameworks

**React**

```ts
import { Textarea } from "@butterui/react";
```

**Vue**

```ts
import { Textarea } from "@butterui/vue";
```

**Svelte**

```ts
import { Textarea } from "@butterui/svelte";
```

**Solid**

```ts
import { Textarea } from "@butterui/solid";
```

**Qwik**

```ts
import { Textarea } from "@butterui/qwik";
```

**Angular**

```ts
import { Textarea } from "@butterui/angular";
```

**Astro**

```ts
import { Textarea } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Textarea } from "@butterui/react";

export function Example() {
  return (
    <Textarea name="message" placeholder="Type your message…" rows={5} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Textarea } from "@butterui/vue";
</script>

<template>
  <Textarea name="message" placeholder="Type your message…" :rows="5" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Textarea } from "@butterui/svelte";
</script>

<Textarea name="message" placeholder="Type your message…" rows={5} />
```

**Solid**

```tsx
import { Textarea } from "@butterui/solid";

export function Example() {
  return (
    <Textarea name="message" placeholder="Type your message…" rows={5} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Textarea } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Textarea name="message" placeholder="Type your message…" rows={5} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Textarea } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Textarea],
  template: `
    <uf-textarea name="message" placeholder="Type your message…" [rows]="5" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Textarea } from "@butterui/astro";
---

<Textarea name="message" placeholder="Type your message…" rows={5} />
```

:::

## Auto resize code

:::frameworks

**React**

```tsx
import { Textarea } from "@butterui/react";

export function Example() {
  return (
    <Textarea autoResize rows={2} placeholder="Keep typing…" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Textarea } from "@butterui/vue";
</script>

<template>
  <Textarea autoResize :rows="2" placeholder="Keep typing…" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Textarea } from "@butterui/svelte";
</script>

<Textarea autoResize rows={2} placeholder="Keep typing…" />
```

**Solid**

```tsx
import { Textarea } from "@butterui/solid";

export function Example() {
  return (
    <Textarea autoResize rows={2} placeholder="Keep typing…" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Textarea } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Textarea autoResize rows={2} placeholder="Keep typing…" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Textarea } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Textarea],
  template: `
    <uf-textarea [autoResize]="true" [rows]="2" placeholder="Keep typing…" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Textarea } from "@butterui/astro";
---

<Textarea autoResize rows={2} placeholder="Keep typing…" />
```

:::

## Sizes and states code

:::frameworks

**React**

```tsx
import { Textarea } from "@butterui/react";

export function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Textarea size="sm" rows={2} placeholder="Small" />
      <Textarea size="lg" rows={2} placeholder="Large" />
      <Textarea invalid rows={2} placeholder="Invalid" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Textarea } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <Textarea size="sm" :rows="2" placeholder="Small" />
    <Textarea size="lg" :rows="2" placeholder="Large" />
    <Textarea invalid :rows="2" placeholder="Invalid" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Textarea } from "@butterui/svelte";
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <Textarea size="sm" rows={2} placeholder="Small" />
  <Textarea size="lg" rows={2} placeholder="Large" />
  <Textarea invalid rows={2} placeholder="Invalid" />
</div>
```

**Solid**

```tsx
import { Textarea } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full max-w-sm flex-col gap-3">
      <Textarea size="sm" rows={2} placeholder="Small" />
      <Textarea size="lg" rows={2} placeholder="Large" />
      <Textarea invalid rows={2} placeholder="Invalid" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Textarea } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-sm flex-col gap-3">
      <Textarea size="sm" rows={2} placeholder="Small" />
      <Textarea size="lg" rows={2} placeholder="Large" />
      <Textarea invalid rows={2} placeholder="Invalid" />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Textarea } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Textarea],
  template: `
    <div class="flex w-full max-w-sm flex-col gap-3">
      <uf-textarea size="sm" [rows]="2" placeholder="Small" />
      <uf-textarea size="lg" [rows]="2" placeholder="Large" />
      <uf-textarea [invalid]="true" [rows]="2" placeholder="Invalid" />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Textarea } from "@butterui/astro";
---

<div class="flex w-full max-w-sm flex-col gap-3">
  <Textarea size="sm" rows={2} placeholder="Small" />
  <Textarea size="lg" rows={2} placeholder="Large" />
  <Textarea invalid rows={2} placeholder="Invalid" />
</div>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size` and `data-invalid`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="textarea"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | — | Text shown while the field is empty. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `required` | `boolean` | `false` | Requires a value before the form can be submitted. |
| `invalid` | `boolean` | `false` | Marks the value as wrong: a destructive border, and `aria-invalid` for screen readers. |
| `name` | `string` | — | The form field name the value is submitted under. |
| `rows` | `number` | `4` | The visible lines; with `autoResize`, the fewest it shows. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Padding and text size, matching Input's. |
| `autoResize` | `boolean` | `false` | Grows with its content instead of scrolling, in browsers that support `field-sizing`. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The text entered. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"textarea"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-invalid` | present or absent | Present when `invalid` is true. |

Angular selector: `<uf-textarea>`
