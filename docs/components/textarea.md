---
title: Textarea
description: "A styled multi-line text field."
---

::example{name="textarea/usage"}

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

## Code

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

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | — | Text shown while the field is empty. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `required` | `boolean` | `false` | Requires a value before the form can be submitted. |
| `invalid` | `boolean` | `false` | Shows the invalid style and sets `aria-invalid`. |
| `name` | `string` | — | The form field name the value is submitted under. |
| `rows` | `number` | `4` | The number of visible text lines. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The text entered. |

Takes no children.

Angular selector: `<uf-textarea>`
