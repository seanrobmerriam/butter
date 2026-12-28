---
title: Sources
description: "The pages an answer drew on, behind a button that counts them."
---

The sources are data. Each links to its `url` in a new tab.

::example{name="sources/usage"}

The pages an answer drew on, as a numbered list of links behind a button (the `open` model).

## Import

:::frameworks

**React**

```ts
import { Sources } from "@butterui/react";
```

**Vue**

```ts
import { Sources } from "@butterui/vue";
```

**Svelte**

```ts
import { Sources } from "@butterui/svelte";
```

**Solid**

```ts
import { Sources } from "@butterui/solid";
```

**Qwik**

```ts
import { Sources } from "@butterui/qwik";
```

**Angular**

```ts
import { Sources } from "@butterui/angular";
```

**Astro**

```ts
import { Sources } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Sources } from "@butterui/react";

const sources = [
  { title: "Honey bees and pollination", url: "https://www.example.org/bees/pollination" },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
  { title: "Keeping bees in a city", url: "https://example.net/city-bees" },
];

export function Example() {
  return (
    <Sources sources={sources} defaultOpen className="max-w-md" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Sources } from "@butterui/vue";

const sources = [
  { title: "Honey bees and pollination", url: "https://www.example.org/bees/pollination" },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
  { title: "Keeping bees in a city", url: "https://example.net/city-bees" },
];
</script>

<template>
  <Sources :sources="sources" defaultOpen class="max-w-md" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Sources } from "@butterui/svelte";

  const sources = [
    { title: "Honey bees and pollination", url: "https://www.example.org/bees/pollination" },
    { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
    { title: "Keeping bees in a city", url: "https://example.net/city-bees" },
  ];
</script>

<Sources sources={sources} defaultOpen class="max-w-md" />
```

**Solid**

```tsx
import { Sources } from "@butterui/solid";

const sources = [
  { title: "Honey bees and pollination", url: "https://www.example.org/bees/pollination" },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
  { title: "Keeping bees in a city", url: "https://example.net/city-bees" },
];

export function Example() {
  return (
    <Sources sources={sources} defaultOpen class="max-w-md" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Sources } from "@butterui/qwik";

const sources = [
  { title: "Honey bees and pollination", url: "https://www.example.org/bees/pollination" },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
  { title: "Keeping bees in a city", url: "https://example.net/city-bees" },
];

export const Example = component$(() => {
  return (
    <Sources sources={sources} defaultOpen class="max-w-md" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Sources } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Sources],
  template: `
    <uf-sources [sources]="sources" [defaultOpen]="true" class="max-w-md" />
  `,
})
export class Example {
  protected readonly sources = [
    { title: "Honey bees and pollination", url: "https://www.example.org/bees/pollination" },
    { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
    { title: "Keeping bees in a city", url: "https://example.net/city-bees" },
  ];
}
```

**Astro**

```astro
---
import { Sources } from "@butterui/astro";

const sources = [
  { title: "Honey bees and pollination", url: "https://www.example.org/bees/pollination" },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
  { title: "Keeping bees in a city", url: "https://example.net/city-bees" },
];
---

<Sources sources={sources} defaultOpen class="max-w-md" />
```

:::

Sources often come from a model or a web page, so only `http`, `https`, `mailto` and relative URLs become links. To tie a source to the words it backs, use [Inline Citation](/docs/components/inline-citation/). In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="sources"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sources` * | `SourceItem[]` | — | The pages the answer drew on, in order. |
| `label` | `string` | — | The button's text, in place of "Used 3 sources". |
| `defaultOpen` | `boolean` | `false` | Open at first, when the `open` model isn't bound. |

\* Required.

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"sources"` | Names the part, on its root element. |

Inside it:

- `[data-slot="sources-list"]`: The list.
- `[data-slot="source"]`: Each source.

Angular selector: `<uf-sources>`

### Types

```ts
export interface SourceItem {
  title: string;
  /** Where it links to. Only `http`, `https`, `mailto` and relative URLs become links. */
  url: string;
}
```
