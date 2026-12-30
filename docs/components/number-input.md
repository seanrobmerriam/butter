---
title: Number Input
description: "A number field with increment and decrement buttons."
---

## Usage

The `value` model is a number, or `undefined` while the field is empty. Wrap it in a `Field` with a `FieldLabel` to label it.

::example{name="number-input/usage"}

## Sizes

`size` matches Input's heights: `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="number-input/sizes"}

A number field with step buttons (the `value` model, empty while the field is).

## Import

:::frameworks

**React**

```ts
import { NumberInput } from "@butterui/react";
```

**Vue**

```ts
import { NumberInput } from "@butterui/vue";
```

**Svelte**

```ts
import { NumberInput } from "@butterui/svelte";
```

**Solid**

```ts
import { NumberInput } from "@butterui/solid";
```

**Qwik**

```ts
import { NumberInput } from "@butterui/qwik";
```

**Angular**

```ts
import { NumberInput } from "@butterui/angular";
```

**Astro**

```ts
import { NumberInput } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Field, FieldLabel, NumberInput } from "@butterui/react";

export function Example() {
  return (
    <Field>
      <FieldLabel>Quantity</FieldLabel>
      <NumberInput name="quantity" min={1} max={10} step={1} />
    </Field>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Field, FieldLabel, NumberInput } from "@butterui/vue";
</script>

<template>
  <Field>
    <FieldLabel>Quantity</FieldLabel>
    <NumberInput name="quantity" :min="1" :max="10" :step="1" />
  </Field>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Field, FieldLabel, NumberInput } from "@butterui/svelte";
</script>

<Field>
  <FieldLabel>Quantity</FieldLabel>
  <NumberInput name="quantity" min={1} max={10} step={1} />
</Field>
```

**Solid**

```tsx
import { Field, FieldLabel, NumberInput } from "@butterui/solid";

export function Example() {
  return (
    <Field>
      <FieldLabel>Quantity</FieldLabel>
      <NumberInput name="quantity" min={1} max={10} step={1} />
    </Field>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Field, FieldLabel, NumberInput } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Field>
      <FieldLabel>Quantity</FieldLabel>
      <NumberInput name="quantity" min={1} max={10} step={1} />
    </Field>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Field, FieldLabel, NumberInput } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Field, FieldLabel, NumberInput],
  template: `
    <uf-field>
      <uf-field-label>Quantity</uf-field-label>
      <uf-number-input name="quantity" [min]="1" [max]="10" [step]="1" />
    </uf-field>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Field, FieldLabel, NumberInput } from "@butterui/astro";
---

<Field>
  <FieldLabel>Quantity</FieldLabel>
  <NumberInput name="quantity" min={1} max={10} step={1} />
</Field>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { NumberInput } from "@butterui/react";

export function Example() {
  return (
    <div className="flex flex-col items-start gap-3">
      <NumberInput size="xs" aria-label="Extra small" />
      <NumberInput aria-label="Default" />
      <NumberInput size="xl" aria-label="Extra large" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { NumberInput } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-col items-start gap-3">
    <NumberInput size="xs" aria-label="Extra small" />
    <NumberInput aria-label="Default" />
    <NumberInput size="xl" aria-label="Extra large" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { NumberInput } from "@butterui/svelte";
</script>

<div class="flex flex-col items-start gap-3">
  <NumberInput size="xs" aria-label="Extra small" />
  <NumberInput aria-label="Default" />
  <NumberInput size="xl" aria-label="Extra large" />
</div>
```

**Solid**

```tsx
import { NumberInput } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex flex-col items-start gap-3">
      <NumberInput size="xs" aria-label="Extra small" />
      <NumberInput aria-label="Default" />
      <NumberInput size="xl" aria-label="Extra large" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { NumberInput } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex flex-col items-start gap-3">
      <NumberInput size="xs" aria-label="Extra small" />
      <NumberInput aria-label="Default" />
      <NumberInput size="xl" aria-label="Extra large" />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { NumberInput } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [NumberInput],
  template: `
    <div class="flex flex-col items-start gap-3">
      <uf-number-input size="xs" [ufAttributes]="{ 'aria-label': 'Extra small' }" />
      <uf-number-input [ufAttributes]="{ 'aria-label': 'Default' }" />
      <uf-number-input size="xl" [ufAttributes]="{ 'aria-label': 'Extra large' }" />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { NumberInput } from "@butterui/astro";
---

<div class="flex flex-col items-start gap-3">
  <NumberInput size="xs" aria-label="Extra small" />
  <NumberInput aria-label="Default" />
  <NumberInput size="xl" aria-label="Extra large" />
</div>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="number-input"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | The form field name the value is submitted under. |
| `min` | `number` | — | The lowest value allowed. |
| `max` | `number` | — | The highest value allowed. |
| `step` | `number` | `1` | The amount each step changes the value by. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Height and text size, matching Input's. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `number` | `onValueChange` | The number entered; `undefined` while empty. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"number-input"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-number-input>`
