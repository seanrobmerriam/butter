---
title: Inline Citation
description: "Text with a badge that names its source, and a card with the details."
---

Wrap the words a source backs. The badge names the first source's site and counts the rest; hover or focus it to see each one. It's made of inline elements, so it fits in a paragraph.

::example{name="inline-citation/usage"}

Text with a badge that names its source. Hovering or focusing the badge opens a card with each source's title, link and quote. Every part is an inline element, so it fits in a paragraph.

## Import

:::frameworks

**React**

```ts
import { InlineCitation } from "@butterui/react";
```

**Vue**

```ts
import { InlineCitation } from "@butterui/vue";
```

**Svelte**

```ts
import { InlineCitation } from "@butterui/svelte";
```

**Solid**

```ts
import { InlineCitation } from "@butterui/solid";
```

**Qwik**

```ts
import { InlineCitation } from "@butterui/qwik";
```

**Angular**

```ts
import { InlineCitation } from "@butterui/angular";
```

**Astro**

```ts
import { InlineCitation } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { InlineCitation } from "@butterui/react";

const sources = [
  {
    title: "Honey bees and pollination",
    url: "https://www.example.org/bees/pollination",
    description: "How a colony shares out its foraging.",
    quote: "A forager visits up to a hundred flowers on one trip.",
  },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
];

export function Example() {
  return (
    <p className="max-w-md text-sm leading-relaxed">
      <InlineCitation sources={sources}>
        One bee can visit a hundred flowers before it goes home.
      </InlineCitation>
      A colony makes thousands of those trips a day.
    </p>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { InlineCitation } from "@butterui/vue";

const sources = [
  {
    title: "Honey bees and pollination",
    url: "https://www.example.org/bees/pollination",
    description: "How a colony shares out its foraging.",
    quote: "A forager visits up to a hundred flowers on one trip.",
  },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
];
</script>

<template>
  <p class="max-w-md text-sm leading-relaxed">
    <InlineCitation :sources="sources">
      One bee can visit a hundred flowers before it goes home.
    </InlineCitation>
    A colony makes thousands of those trips a day.
  </p>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { InlineCitation } from "@butterui/svelte";

  const sources = [
    {
      title: "Honey bees and pollination",
      url: "https://www.example.org/bees/pollination",
      description: "How a colony shares out its foraging.",
      quote: "A forager visits up to a hundred flowers on one trip.",
    },
    { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
  ];
</script>

<p class="max-w-md text-sm leading-relaxed">
  <InlineCitation sources={sources}>
    One bee can visit a hundred flowers before it goes home.
  </InlineCitation>
  A colony makes thousands of those trips a day.
</p>
```

**Solid**

```tsx
import { InlineCitation } from "@butterui/solid";

const sources = [
  {
    title: "Honey bees and pollination",
    url: "https://www.example.org/bees/pollination",
    description: "How a colony shares out its foraging.",
    quote: "A forager visits up to a hundred flowers on one trip.",
  },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
];

export function Example() {
  return (
    <p class="max-w-md text-sm leading-relaxed">
      <InlineCitation sources={sources}>
        One bee can visit a hundred flowers before it goes home.
      </InlineCitation>
      A colony makes thousands of those trips a day.
    </p>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { InlineCitation } from "@butterui/qwik";

const sources = [
  {
    title: "Honey bees and pollination",
    url: "https://www.example.org/bees/pollination",
    description: "How a colony shares out its foraging.",
    quote: "A forager visits up to a hundred flowers on one trip.",
  },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
];

export const Example = component$(() => {
  return (
    <p class="max-w-md text-sm leading-relaxed">
      <InlineCitation sources={sources}>
        One bee can visit a hundred flowers before it goes home.
      </InlineCitation>
      A colony makes thousands of those trips a day.
    </p>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { InlineCitation } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [InlineCitation],
  template: `
    <p class="max-w-md text-sm leading-relaxed">
      <uf-inline-citation [sources]="sources">
        One bee can visit a hundred flowers before it goes home.
      </uf-inline-citation>
      A colony makes thousands of those trips a day.
    </p>
  `,
})
export class Example {
  protected readonly sources = [
    {
      title: "Honey bees and pollination",
      url: "https://www.example.org/bees/pollination",
      description: "How a colony shares out its foraging.",
      quote: "A forager visits up to a hundred flowers on one trip.",
    },
    { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
  ];
}
```

**Astro**

```astro
---
import { InlineCitation } from "@butterui/astro";

const sources = [
  {
    title: "Honey bees and pollination",
    url: "https://www.example.org/bees/pollination",
    description: "How a colony shares out its foraging.",
    quote: "A forager visits up to a hundred flowers on one trip.",
  },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
];
---

<p class="max-w-md text-sm leading-relaxed">
  <InlineCitation sources={sources}>
    One bee can visit a hundred flowers before it goes home.
  </InlineCitation>
  A colony makes thousands of those trips a day.
</p>
```

:::

Sources often come from a model or a web page, so only `http`, `https`, `mailto` and relative URLs become links. For a list of everything an answer used, see [Sources](/docs/components/sources/).

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="inline-citation"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sources` * | `CitationSource[]` | — | The pages that back the text. |
| `label` | `string` | — | The badge's text, in place of the first source's site. |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | `"bottom"` | The side of the badge the card opens on. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | How the panel lines up with its trigger. |

\* Required.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"inline-citation"` | Names the part, on its root element. |

Inside it:

- `[data-slot="inline-citation-text"]`: The cited text.
- `[data-slot="inline-citation-badge"]`: The badge that opens the sources.
- `[data-slot="inline-citation-source"]`: Each source in the card.

Angular selector: `<uf-inline-citation>`

### Types

```ts
export interface CitationSource {
  title: string;
  /** Where it links to. Only `http`, `https`, `mailto` and relative URLs become links. */
  url: string;
  /** What the page says, in a sentence. */
  description?: string;
  /** The words the claim rests on. */
  quote?: string;
}
```
