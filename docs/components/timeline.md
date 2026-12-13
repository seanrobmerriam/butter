---
title: Timeline
description: "A vertical list of events in time order."
---

The items are data. Mark the current one `active`.

::example{name="timeline/usage"}

A vertical timeline. Its items are data rather than child components, since a list item must be the list's own child. Customize an item's text with the `item` slot (TimelineTitle, TimelineTime and TimelineDescription fit there).

## Import

:::frameworks

**React**

```ts
import { Timeline, TimelineDescription, TimelineTime, TimelineTitle } from "@butterui/react";
```

**Vue**

```ts
import { Timeline, TimelineDescription, TimelineTime, TimelineTitle } from "@butterui/vue";
```

**Svelte**

```ts
import { Timeline, TimelineDescription, TimelineTime, TimelineTitle } from "@butterui/svelte";
```

**Solid**

```ts
import { Timeline, TimelineDescription, TimelineTime, TimelineTitle } from "@butterui/solid";
```

**Qwik**

```ts
import { Timeline, TimelineDescription, TimelineTime, TimelineTitle } from "@butterui/qwik";
```

**Angular**

```ts
import { Timeline, TimelineDescription, TimelineTime, TimelineTitle } from "@butterui/angular";
```

**Astro**

```ts
import { Timeline, TimelineDescription, TimelineTime, TimelineTitle } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Timeline } from "@butterui/react";

const items = [
  { title: "Order placed", time: "Dec 1", datetime: "2026-12-01" },
  { title: "Shipped", time: "Dec 3", datetime: "2026-12-03", description: "Left the warehouse", active: true },
  { title: "Delivered", description: "Expected Dec 5" },
];

export function Example() {
  return (
    <Timeline items={items} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Timeline } from "@butterui/vue";

const items = [
  { title: "Order placed", time: "Dec 1", datetime: "2026-12-01" },
  { title: "Shipped", time: "Dec 3", datetime: "2026-12-03", description: "Left the warehouse", active: true },
  { title: "Delivered", description: "Expected Dec 5" },
];
</script>

<template>
  <Timeline :items="items" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Timeline } from "@butterui/svelte";

  const items = [
    { title: "Order placed", time: "Dec 1", datetime: "2026-12-01" },
    { title: "Shipped", time: "Dec 3", datetime: "2026-12-03", description: "Left the warehouse", active: true },
    { title: "Delivered", description: "Expected Dec 5" },
  ];
</script>

<Timeline items={items} />
```

**Solid**

```tsx
import { Timeline } from "@butterui/solid";

const items = [
  { title: "Order placed", time: "Dec 1", datetime: "2026-12-01" },
  { title: "Shipped", time: "Dec 3", datetime: "2026-12-03", description: "Left the warehouse", active: true },
  { title: "Delivered", description: "Expected Dec 5" },
];

export function Example() {
  return (
    <Timeline items={items} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Timeline } from "@butterui/qwik";

const items = [
  { title: "Order placed", time: "Dec 1", datetime: "2026-12-01" },
  { title: "Shipped", time: "Dec 3", datetime: "2026-12-03", description: "Left the warehouse", active: true },
  { title: "Delivered", description: "Expected Dec 5" },
];

export const Example = component$(() => {
  return (
    <Timeline items={items} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Timeline } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Timeline],
  template: `
    <uf-timeline [items]="items" />
  `,
})
export class Example {
  protected readonly items = [
    { title: "Order placed", time: "Dec 1", datetime: "2026-12-01" },
    { title: "Shipped", time: "Dec 3", datetime: "2026-12-03", description: "Left the warehouse", active: true },
    { title: "Delivered", description: "Expected Dec 5" },
  ];
}
```

**Astro**

```astro
---
import { Timeline } from "@butterui/astro";

const items = [
  { title: "Order placed", time: "Dec 1", datetime: "2026-12-01" },
  { title: "Shipped", time: "Dec 3", datetime: "2026-12-03", description: "Left the warehouse", active: true },
  { title: "Delivered", description: "Expected Dec 5" },
];
---

<Timeline items={items} />
```

:::

`TimelineTitle`, `TimelineTime` and `TimelineDescription` are building blocks for Timeline's `item` slot, which receives `{ item, index }`.

## API reference

### Timeline

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `TimelineItemData[]` | — | The items to show, in order. |

\* Required.

#### Slots

| Slot | React / Solid prop | Slot props | Description |
| --- | --- | --- | --- |
| `item` | `renderItem` | `{ item: TimelineItemData; index: number }` | Replaces an item's content. |

Angular selector: `<uf-timeline>`

### TimelineDescription

Angular selector: `<uf-timeline-description>`

### TimelineTime

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `datetime` | `string` | — | The time as an ISO string, for the `time` element. |

Angular selector: `<uf-timeline-time>`

### TimelineTitle

Angular selector: `<uf-timeline-title>`

### Types

```ts
export interface TimelineItemData {
  title: string;
  /** The time as shown. */
  time?: string;
  /** The time as an ISO string, for the <time> element. */
  datetime?: string;
  description?: string;
  /** Marks the current step — fills the dot with the primary color */
  active?: boolean;
}
```
