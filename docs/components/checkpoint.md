---
title: Checkpoint
description: "Marks a point in a conversation that people can go back to."
---

## Usage

Put it between messages, with a `CheckpointTrigger` that restores the conversation in its click handler. Without text of its own, the button says "Restore".

::example{name="checkpoint/usage"}

## Custom button

The button takes Button's `variant` and `size`.

::example{name="checkpoint/custom-button"}

Marks a point in a conversation to go back to. Put a CheckpointTrigger inside.

The button that goes back to its Checkpoint. Restore the conversation in its click handler.

## Import

:::frameworks

**React**

```ts
import { Checkpoint, CheckpointTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Checkpoint, CheckpointTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Checkpoint, CheckpointTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Checkpoint, CheckpointTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Checkpoint, CheckpointTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Checkpoint, CheckpointTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Checkpoint, CheckpointTrigger } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Checkpoint, CheckpointTrigger } from "@butterui/react";

export function Example() {
  return (
    <Checkpoint label="Before the refactor" className="max-w-md">
      <CheckpointTrigger />
    </Checkpoint>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Checkpoint, CheckpointTrigger } from "@butterui/vue";
</script>

<template>
  <Checkpoint label="Before the refactor" class="max-w-md">
    <CheckpointTrigger />
  </Checkpoint>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Checkpoint, CheckpointTrigger } from "@butterui/svelte";
</script>

<Checkpoint label="Before the refactor" class="max-w-md">
  <CheckpointTrigger />
</Checkpoint>
```

**Solid**

```tsx
import { Checkpoint, CheckpointTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Checkpoint label="Before the refactor" class="max-w-md">
      <CheckpointTrigger />
    </Checkpoint>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Checkpoint, CheckpointTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Checkpoint label="Before the refactor" class="max-w-md">
      <CheckpointTrigger />
    </Checkpoint>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Checkpoint, CheckpointTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Checkpoint, CheckpointTrigger],
  template: `
    <uf-checkpoint label="Before the refactor" class="max-w-md">
      <uf-checkpoint-trigger />
    </uf-checkpoint>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Checkpoint, CheckpointTrigger } from "@butterui/astro";
---

<Checkpoint label="Before the refactor" class="max-w-md">
  <CheckpointTrigger />
</Checkpoint>
```

:::

## Custom button code

:::frameworks

**React**

```tsx
import { Checkpoint, CheckpointTrigger } from "@butterui/react";

export function Example() {
  return (
    <Checkpoint label="Draft 2" className="max-w-md">
      <CheckpointTrigger variant="outline" size="sm">Go back to this draft</CheckpointTrigger>
    </Checkpoint>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Checkpoint, CheckpointTrigger } from "@butterui/vue";
</script>

<template>
  <Checkpoint label="Draft 2" class="max-w-md">
    <CheckpointTrigger variant="outline" size="sm">Go back to this draft</CheckpointTrigger>
  </Checkpoint>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Checkpoint, CheckpointTrigger } from "@butterui/svelte";
</script>

<Checkpoint label="Draft 2" class="max-w-md">
  <CheckpointTrigger variant="outline" size="sm">Go back to this draft</CheckpointTrigger>
</Checkpoint>
```

**Solid**

```tsx
import { Checkpoint, CheckpointTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Checkpoint label="Draft 2" class="max-w-md">
      <CheckpointTrigger variant="outline" size="sm">Go back to this draft</CheckpointTrigger>
    </Checkpoint>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Checkpoint, CheckpointTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Checkpoint label="Draft 2" class="max-w-md">
      <CheckpointTrigger variant="outline" size="sm">Go back to this draft</CheckpointTrigger>
    </Checkpoint>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Checkpoint, CheckpointTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Checkpoint, CheckpointTrigger],
  template: `
    <uf-checkpoint label="Draft 2" class="max-w-md">
      <uf-checkpoint-trigger variant="outline" size="sm">
        Go back to this draft
      </uf-checkpoint-trigger>
    </uf-checkpoint>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Checkpoint, CheckpointTrigger } from "@butterui/astro";
---

<Checkpoint label="Draft 2" class="max-w-md">
  <CheckpointTrigger variant="outline" size="sm">Go back to this draft</CheckpointTrigger>
</Checkpoint>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-variant`, `data-size` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="checkpoint-trigger"][data-variant="outline"] {
  /* your styles */
}
```

## API reference

### Checkpoint

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Checkpoint"` | What was saved, such as "Before the refactor". |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"checkpoint"` | Names the part, on its root element. |

Angular selector: `<uf-checkpoint>`

### CheckpointTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"ghost"` | Button's variants (default: ghost). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"xs"` | Button's sizes (default: xs). |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"checkpoint-trigger"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-checkpoint-trigger>`
