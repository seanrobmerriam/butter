---
title: Progress
description: "Shows how far a task has progressed."
---

## Usage

`value` runs from 0 to `max` (100 by default). Name the bar with `aria-label`, or point `aria-labelledby` at a visible label.

::example{name="progress/usage"}

## Indeterminate

Leave out `value` while the task can't say how far it is, and a short bar slides across the track. For users who prefer reduced motion, it pulses in place instead.

::example{name="progress/indeterminate"}

## Sizes and variants

`size` sets the thickness (`xs`, `sm`, `default`, `lg` or `xl`: 2 to 12 px). `variant` sets the colour: `default`, `success`, `warning`, `destructive` or `info`.

::example{name="progress/sizes-and-variants"}

## Import

:::frameworks

**React**

```ts
import { Progress } from "@butterui/react";
```

**Vue**

```ts
import { Progress } from "@butterui/vue";
```

**Svelte**

```ts
import { Progress } from "@butterui/svelte";
```

**Solid**

```ts
import { Progress } from "@butterui/solid";
```

**Qwik**

```ts
import { Progress } from "@butterui/qwik";
```

**Angular**

```ts
import { Progress } from "@butterui/angular";
```

**Astro**

```ts
import { Progress } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Progress } from "@butterui/react";

export function Example() {
  return (
    <div className="w-full max-w-sm">
      <Progress value={60} aria-label="Upload progress" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Progress } from "@butterui/vue";
</script>

<template>
  <div class="w-full max-w-sm"><Progress :value="60" aria-label="Upload progress" /></div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Progress } from "@butterui/svelte";
</script>

<div class="w-full max-w-sm"><Progress value={60} aria-label="Upload progress" /></div>
```

**Solid**

```tsx
import { Progress } from "@butterui/solid";

export function Example() {
  return (
    <div class="w-full max-w-sm"><Progress value={60} aria-label="Upload progress" /></div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Progress } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="w-full max-w-sm"><Progress value={60} aria-label="Upload progress" /></div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Progress } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Progress],
  template: `
    <div class="w-full max-w-sm">
      <uf-progress [value]="60" [ufAttributes]="{ 'aria-label': 'Upload progress' }" />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Progress } from "@butterui/astro";
---

<div class="w-full max-w-sm"><Progress value={60} aria-label="Upload progress" /></div>
```

:::

## Indeterminate code

:::frameworks

**React**

```tsx
import { Progress } from "@butterui/react";

export function Example() {
  return (
    <div className="w-full max-w-sm"><Progress aria-label="Loading" /></div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Progress } from "@butterui/vue";
</script>

<template>
  <div class="w-full max-w-sm"><Progress aria-label="Loading" /></div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Progress } from "@butterui/svelte";
</script>

<div class="w-full max-w-sm"><Progress aria-label="Loading" /></div>
```

**Solid**

```tsx
import { Progress } from "@butterui/solid";

export function Example() {
  return (
    <div class="w-full max-w-sm"><Progress aria-label="Loading" /></div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Progress } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="w-full max-w-sm"><Progress aria-label="Loading" /></div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Progress } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Progress],
  template: `
    <div class="w-full max-w-sm">
      <uf-progress [ufAttributes]="{ 'aria-label': 'Loading' }" />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Progress } from "@butterui/astro";
---

<div class="w-full max-w-sm"><Progress aria-label="Loading" /></div>
```

:::

## Sizes and variants code

:::frameworks

**React**

```tsx
import { Progress } from "@butterui/react";

export function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={30} size="xs" aria-label="Extra small" />
      <Progress value={45} size="sm" variant="info" aria-label="Small" />
      <Progress value={60} variant="success" aria-label="Default" />
      <Progress value={75} size="lg" variant="warning" aria-label="Large" />
      <Progress value={90} size="xl" variant="destructive" aria-label="Extra large" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Progress } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <Progress :value="30" size="xs" aria-label="Extra small" />
    <Progress :value="45" size="sm" variant="info" aria-label="Small" />
    <Progress :value="60" variant="success" aria-label="Default" />
    <Progress :value="75" size="lg" variant="warning" aria-label="Large" />
    <Progress :value="90" size="xl" variant="destructive" aria-label="Extra large" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Progress } from "@butterui/svelte";
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
  <Progress value={30} size="xs" aria-label="Extra small" />
  <Progress value={45} size="sm" variant="info" aria-label="Small" />
  <Progress value={60} variant="success" aria-label="Default" />
  <Progress value={75} size="lg" variant="warning" aria-label="Large" />
  <Progress value={90} size="xl" variant="destructive" aria-label="Extra large" />
</div>
```

**Solid**

```tsx
import { Progress } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full max-w-sm flex-col gap-4">
      <Progress value={30} size="xs" aria-label="Extra small" />
      <Progress value={45} size="sm" variant="info" aria-label="Small" />
      <Progress value={60} variant="success" aria-label="Default" />
      <Progress value={75} size="lg" variant="warning" aria-label="Large" />
      <Progress value={90} size="xl" variant="destructive" aria-label="Extra large" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Progress } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-sm flex-col gap-4">
      <Progress value={30} size="xs" aria-label="Extra small" />
      <Progress value={45} size="sm" variant="info" aria-label="Small" />
      <Progress value={60} variant="success" aria-label="Default" />
      <Progress value={75} size="lg" variant="warning" aria-label="Large" />
      <Progress value={90} size="xl" variant="destructive" aria-label="Extra large" />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Progress } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Progress],
  template: `
    <div class="flex w-full max-w-sm flex-col gap-4">
      <uf-progress
        [value]="30"
        size="xs"
        [ufAttributes]="{ 'aria-label': 'Extra small' }"
      />
      <uf-progress
        [value]="45"
        size="sm"
        variant="info"
        [ufAttributes]="{ 'aria-label': 'Small' }"
      />
      <uf-progress
        [value]="60"
        variant="success"
        [ufAttributes]="{ 'aria-label': 'Default' }"
      />
      <uf-progress
        [value]="75"
        size="lg"
        variant="warning"
        [ufAttributes]="{ 'aria-label': 'Large' }"
      />
      <uf-progress
        [value]="90"
        size="xl"
        variant="destructive"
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
import { Progress } from "@butterui/astro";
---

<div class="flex w-full max-w-sm flex-col gap-4">
  <Progress value={30} size="xs" aria-label="Extra small" />
  <Progress value={45} size="sm" variant="info" aria-label="Small" />
  <Progress value={60} variant="success" aria-label="Default" />
  <Progress value={75} size="lg" variant="warning" aria-label="Large" />
  <Progress value={90} size="xl" variant="destructive" aria-label="Extra large" />
</div>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-variant`, `data-size` and `data-state`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="progress"][data-variant="success"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | How far the task is, from 0 to `max`. Leave it out while that isn't known, and the bar slides back and forth. |
| `max` | `number` | `100` | The value that means done. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The bar's thickness. |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info"` | `"default"` | The bar's colour. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"progress"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-state` | `"loading" \| "indeterminate" \| "complete"` | `indeterminate` without a `value`, `complete` once `value` reaches `max`, `loading` in between. |

Inside it:

- `[data-slot="progress-indicator"]`: The filled bar.

Angular selector: `<uf-progress>`
