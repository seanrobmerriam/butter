---
title: Number Input
description: "A number field with increment and decrement buttons."
---

The `value` model is a number, or `undefined` while the field is empty. Wrap it in a `Field` with a `FieldLabel` to label it.

::example{name="number-input/usage"}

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

## Code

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

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | The form field name the value is submitted under. |
| `min` | `number` | — | The lowest value allowed. |
| `max` | `number` | — | The highest value allowed. |
| `step` | `number` | `1` | The amount each step changes the value by. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `number` | `onValueChange` | The number entered; `undefined` while empty. |

Takes no children.

Angular selector: `<uf-number-input>`
