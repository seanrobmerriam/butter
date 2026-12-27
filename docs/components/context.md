---
title: Context
description: "Shows how full a model's context window is."
---

## Usage

Pass the tokens `used` and the `max` the model takes. Hover or focus it for the breakdown in `usage`, with costs if you have them.

::example{name="context/usage"}

## Nearly full

The ring and the bar turn to the warning colour at 80%, and to the destructive one at 95%.

::example{name="context/nearly-full"}

How full the model's context window is: a small ring and a percentage, with a card on hover or focus that breaks it down. The ring and bar turn to the warning colour at 80% and the destructive one at 95%. Its content shows at the end of the card.

## Import

:::frameworks

**React**

```ts
import { Context } from "@butterui/react";
```

**Vue**

```ts
import { Context } from "@butterui/vue";
```

**Svelte**

```ts
import { Context } from "@butterui/svelte";
```

**Solid**

```ts
import { Context } from "@butterui/solid";
```

**Qwik**

```ts
import { Context } from "@butterui/qwik";
```

**Angular**

```ts
import { Context } from "@butterui/angular";
```

**Astro**

```ts
import { Context } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Context } from "@butterui/react";

const usage = [
  { label: "Input", tokens: 61200, cost: 0.18 },
  { label: "Output", tokens: 8400, cost: 0.13 },
  { label: "Cached", tokens: 14400, cost: 0.004 },
];

export function Example() {
  return (
    <Context used={84000} max={200000} usage={usage} cost={0.314} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Context } from "@butterui/vue";

const usage = [
  { label: "Input", tokens: 61200, cost: 0.18 },
  { label: "Output", tokens: 8400, cost: 0.13 },
  { label: "Cached", tokens: 14400, cost: 0.004 },
];
</script>

<template>
  <Context :used="84000" :max="200000" :usage="usage" :cost="0.314" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Context } from "@butterui/svelte";

  const usage = [
    { label: "Input", tokens: 61200, cost: 0.18 },
    { label: "Output", tokens: 8400, cost: 0.13 },
    { label: "Cached", tokens: 14400, cost: 0.004 },
  ];
</script>

<Context used={84000} max={200000} usage={usage} cost={0.314} />
```

**Solid**

```tsx
import { Context } from "@butterui/solid";

const usage = [
  { label: "Input", tokens: 61200, cost: 0.18 },
  { label: "Output", tokens: 8400, cost: 0.13 },
  { label: "Cached", tokens: 14400, cost: 0.004 },
];

export function Example() {
  return (
    <Context used={84000} max={200000} usage={usage} cost={0.314} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Context } from "@butterui/qwik";

const usage = [
  { label: "Input", tokens: 61200, cost: 0.18 },
  { label: "Output", tokens: 8400, cost: 0.13 },
  { label: "Cached", tokens: 14400, cost: 0.004 },
];

export const Example = component$(() => {
  return (
    <Context used={84000} max={200000} usage={usage} cost={0.314} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Context } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Context],
  template: `
    <uf-context [used]="84000" [max]="200000" [usage]="usage" [cost]="0.314" />
  `,
})
export class Example {
  protected readonly usage = [
    { label: "Input", tokens: 61200, cost: 0.18 },
    { label: "Output", tokens: 8400, cost: 0.13 },
    { label: "Cached", tokens: 14400, cost: 0.004 },
  ];
}
```

**Astro**

```astro
---
import { Context } from "@butterui/astro";

const usage = [
  { label: "Input", tokens: 61200, cost: 0.18 },
  { label: "Output", tokens: 8400, cost: 0.13 },
  { label: "Cached", tokens: 14400, cost: 0.004 },
];
---

<Context used={84000} max={200000} usage={usage} cost={0.314} />
```

:::

## Nearly full code

:::frameworks

**React**

```tsx
import { Context } from "@butterui/react";

export function Example() {
  return (
    <div className="flex gap-4">
      <Context used={168000} max={200000} />
      <Context used={194000} max={200000} />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Context } from "@butterui/vue";
</script>

<template>
  <div class="flex gap-4">
    <Context :used="168000" :max="200000" />
    <Context :used="194000" :max="200000" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Context } from "@butterui/svelte";
</script>

<div class="flex gap-4">
  <Context used={168000} max={200000} />
  <Context used={194000} max={200000} />
</div>
```

**Solid**

```tsx
import { Context } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex gap-4">
      <Context used={168000} max={200000} />
      <Context used={194000} max={200000} />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Context } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex gap-4">
      <Context used={168000} max={200000} />
      <Context used={194000} max={200000} />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Context } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Context],
  template: `
    <div class="flex gap-4">
      <uf-context [used]="168000" [max]="200000" />
      <uf-context [used]="194000" [max]="200000" />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Context } from "@butterui/astro";
---

<div class="flex gap-4">
  <Context used={168000} max={200000} />
  <Context used={194000} max={200000} />
</div>
```

:::

The card opens above the button by default, since it usually sits by a prompt at the bottom of the page. Set `side` and `align` to move it.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="context"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `used` * | `number` | — | Tokens used so far. |
| `max` * | `number` | — | Tokens the model's context window holds. |
| `usage` | `ContextUsage[]` | `[]` | What used them, a row each. |
| `cost` | `number` | — | What the conversation has cost so far, in `currency`. |
| `currency` | `string` | `"USD"` | The currency of the costs, as an ISO 4217 code. |
| `label` | `string` | `"Context window"` | What it measures, for the card's heading and screen readers. |
| `costLabel` | `string` | `"Total cost"` | The text beside the total cost. |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | `"top"` | The side of the button the card opens on. |
| `align` | `"start" \| "center" \| "end"` | `"end"` | How the panel lines up with its trigger. |

\* Required.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context"` | Names the part, on its root element. |

Angular selector: `<uf-context>`

### Types

```ts
export interface ContextUsage {
  /** What used the tokens, such as "Input" or "Tools". */
  label: string;
  tokens: number;
  /** What they cost, in `currency`. */
  cost?: number;
}
```
