---
title: Slider
description: "Picks a number, or a range, by dragging thumbs along a track."
---

The value is an array with one number per thumb.

::example{name="slider/usage"}

A slider with one thumb per value (the `value` model). Drag a thumb, click the track to move the nearest one, or use the arrows, Home and End on a focused thumb.

## Import

:::frameworks

**React**

```ts
import { Slider } from "@butterui/react";
```

**Vue**

```ts
import { Slider } from "@butterui/vue";
```

**Svelte**

```ts
import { Slider } from "@butterui/svelte";
```

**Solid**

```ts
import { Slider } from "@butterui/solid";
```

**Qwik**

```ts
import { Slider } from "@butterui/qwik";
```

**Angular**

```ts
import { Slider } from "@butterui/angular";
```

**Astro**

```ts
import { Slider } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Slider } from "@butterui/react";

export function Example() {
  return (
    <>
      <Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" />
      <Slider defaultValue={[20, 80]} name="price" aria-label="Price range" />
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Slider } from "@butterui/vue";
</script>

<template>
  <Slider :defaultValue="[50]" :max="100" :step="1" aria-label="Volume" />
  <Slider :defaultValue="[20, 80]" name="price" aria-label="Price range" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Slider } from "@butterui/svelte";
</script>

<Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" />
<Slider defaultValue={[20, 80]} name="price" aria-label="Price range" />
```

**Solid**

```tsx
import { Slider } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" />
      <Slider defaultValue={[20, 80]} name="price" aria-label="Price range" />
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Slider } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" />
      <Slider defaultValue={[20, 80]} name="price" aria-label="Price range" />
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Slider } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Slider],
  template: `
    <uf-slider
      [defaultValue]="[50]"
      [max]="100"
      [step]="1"
      [ufAttributes]="{ 'aria-label': 'Volume' }"
    />
    <uf-slider
      [defaultValue]="[20, 80]"
      name="price"
      [ufAttributes]="{ 'aria-label': 'Price range' }"
    />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Slider } from "@butterui/astro";
---

<Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" />
<Slider defaultValue={[20, 80]} name="price" aria-label="Price range" />
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `number[]` | `[0]` | The values at first, when the `value` model isn't bound: one for a slider, two for a range. |
| `min` | `number` | `0` | The lowest value allowed. |
| `max` | `number` | `100` | The highest value allowed. |
| `step` | `number` | `1` | The amount each step changes the value by. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the component is laid out in. |
| `name` | `string` | — | Submits each value under this name with a form. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `number[]` | `onValueChange` | One number per thumb. |

Takes no children.

Angular selector: `<uf-slider>`
