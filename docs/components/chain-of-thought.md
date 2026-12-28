---
title: Chain of Thought
description: "The steps a model took to reach its answer, behind a button."
---

Put a `ChainOfThoughtStep` in for each step. `status` is `pending`, `running`, `waiting`, `complete` (the default), `error` or `cancelled`, and sets the icon. Pass your own `icon` to show the kind of step instead. A step's content shows below its text.

::example{name="chain-of-thought/usage"}

The steps a model took to reach its answer, as ChainOfThoughtSteps behind a button (the `open` model).

One step of a ChainOfThought. Its content shows below the text: sources, badges or an image.

## Import

:::frameworks

**React**

```ts
import { ChainOfThought, ChainOfThoughtStep } from "@butterui/react";
```

**Vue**

```ts
import { ChainOfThought, ChainOfThoughtStep } from "@butterui/vue";
```

**Svelte**

```ts
import { ChainOfThought, ChainOfThoughtStep } from "@butterui/svelte";
```

**Solid**

```ts
import { ChainOfThought, ChainOfThoughtStep } from "@butterui/solid";
```

**Qwik**

```ts
import { ChainOfThought, ChainOfThoughtStep } from "@butterui/qwik";
```

**Angular**

```ts
import { ChainOfThought, ChainOfThoughtStep } from "@butterui/angular";
```

**Astro**

```ts
import { ChainOfThought, ChainOfThoughtStep } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Badge, ChainOfThought, ChainOfThoughtStep } from "@butterui/react";
import { Search01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <ChainOfThought defaultOpen className="max-w-md">
      <ChainOfThoughtStep
        icon={Search01Icon}
        label="Searched for tide tables"
        description="Found 3 pages"
      >
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="secondary">noaa.gov</Badge>
          <Badge variant="secondary">tide-forecast.com</Badge>
        </div>
      </ChainOfThoughtStep>
      <ChainOfThoughtStep label="Compared Saturday and Sunday" />
      <ChainOfThoughtStep status="running" label="Checking the wind" />
      <ChainOfThoughtStep status="pending" label="Pick a launch time" />
    </ChainOfThought>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Badge, ChainOfThought, ChainOfThoughtStep } from "@butterui/vue";
import { Search01Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <ChainOfThought defaultOpen class="max-w-md">
    <ChainOfThoughtStep
      :icon="Search01Icon"
      label="Searched for tide tables"
      description="Found 3 pages"
    >
      <div class="flex flex-wrap gap-1.5">
        <Badge variant="secondary">noaa.gov</Badge>
        <Badge variant="secondary">tide-forecast.com</Badge>
      </div>
    </ChainOfThoughtStep>
    <ChainOfThoughtStep label="Compared Saturday and Sunday" />
    <ChainOfThoughtStep status="running" label="Checking the wind" />
    <ChainOfThoughtStep status="pending" label="Pick a launch time" />
  </ChainOfThought>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Badge, ChainOfThought, ChainOfThoughtStep } from "@butterui/svelte";
  import { Search01Icon } from "@hugeicons/core-free-icons";
</script>

<ChainOfThought defaultOpen class="max-w-md">
  <ChainOfThoughtStep
    icon={Search01Icon}
    label="Searched for tide tables"
    description="Found 3 pages"
  >
    <div class="flex flex-wrap gap-1.5">
      <Badge variant="secondary">noaa.gov</Badge>
      <Badge variant="secondary">tide-forecast.com</Badge>
    </div>
  </ChainOfThoughtStep>
  <ChainOfThoughtStep label="Compared Saturday and Sunday" />
  <ChainOfThoughtStep status="running" label="Checking the wind" />
  <ChainOfThoughtStep status="pending" label="Pick a launch time" />
</ChainOfThought>
```

**Solid**

```tsx
import { Badge, ChainOfThought, ChainOfThoughtStep } from "@butterui/solid";
import { Search01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <ChainOfThought defaultOpen class="max-w-md">
      <ChainOfThoughtStep
        icon={Search01Icon}
        label="Searched for tide tables"
        description="Found 3 pages"
      >
        <div class="flex flex-wrap gap-1.5">
          <Badge variant="secondary">noaa.gov</Badge>
          <Badge variant="secondary">tide-forecast.com</Badge>
        </div>
      </ChainOfThoughtStep>
      <ChainOfThoughtStep label="Compared Saturday and Sunday" />
      <ChainOfThoughtStep status="running" label="Checking the wind" />
      <ChainOfThoughtStep status="pending" label="Pick a launch time" />
    </ChainOfThought>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Badge, ChainOfThought, ChainOfThoughtStep } from "@butterui/qwik";
import { Search01Icon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <ChainOfThought defaultOpen class="max-w-md">
      <ChainOfThoughtStep
        icon={Search01Icon}
        label="Searched for tide tables"
        description="Found 3 pages"
      >
        <div class="flex flex-wrap gap-1.5">
          <Badge variant="secondary">noaa.gov</Badge>
          <Badge variant="secondary">tide-forecast.com</Badge>
        </div>
      </ChainOfThoughtStep>
      <ChainOfThoughtStep label="Compared Saturday and Sunday" />
      <ChainOfThoughtStep status="running" label="Checking the wind" />
      <ChainOfThoughtStep status="pending" label="Pick a launch time" />
    </ChainOfThought>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Badge, ChainOfThought, ChainOfThoughtStep } from "@butterui/angular";
import { Search01Icon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Badge, ChainOfThought, ChainOfThoughtStep],
  template: `
    <uf-chain-of-thought [defaultOpen]="true" class="max-w-md">
      <uf-chain-of-thought-step
        [icon]="Search01Icon"
        label="Searched for tide tables"
        description="Found 3 pages"
      >
        <div class="flex flex-wrap gap-1.5">
          <uf-badge variant="secondary">noaa.gov</uf-badge>
          <uf-badge variant="secondary">tide-forecast.com</uf-badge>
        </div>
      </uf-chain-of-thought-step>
      <uf-chain-of-thought-step label="Compared Saturday and Sunday" />
      <uf-chain-of-thought-step status="running" label="Checking the wind" />
      <uf-chain-of-thought-step status="pending" label="Pick a launch time" />
    </uf-chain-of-thought>
  `,
})
export class Example {
  protected readonly Search01Icon = Search01Icon;
}
```

**Astro**

```astro
---
import { Badge, ChainOfThought, ChainOfThoughtStep } from "@butterui/astro";
import { Search01Icon } from "@hugeicons/core-free-icons";
---

<ChainOfThought defaultOpen class="max-w-md">
  <ChainOfThoughtStep
    icon={Search01Icon}
    label="Searched for tide tables"
    description="Found 3 pages"
  >
    <div class="flex flex-wrap gap-1.5">
      <Badge variant="secondary">noaa.gov</Badge>
      <Badge variant="secondary">tide-forecast.com</Badge>
    </div>
  </ChainOfThoughtStep>
  <ChainOfThoughtStep label="Compared Saturday and Sunday" />
  <ChainOfThoughtStep status="running" label="Checking the wind" />
  <ChainOfThoughtStep status="pending" label="Pick a launch time" />
</ChainOfThought>
```

:::

Set `streaming` while the model is still working, and the label pulses. For one block of the model's own thinking, rather than steps, use [Reasoning](/docs/components/reasoning/). In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-streaming` and `data-status`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="chain-of-thought"][data-streaming] {
  /* your styles */
}
```

## API reference

### ChainOfThought

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Chain of thought"` | The text of the button that shows the steps. |
| `streaming` | `boolean` | `false` | The model is still working: the label pulses. |
| `defaultOpen` | `boolean` | `false` | Open at first, when the `open` model isn't bound. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"chain-of-thought"` | Names the part, on its root element. |
| `data-streaming` | present or absent | Present while `streaming` is true. |

Angular selector: `<uf-chain-of-thought>`

### ChainOfThoughtStep

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` * | `string` | — | What the step did. |
| `description` | `string` | — | More about the step, below the label. |
| `status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | `"complete"` | Where the work stands. Sets the icon, and its text for screen readers. |
| `statusLabel` | `string` | — | The status in words, for screen readers. |
| `icon` | `HugeIconData` | — | An icon for the kind of step, such as a search, in place of the status icon. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"chain-of-thought-step"` | Names the part, on its root element. |
| `data-status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | The `status` prop. |

Angular selector: `<uf-chain-of-thought-step>`
