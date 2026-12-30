---
title: Checkbox
description: "A native checkbox, styled, for toggling an option on or off."
---

## Usage

Pair it with a `Label`. Bind the `checked` model to read or set its state.

::example{name="checkbox/usage"}

## Indeterminate

`indeterminate` shows a dash for a partly checked state, such as a box that selects all of a list where only some are selected.

::example{name="checkbox/indeterminate"}

## Sizes

`size` is `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="checkbox/sizes"}

## Import

:::frameworks

**React**

```ts
import { Checkbox } from "@butterui/react";
```

**Vue**

```ts
import { Checkbox } from "@butterui/vue";
```

**Svelte**

```ts
import { Checkbox } from "@butterui/svelte";
```

**Solid**

```ts
import { Checkbox } from "@butterui/solid";
```

**Qwik**

```ts
import { Checkbox } from "@butterui/qwik";
```

**Angular**

```ts
import { Checkbox } from "@butterui/angular";
```

**Astro**

```ts
import { Checkbox } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Checkbox, Label } from "@butterui/react";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" name="terms" />
      <Label htmlFor="terms">Accept the terms and conditions</Label>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Checkbox, Label } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-2">
    <Checkbox id="terms" name="terms" />
    <Label for="terms">Accept the terms and conditions</Label>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Checkbox, Label } from "@butterui/svelte";
</script>

<div class="flex items-center gap-2">
  <Checkbox id="terms" name="terms" />
  <Label for="terms">Accept the terms and conditions</Label>
</div>
```

**Solid**

```tsx
import { Checkbox, Label } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex items-center gap-2">
      <Checkbox id="terms" name="terms" />
      <Label for="terms">Accept the terms and conditions</Label>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Checkbox, Label } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex items-center gap-2">
      <Checkbox id="terms" name="terms" />
      <Label for="terms">Accept the terms and conditions</Label>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Checkbox, Label } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Checkbox, Label],
  template: `
    <div class="flex items-center gap-2">
      <uf-checkbox name="terms" [ufAttributes]="{ 'id': 'terms' }" />
      <uf-label [ufAttributes]="{ 'for': 'terms' }">Accept the terms and conditions</uf-label>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Checkbox, Label } from "@butterui/astro";
---

<div class="flex items-center gap-2">
  <Checkbox id="terms" name="terms" />
  <Label for="terms">Accept the terms and conditions</Label>
</div>
```

:::

## Indeterminate code

:::frameworks

**React**

```tsx
import { Checkbox, Label } from "@butterui/react";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="all" indeterminate />
      <Label htmlFor="all">Select all</Label>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Checkbox, Label } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-2">
    <Checkbox id="all" indeterminate />
    <Label for="all">Select all</Label>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Checkbox, Label } from "@butterui/svelte";
</script>

<div class="flex items-center gap-2">
  <Checkbox id="all" indeterminate />
  <Label for="all">Select all</Label>
</div>
```

**Solid**

```tsx
import { Checkbox, Label } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex items-center gap-2">
      <Checkbox id="all" indeterminate />
      <Label for="all">Select all</Label>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Checkbox, Label } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex items-center gap-2">
      <Checkbox id="all" indeterminate />
      <Label for="all">Select all</Label>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Checkbox, Label } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Checkbox, Label],
  template: `
    <div class="flex items-center gap-2">
      <uf-checkbox [indeterminate]="true" [ufAttributes]="{ 'id': 'all' }" />
      <uf-label [ufAttributes]="{ 'for': 'all' }">Select all</uf-label>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Checkbox, Label } from "@butterui/astro";
---

<div class="flex items-center gap-2">
  <Checkbox id="all" indeterminate />
  <Label for="all">Select all</Label>
</div>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Checkbox } from "@butterui/react";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Checkbox size="xs" checked aria-label="Extra small" />
      <Checkbox size="sm" checked aria-label="Small" />
      <Checkbox checked aria-label="Default" />
      <Checkbox size="lg" checked aria-label="Large" />
      <Checkbox size="xl" checked aria-label="Extra large" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Checkbox } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-4">
    <Checkbox size="xs" checked aria-label="Extra small" />
    <Checkbox size="sm" checked aria-label="Small" />
    <Checkbox checked aria-label="Default" />
    <Checkbox size="lg" checked aria-label="Large" />
    <Checkbox size="xl" checked aria-label="Extra large" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Checkbox } from "@butterui/svelte";
</script>

<div class="flex items-center gap-4">
  <Checkbox size="xs" checked aria-label="Extra small" />
  <Checkbox size="sm" checked aria-label="Small" />
  <Checkbox checked aria-label="Default" />
  <Checkbox size="lg" checked aria-label="Large" />
  <Checkbox size="xl" checked aria-label="Extra large" />
</div>
```

**Solid**

```tsx
import { Checkbox } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex items-center gap-4">
      <Checkbox size="xs" checked aria-label="Extra small" />
      <Checkbox size="sm" checked aria-label="Small" />
      <Checkbox checked aria-label="Default" />
      <Checkbox size="lg" checked aria-label="Large" />
      <Checkbox size="xl" checked aria-label="Extra large" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Checkbox } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex items-center gap-4">
      <Checkbox size="xs" checked aria-label="Extra small" />
      <Checkbox size="sm" checked aria-label="Small" />
      <Checkbox checked aria-label="Default" />
      <Checkbox size="lg" checked aria-label="Large" />
      <Checkbox size="xl" checked aria-label="Extra large" />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Checkbox } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Checkbox],
  template: `
    <div class="flex items-center gap-4">
      <uf-checkbox
        size="xs"
        [checked]="true"
        [ufAttributes]="{ 'aria-label': 'Extra small' }"
      />
      <uf-checkbox
        size="sm"
        [checked]="true"
        [ufAttributes]="{ 'aria-label': 'Small' }"
      />
      <uf-checkbox [checked]="true" [ufAttributes]="{ 'aria-label': 'Default' }" />
      <uf-checkbox
        size="lg"
        [checked]="true"
        [ufAttributes]="{ 'aria-label': 'Large' }"
      />
      <uf-checkbox
        size="xl"
        [checked]="true"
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
import { Checkbox } from "@butterui/astro";
---

<div class="flex items-center gap-4">
  <Checkbox size="xs" checked aria-label="Extra small" />
  <Checkbox size="sm" checked aria-label="Small" />
  <Checkbox checked aria-label="Default" />
  <Checkbox size="lg" checked aria-label="Large" />
  <Checkbox size="xl" checked aria-label="Extra large" />
</div>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="checkbox"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `required` | `boolean` | `false` | Requires a value before the form can be submitted. |
| `name` | `string` | — | The form field name the value is submitted under. |
| `value` | `string` | `"on"` | Submitted with the form when checked (default "on", as the browser does). |
| `indeterminate` | `boolean` | `false` | Shows a dash for a partly checked state, such as a "select all" box. Clicking clears it. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `onCheckedChange` | Whether it's checked. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"checkbox"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-checkbox>`
