---
title: Input
description: "A styled single-line text field."
---

## Usage

Bind the `value` model for its text. For `type="number"`, bind `numberValue` to get a number (or `undefined` while empty).

::example{name="input/usage"}

## Sizes

`size` matches Button's heights: `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="input/sizes"}

## Invalid

Set `aria-invalid` to mark a value as wrong. Inside a `Field`, its `invalid` prop does this for you.

::example{name="input/invalid"}

## Import

:::frameworks

**React**

```ts
import { Input } from "@butterui/react";
```

**Vue**

```ts
import { Input } from "@butterui/vue";
```

**Svelte**

```ts
import { Input } from "@butterui/svelte";
```

**Solid**

```ts
import { Input } from "@butterui/solid";
```

**Qwik**

```ts
import { Input } from "@butterui/qwik";
```

**Angular**

```ts
import { Input } from "@butterui/angular";
```

**Astro**

```ts
import { Input } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Input } from "@butterui/react";

export function Example() {
  return (
    <>
      <Input type="email" name="email" placeholder="you@example.com" required />
      <Input type="search" placeholder="Search…" disabled />
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Input } from "@butterui/vue";
</script>

<template>
  <Input type="email" name="email" placeholder="you@example.com" required />
  <Input type="search" placeholder="Search…" disabled />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Input } from "@butterui/svelte";
</script>

<Input type="email" name="email" placeholder="you@example.com" required />
<Input type="search" placeholder="Search…" disabled />
```

**Solid**

```tsx
import { Input } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Input type="email" name="email" placeholder="you@example.com" required />
      <Input type="search" placeholder="Search…" disabled />
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Input } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Input type="email" name="email" placeholder="you@example.com" required />
      <Input type="search" placeholder="Search…" disabled />
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Input } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Input],
  template: `
    <uf-input
      type="email"
      name="email"
      placeholder="you@example.com"
      [required]="true"
    />
    <uf-input type="search" placeholder="Search…" [disabled]="true" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Input } from "@butterui/astro";
---

<Input type="email" name="email" placeholder="you@example.com" required />
<Input type="search" placeholder="Search…" disabled />
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Input } from "@butterui/react";

export function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input size="xs" placeholder="Extra small" />
      <Input size="sm" placeholder="Small" />
      <Input placeholder="Default" />
      <Input size="lg" placeholder="Large" />
      <Input size="xl" placeholder="Extra large" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Input } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <Input size="xs" placeholder="Extra small" />
    <Input size="sm" placeholder="Small" />
    <Input placeholder="Default" />
    <Input size="lg" placeholder="Large" />
    <Input size="xl" placeholder="Extra large" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Input } from "@butterui/svelte";
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <Input size="xs" placeholder="Extra small" />
  <Input size="sm" placeholder="Small" />
  <Input placeholder="Default" />
  <Input size="lg" placeholder="Large" />
  <Input size="xl" placeholder="Extra large" />
</div>
```

**Solid**

```tsx
import { Input } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full max-w-sm flex-col gap-3">
      <Input size="xs" placeholder="Extra small" />
      <Input size="sm" placeholder="Small" />
      <Input placeholder="Default" />
      <Input size="lg" placeholder="Large" />
      <Input size="xl" placeholder="Extra large" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Input } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-sm flex-col gap-3">
      <Input size="xs" placeholder="Extra small" />
      <Input size="sm" placeholder="Small" />
      <Input placeholder="Default" />
      <Input size="lg" placeholder="Large" />
      <Input size="xl" placeholder="Extra large" />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Input } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Input],
  template: `
    <div class="flex w-full max-w-sm flex-col gap-3">
      <uf-input size="xs" placeholder="Extra small" />
      <uf-input size="sm" placeholder="Small" />
      <uf-input placeholder="Default" />
      <uf-input size="lg" placeholder="Large" />
      <uf-input size="xl" placeholder="Extra large" />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Input } from "@butterui/astro";
---

<div class="flex w-full max-w-sm flex-col gap-3">
  <Input size="xs" placeholder="Extra small" />
  <Input size="sm" placeholder="Small" />
  <Input placeholder="Default" />
  <Input size="lg" placeholder="Large" />
  <Input size="xl" placeholder="Extra large" />
</div>
```

:::

## Invalid code

:::frameworks

**React**

```tsx
import { Input } from "@butterui/react";

export function Example() {
  return (
    <Input type="email" placeholder="you@example.com" aria-invalid="true" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Input } from "@butterui/vue";
</script>

<template>
  <Input type="email" placeholder="you@example.com" aria-invalid="true" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Input } from "@butterui/svelte";
</script>

<Input type="email" placeholder="you@example.com" aria-invalid="true" />
```

**Solid**

```tsx
import { Input } from "@butterui/solid";

export function Example() {
  return (
    <Input type="email" placeholder="you@example.com" aria-invalid="true" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Input } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Input type="email" placeholder="you@example.com" aria-invalid="true" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Input } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Input],
  template: `
    <uf-input
      type="email"
      placeholder="you@example.com"
      [ufAttributes]="{ 'aria-invalid': 'true' }"
    />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Input } from "@butterui/astro";
---

<Input type="email" placeholder="you@example.com" aria-invalid="true" />
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="input"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"number" \| "text" \| "email" \| "password" \| "search" \| "tel" \| "url"` | `"text"` | The kind of text the field takes. `number` uses the `numberValue` model. |
| `placeholder` | `string` | — | Text shown while the field is empty. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `required` | `boolean` | `false` | Requires a value before the form can be submitted. |
| `name` | `string` | — | The form field name the value is submitted under. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Height, padding and text size, matching Button's. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The text entered. |
| `numberValue` | `number` | `onNumberValueChange` | The number entered when `type` is `number`; `undefined` while empty. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-input>`
