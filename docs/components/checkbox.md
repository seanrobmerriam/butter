---
title: Checkbox
description: "A native checkbox, styled, for toggling an option on or off."
---

Pair it with a `Label`. Bind the `checked` model to read or set its state.

::example{name="checkbox/usage"}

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

## Code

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

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `required` | `boolean` | `false` | Requires a value before the form can be submitted. |
| `name` | `string` | — | The form field name the value is submitted under. |
| `value` | `string` | `"on"` | Submitted with the form when checked (default "on", as the browser does). |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `onCheckedChange` | Whether it's checked. |

Takes no children.

Angular selector: `<uf-checkbox>`
