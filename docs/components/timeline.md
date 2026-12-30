---
title: Timeline
description: "A vertical list of events in time order."
---

## Usage

The items are data. Mark the current one `active`, which fills its dot and sets `aria-current="step"`. Give `level` to make the titles headings for screen readers.

::example{name="timeline/usage"}

## Sizes

`size` sets the dot, spacing and text size: `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="timeline/sizes"}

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

## Usage code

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
    <Timeline items={items} level={3} />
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
  <Timeline :items="items" :level="3" />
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

<Timeline items={items} level={3} />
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
    <Timeline items={items} level={3} />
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
    <Timeline items={items} level={3} />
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
    <uf-timeline [items]="items" [level]="3" />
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

<Timeline items={items} level={3} />
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Timeline } from "@butterui/react";

const items = [
  { title: "Draft", time: "Mon" },
  { title: "Review", time: "Tue", active: true },
  { title: "Publish", time: "Wed" },
];

export function Example() {
  return (
    <div className="grid w-full grid-cols-3 gap-6">
      <Timeline items={items} size="xs" />
      <Timeline items={items} size="default" />
      <Timeline items={items} size="xl" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Timeline } from "@butterui/vue";

const items = [
  { title: "Draft", time: "Mon" },
  { title: "Review", time: "Tue", active: true },
  { title: "Publish", time: "Wed" },
];
</script>

<template>
  <div class="grid w-full grid-cols-3 gap-6">
    <Timeline :items="items" size="xs" />
    <Timeline :items="items" size="default" />
    <Timeline :items="items" size="xl" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Timeline } from "@butterui/svelte";

  const items = [
    { title: "Draft", time: "Mon" },
    { title: "Review", time: "Tue", active: true },
    { title: "Publish", time: "Wed" },
  ];
</script>

<div class="grid w-full grid-cols-3 gap-6">
  <Timeline items={items} size="xs" />
  <Timeline items={items} size="default" />
  <Timeline items={items} size="xl" />
</div>
```

**Solid**

```tsx
import { Timeline } from "@butterui/solid";

const items = [
  { title: "Draft", time: "Mon" },
  { title: "Review", time: "Tue", active: true },
  { title: "Publish", time: "Wed" },
];

export function Example() {
  return (
    <div class="grid w-full grid-cols-3 gap-6">
      <Timeline items={items} size="xs" />
      <Timeline items={items} size="default" />
      <Timeline items={items} size="xl" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Timeline } from "@butterui/qwik";

const items = [
  { title: "Draft", time: "Mon" },
  { title: "Review", time: "Tue", active: true },
  { title: "Publish", time: "Wed" },
];

export const Example = component$(() => {
  return (
    <div class="grid w-full grid-cols-3 gap-6">
      <Timeline items={items} size="xs" />
      <Timeline items={items} size="default" />
      <Timeline items={items} size="xl" />
    </div>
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
    <div class="grid w-full grid-cols-3 gap-6">
      <uf-timeline [items]="items" size="xs" />
      <uf-timeline [items]="items" size="default" />
      <uf-timeline [items]="items" size="xl" />
    </div>
  `,
})
export class Example {
  protected readonly items = [
    { title: "Draft", time: "Mon" },
    { title: "Review", time: "Tue", active: true },
    { title: "Publish", time: "Wed" },
  ];
}
```

**Astro**

```astro
---
import { Timeline } from "@butterui/astro";

const items = [
  { title: "Draft", time: "Mon" },
  { title: "Review", time: "Tue", active: true },
  { title: "Publish", time: "Wed" },
];
---

<div class="grid w-full grid-cols-3 gap-6">
  <Timeline items={items} size="xs" />
  <Timeline items={items} size="default" />
  <Timeline items={items} size="xl" />
</div>
```

:::

`TimelineTitle`, `TimelineTime` and `TimelineDescription` are building blocks for Timeline's `item` slot, which receives `{ item, index }`.

## Styling

Each part has a `data-slot`, and this component also sets `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="timeline"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Timeline

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `TimelineItemData[]` | — | The items to show, in order. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Dot size, spacing and text size. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | — | Makes each item's title a heading of this level for screen readers. Without it, titles are plain text. |

\* Required.

#### Slots

| Slot | React / Solid prop | Slot props | Description |
| --- | --- | --- | --- |
| `item` | `renderItem` | `{ item: TimelineItemData; index: number }` | Replaces an item's content. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"timeline"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Inside it:

- `[data-slot="timeline-item"]`: Each item. An active item has `data-active`.
- `[data-slot="timeline-dot"]`: An item's dot.

Angular selector: `<uf-timeline>`

### TimelineDescription

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"timeline-description"` | Names the part, on its root element. |

Angular selector: `<uf-timeline-description>`

### TimelineTime

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `datetime` | `string` | — | The time as an ISO string, for the `time` element. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"timeline-time"` | Names the part, on its root element. |

Angular selector: `<uf-timeline-time>`

### TimelineTitle

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | — | Makes the title a heading of this level for screen readers. Without it, the title is plain text. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"timeline-title"` | Names the part, on its root element. |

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
  /** Marks the current step: fills its dot with the primary colour and sets `aria-current="step"`. */
  active?: boolean;
}
```
