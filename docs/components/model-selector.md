---
title: Model Selector
description: "Picks a model from a searchable list, grouped by provider."
---

Bind the `value` model, or set `defaultValue`. Models with the same `provider` are listed together, in the order you give them.

::example{name="model-selector/usage"}

Picks the model to use (the `value` model) from a searchable list, grouped by provider.

## Import

:::frameworks

**React**

```ts
import { ModelSelector } from "@butterui/react";
```

**Vue**

```ts
import { ModelSelector } from "@butterui/vue";
```

**Svelte**

```ts
import { ModelSelector } from "@butterui/svelte";
```

**Solid**

```ts
import { ModelSelector } from "@butterui/solid";
```

**Qwik**

```ts
import { ModelSelector } from "@butterui/qwik";
```

**Angular**

```ts
import { ModelSelector } from "@butterui/angular";
```

**Astro**

```ts
import { ModelSelector } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { ModelSelector } from "@butterui/react";

const models = [
  { value: "swift-2", label: "Swift 2", provider: "Northwind", description: "Quick answers", meta: "128K" },
  { value: "deep-2", label: "Deep 2", provider: "Northwind", description: "Long, careful work", meta: "1M" },
  { value: "atlas", label: "Atlas", provider: "Contoso", description: "Images and text", meta: "200K" },
  { value: "atlas-mini", label: "Atlas Mini", provider: "Contoso", disabled: true },
];

export function Example() {
  return (
    <ModelSelector models={models} defaultValue="swift-2" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { ModelSelector } from "@butterui/vue";

const models = [
  { value: "swift-2", label: "Swift 2", provider: "Northwind", description: "Quick answers", meta: "128K" },
  { value: "deep-2", label: "Deep 2", provider: "Northwind", description: "Long, careful work", meta: "1M" },
  { value: "atlas", label: "Atlas", provider: "Contoso", description: "Images and text", meta: "200K" },
  { value: "atlas-mini", label: "Atlas Mini", provider: "Contoso", disabled: true },
];
</script>

<template>
  <ModelSelector :models="models" defaultValue="swift-2" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { ModelSelector } from "@butterui/svelte";

  const models = [
    { value: "swift-2", label: "Swift 2", provider: "Northwind", description: "Quick answers", meta: "128K" },
    { value: "deep-2", label: "Deep 2", provider: "Northwind", description: "Long, careful work", meta: "1M" },
    { value: "atlas", label: "Atlas", provider: "Contoso", description: "Images and text", meta: "200K" },
    { value: "atlas-mini", label: "Atlas Mini", provider: "Contoso", disabled: true },
  ];
</script>

<ModelSelector models={models} defaultValue="swift-2" />
```

**Solid**

```tsx
import { ModelSelector } from "@butterui/solid";

const models = [
  { value: "swift-2", label: "Swift 2", provider: "Northwind", description: "Quick answers", meta: "128K" },
  { value: "deep-2", label: "Deep 2", provider: "Northwind", description: "Long, careful work", meta: "1M" },
  { value: "atlas", label: "Atlas", provider: "Contoso", description: "Images and text", meta: "200K" },
  { value: "atlas-mini", label: "Atlas Mini", provider: "Contoso", disabled: true },
];

export function Example() {
  return (
    <ModelSelector models={models} defaultValue="swift-2" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { ModelSelector } from "@butterui/qwik";

const models = [
  { value: "swift-2", label: "Swift 2", provider: "Northwind", description: "Quick answers", meta: "128K" },
  { value: "deep-2", label: "Deep 2", provider: "Northwind", description: "Long, careful work", meta: "1M" },
  { value: "atlas", label: "Atlas", provider: "Contoso", description: "Images and text", meta: "200K" },
  { value: "atlas-mini", label: "Atlas Mini", provider: "Contoso", disabled: true },
];

export const Example = component$(() => {
  return (
    <ModelSelector models={models} defaultValue="swift-2" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { ModelSelector } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [ModelSelector],
  template: `
    <uf-model-selector [models]="models" defaultValue="swift-2" />
  `,
})
export class Example {
  protected readonly models = [
    { value: "swift-2", label: "Swift 2", provider: "Northwind", description: "Quick answers", meta: "128K" },
    { value: "deep-2", label: "Deep 2", provider: "Northwind", description: "Long, careful work", meta: "1M" },
    { value: "atlas", label: "Atlas", provider: "Contoso", description: "Images and text", meta: "200K" },
    { value: "atlas-mini", label: "Atlas Mini", provider: "Contoso", disabled: true },
  ];
}
```

**Astro**

```astro
---
import { ModelSelector } from "@butterui/astro";

const models = [
  { value: "swift-2", label: "Swift 2", provider: "Northwind", description: "Quick answers", meta: "128K" },
  { value: "deep-2", label: "Deep 2", provider: "Northwind", description: "Long, careful work", meta: "1M" },
  { value: "atlas", label: "Atlas", provider: "Contoso", description: "Images and text", meta: "200K" },
  { value: "atlas-mini", label: "Atlas Mini", provider: "Contoso", disabled: true },
];
---

<ModelSelector models={models} defaultValue="swift-2" />
```

:::

It's a [Combobox](/docs/components/combobox/) in a size that fits a PromptInput's `tools` slot; there, set `side` to `"top"` so the list opens upwards. In Astro, it dispatches a `valuechange` DOM event with `{ value }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="model-selector"][data-size="default"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `models` * | `ModelOption[]` | — | The models to choose from. |
| `defaultValue` | `string` | `""` | The model chosen at first, when the `value` model isn't bound. |
| `placeholder` | `string` | `"Choose a model"` | Shown while no model is chosen. |
| `searchPlaceholder` | `string` | `"Search models..."` | Placeholder for the search field. |
| `emptyMessage` | `string` | `"No models found."` | Shown when no option matches the search. |
| `name` | `string` | — | The form field name the value is submitted under. |
| `id` | `string` | — | The button's id, so a label's `for` can name it. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"sm"` | The component's size. |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | `"bottom"` | The side of the button the list opens on. Use `top` in a prompt at the bottom of the page. |

\* Required.

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The chosen model's `value`; empty when none is chosen. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"model-selector"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-model-selector>`

### Types

```ts
export interface ModelOption {
  /** The id the choice reports, such as the one your API takes. */
  value: string;
  /** The model's name. */
  label: string;
  /** Who makes it. Models from one provider are listed together under its name. */
  provider?: string;
  /** What it's good at, in a few words. */
  description?: string;
  /** A short fact at the end of the row, such as the context window. */
  meta?: string;
  disabled?: boolean;
}
```
