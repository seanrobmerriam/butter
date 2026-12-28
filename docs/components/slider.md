---
title: Slider
description: "Picks a number, or a range, by dragging thumbs along a track."
---

## Usage

The value is an array with one number per thumb.

::example{name="slider/usage"}

## Sizes

`size` sets the track and thumb: `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="slider/sizes"}

A slider with one thumb per value (the `value` model). Drag a thumb, click the track to move the nearest one, or use the arrows, Page Up, Page Down, Home and End on a focused thumb.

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

## Usage code

:::frameworks

**React**

```tsx
import { Slider } from "@butterui/react";

export function Example() {
  return (
    <>
      <Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" />
      <Slider
        defaultValue={[20, 80]}
        name="price"
        aria-label="Price range"
        thumbLabels={["Minimum price", "Maximum price"]}
      />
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
  <Slider
    :defaultValue="[20, 80]"
    name="price"
    aria-label="Price range"
    :thumbLabels="['Minimum price', 'Maximum price']"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Slider } from "@butterui/svelte";
</script>

<Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" />
<Slider
  defaultValue={[20, 80]}
  name="price"
  aria-label="Price range"
  thumbLabels={["Minimum price", "Maximum price"]}
/>
```

**Solid**

```tsx
import { Slider } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" />
      <Slider
        defaultValue={[20, 80]}
        name="price"
        aria-label="Price range"
        thumbLabels={["Minimum price", "Maximum price"]}
      />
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
      <Slider
        defaultValue={[20, 80]}
        name="price"
        aria-label="Price range"
        thumbLabels={["Minimum price", "Maximum price"]}
      />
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
      [thumbLabels]="['Minimum price', 'Maximum price']"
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
<Slider
  defaultValue={[20, 80]}
  name="price"
  aria-label="Price range"
  thumbLabels={["Minimum price", "Maximum price"]}
/>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Slider } from "@butterui/react";

export function Example() {
  return (
    <div className="flex w-full flex-col gap-6">
      <Slider defaultValue={[30]} size="xs" aria-label="Extra small" />
      <Slider defaultValue={[50]} aria-label="Default" />
      <Slider defaultValue={[70]} size="xl" aria-label="Extra large" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Slider } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full flex-col gap-6">
    <Slider :defaultValue="[30]" size="xs" aria-label="Extra small" />
    <Slider :defaultValue="[50]" aria-label="Default" />
    <Slider :defaultValue="[70]" size="xl" aria-label="Extra large" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Slider } from "@butterui/svelte";
</script>

<div class="flex w-full flex-col gap-6">
  <Slider defaultValue={[30]} size="xs" aria-label="Extra small" />
  <Slider defaultValue={[50]} aria-label="Default" />
  <Slider defaultValue={[70]} size="xl" aria-label="Extra large" />
</div>
```

**Solid**

```tsx
import { Slider } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full flex-col gap-6">
      <Slider defaultValue={[30]} size="xs" aria-label="Extra small" />
      <Slider defaultValue={[50]} aria-label="Default" />
      <Slider defaultValue={[70]} size="xl" aria-label="Extra large" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Slider } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full flex-col gap-6">
      <Slider defaultValue={[30]} size="xs" aria-label="Extra small" />
      <Slider defaultValue={[50]} aria-label="Default" />
      <Slider defaultValue={[70]} size="xl" aria-label="Extra large" />
    </div>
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
    <div class="flex w-full flex-col gap-6">
      <uf-slider
        [defaultValue]="[30]"
        size="xs"
        [ufAttributes]="{ 'aria-label': 'Extra small' }"
      />
      <uf-slider [defaultValue]="[50]" [ufAttributes]="{ 'aria-label': 'Default' }" />
      <uf-slider
        [defaultValue]="[70]"
        size="xl"
        [ufAttributes]="{ 'aria-label': 'Extra large' }"
      />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Slider } from "@butterui/astro";
---

<div class="flex w-full flex-col gap-6">
  <Slider defaultValue={[30]} size="xs" aria-label="Extra small" />
  <Slider defaultValue={[50]} aria-label="Default" />
  <Slider defaultValue={[70]} size="xl" aria-label="Extra large" />
</div>
```

:::

`thumbLabels` names each thumb for screen readers. The Astro version's slider dispatches a `valuechange` event with `{ value }`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-orientation`, `data-size` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="slider"][data-orientation="vertical"] {
  /* your styles */
}
```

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
| `thumbLabels` | `string[]` | — | Names each thumb for screen readers, such as `["Minimum", "Maximum"]`. Defaults to "Value", or "Value 1", "Value 2"… |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Track thickness and thumb size. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `number[]` | `onValueChange` | One number per thumb. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"slider"` | Names the part, on its root element. |
| `data-orientation` | `"horizontal" \| "vertical"` | The `orientation` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Inside it:

- `[data-slot="slider-track"]`: The track.
- `[data-slot="slider-range"]`: The filled part of the track.
- `[data-slot="slider-thumb"]`: Each thumb.

Angular selector: `<uf-slider>`
