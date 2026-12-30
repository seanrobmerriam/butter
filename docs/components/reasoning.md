---
title: Reasoning
description: "A model's thinking, behind a button that says how long it took."
---

## Usage

Pass the `duration` in seconds once the model is done.

::example{name="reasoning/usage"}

## While it streams

With `streaming` set it's open and its label pulses. When you unset it, it closes by itself, unless the reader has opened or closed it.

::example{name="reasoning/while-it-streams"}

The model's thinking, behind a button that says how long it took (the `open` model). It opens by itself while `streaming` and closes after, until the reader opens or closes it.

## Import

:::frameworks

**React**

```ts
import { Reasoning } from "@butterui/react";
```

**Vue**

```ts
import { Reasoning } from "@butterui/vue";
```

**Svelte**

```ts
import { Reasoning } from "@butterui/svelte";
```

**Solid**

```ts
import { Reasoning } from "@butterui/solid";
```

**Qwik**

```ts
import { Reasoning } from "@butterui/qwik";
```

**Angular**

```ts
import { Reasoning } from "@butterui/angular";
```

**Astro**

```ts
import { Reasoning } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Reasoning } from "@butterui/react";

export function Example() {
  return (
    <Reasoning duration={8} className="max-w-md">
      <p>
        The user has leeks and eggs. A frittata uses both and needs one pan. Leeks take longer than the eggs, so they go in first.
      </p>
    </Reasoning>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Reasoning } from "@butterui/vue";
</script>

<template>
  <Reasoning :duration="8" class="max-w-md">
    <p>
      The user has leeks and eggs. A frittata uses both and needs one pan. Leeks take longer than the eggs, so they go in first.
    </p>
  </Reasoning>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Reasoning } from "@butterui/svelte";
</script>

<Reasoning duration={8} class="max-w-md">
  <p>
    The user has leeks and eggs. A frittata uses both and needs one pan. Leeks take longer than the eggs, so they go in first.
  </p>
</Reasoning>
```

**Solid**

```tsx
import { Reasoning } from "@butterui/solid";

export function Example() {
  return (
    <Reasoning duration={8} class="max-w-md">
      <p>
        The user has leeks and eggs. A frittata uses both and needs one pan. Leeks take longer than the eggs, so they go in first.
      </p>
    </Reasoning>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Reasoning } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Reasoning duration={8} class="max-w-md">
      <p>
        The user has leeks and eggs. A frittata uses both and needs one pan. Leeks take longer than the eggs, so they go in first.
      </p>
    </Reasoning>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Reasoning } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Reasoning],
  template: `
    <uf-reasoning [duration]="8" class="max-w-md">
      <p>
        The user has leeks and eggs. A frittata uses both and needs one pan. Leeks take longer than the eggs, so they go in first.
      </p>
    </uf-reasoning>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Reasoning } from "@butterui/astro";
---

<Reasoning duration={8} class="max-w-md">
  <p>
    The user has leeks and eggs. A frittata uses both and needs one pan. Leeks take longer than the eggs, so they go in first.
  </p>
</Reasoning>
```

:::

## While it streams code

:::frameworks

**React**

```tsx
import { Reasoning } from "@butterui/react";

export function Example() {
  return (
    <Reasoning streaming className="max-w-md">
      <p>The user has leeks and eggs. A frittata uses both and needs</p>
    </Reasoning>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Reasoning } from "@butterui/vue";
</script>

<template>
  <Reasoning streaming class="max-w-md">
    <p>The user has leeks and eggs. A frittata uses both and needs</p>
  </Reasoning>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Reasoning } from "@butterui/svelte";
</script>

<Reasoning streaming class="max-w-md">
  <p>The user has leeks and eggs. A frittata uses both and needs</p>
</Reasoning>
```

**Solid**

```tsx
import { Reasoning } from "@butterui/solid";

export function Example() {
  return (
    <Reasoning streaming class="max-w-md">
      <p>The user has leeks and eggs. A frittata uses both and needs</p>
    </Reasoning>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Reasoning } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Reasoning streaming class="max-w-md">
      <p>The user has leeks and eggs. A frittata uses both and needs</p>
    </Reasoning>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Reasoning } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Reasoning],
  template: `
    <uf-reasoning [streaming]="true" class="max-w-md">
      <p>The user has leeks and eggs. A frittata uses both and needs</p>
    </uf-reasoning>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Reasoning } from "@butterui/astro";
---

<Reasoning streaming class="max-w-md">
  <p>The user has leeks and eggs. A frittata uses both and needs</p>
</Reasoning>
```

:::

For a list of steps with their own icons and statuses, use [Chain of Thought](/docs/components/chain-of-thought/). `label` and `streamingLabel` replace the button's text, for other languages. In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-streaming`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="reasoning"][data-streaming] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `streaming` | `boolean` | `false` | The model is still thinking. The text stays open until it's done, then closes. |
| `duration` | `number` | — | How many seconds it thought for, shown once it's done. |
| `label` | `string` | — | The button's text once it's done, in place of "Thought for 8 seconds". |
| `streamingLabel` | `string` | `"Thinking…"` | The button's text while it's thinking. |
| `defaultOpen` | `boolean` | `false` | Open at first, when the `open` model isn't bound. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"reasoning"` | Names the part, on its root element. |
| `data-streaming` | present or absent | Present while `streaming` is true. |

Inside it:

- `[data-slot="reasoning-text"]`: The reasoning text.

Angular selector: `<uf-reasoning>`
