---
title: Queue
description: "What's lined up for an agent, such as messages waiting their turn."
---

Group `QueueItem`s in `QueueSection`s, which open and close. `status` sets an item's icon, and a finished one is struck through. Put buttons that act on an item in its `actions` slot.

::example{name="queue/usage"}

What's lined up for an agent, such as messages waiting their turn, in QueueSections.

One item in a QueueSection. Put buttons that act on it, such as Remove, in the `actions` slot.

A group of QueueItems under a heading that opens and closes them (the `open` model).

## Import

:::frameworks

**React**

```ts
import { Queue, QueueItem, QueueSection } from "@butterui/react";
```

**Vue**

```ts
import { Queue, QueueItem, QueueSection } from "@butterui/vue";
```

**Svelte**

```ts
import { Queue, QueueItem, QueueSection } from "@butterui/svelte";
```

**Solid**

```ts
import { Queue, QueueItem, QueueSection } from "@butterui/solid";
```

**Qwik**

```ts
import { Queue, QueueItem, QueueSection } from "@butterui/qwik";
```

**Angular**

```ts
import { Queue, QueueItem, QueueSection } from "@butterui/angular";
```

**Astro**

```ts
import { Queue, QueueItem, QueueSection } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Button, HugeIcon, Queue, QueueItem, QueueSection } from "@butterui/react";
import { Delete02Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Queue label="Work for the agent" className="max-w-md">
      <QueueSection label="Up next" count={2}>
        <QueueItem
          description="Sent 2 minutes ago"
          actions={<Button variant="ghost" size="xs" iconOnly aria-label="Remove">
          <HugeIcon icon={Delete02Icon} />
        </Button>}
        >
          Also cover the empty state
        </QueueItem>
        <QueueItem actions={<Button variant="ghost" size="xs" iconOnly aria-label="Remove">
          <HugeIcon icon={Delete02Icon} />
        </Button>}>
          Then open a pull request
        </QueueItem>
      </QueueSection>
      <QueueSection label="Done" count={1}>
        <QueueItem status="complete">Write the search route</QueueItem>
      </QueueSection>
    </Queue>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, HugeIcon, Queue, QueueItem, QueueSection } from "@butterui/vue";
import { Delete02Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Queue label="Work for the agent" class="max-w-md">
    <QueueSection label="Up next" :count="2">
      <QueueItem description="Sent 2 minutes ago">
        Also cover the empty state
        <template #actions>
          <Button variant="ghost" size="xs" iconOnly aria-label="Remove">
            <HugeIcon :icon="Delete02Icon" />
          </Button>
        </template>
      </QueueItem>
      <QueueItem>
        Then open a pull request
        <template #actions>
          <Button variant="ghost" size="xs" iconOnly aria-label="Remove">
            <HugeIcon :icon="Delete02Icon" />
          </Button>
        </template>
      </QueueItem>
    </QueueSection>
    <QueueSection label="Done" :count="1">
      <QueueItem status="complete">Write the search route</QueueItem>
    </QueueSection>
  </Queue>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, HugeIcon, Queue, QueueItem, QueueSection } from "@butterui/svelte";
  import { Delete02Icon } from "@hugeicons/core-free-icons";
</script>

<Queue label="Work for the agent" class="max-w-md">
  <QueueSection label="Up next" count={2}>
    <QueueItem description="Sent 2 minutes ago">
      Also cover the empty state
      {#snippet actions()}
        <Button variant="ghost" size="xs" iconOnly aria-label="Remove">
          <HugeIcon icon={Delete02Icon} />
        </Button>
      {/snippet}
    </QueueItem>
    <QueueItem>
      Then open a pull request
      {#snippet actions()}
        <Button variant="ghost" size="xs" iconOnly aria-label="Remove">
          <HugeIcon icon={Delete02Icon} />
        </Button>
      {/snippet}
    </QueueItem>
  </QueueSection>
  <QueueSection label="Done" count={1}>
    <QueueItem status="complete">Write the search route</QueueItem>
  </QueueSection>
</Queue>
```

**Solid**

```tsx
import { Button, HugeIcon, Queue, QueueItem, QueueSection } from "@butterui/solid";
import { Delete02Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Queue label="Work for the agent" class="max-w-md">
      <QueueSection label="Up next" count={2}>
        <QueueItem
          description="Sent 2 minutes ago"
          actions={<Button variant="ghost" size="xs" iconOnly aria-label="Remove">
          <HugeIcon icon={Delete02Icon} />
        </Button>}
        >
          Also cover the empty state
        </QueueItem>
        <QueueItem actions={<Button variant="ghost" size="xs" iconOnly aria-label="Remove">
          <HugeIcon icon={Delete02Icon} />
        </Button>}>
          Then open a pull request
        </QueueItem>
      </QueueSection>
      <QueueSection label="Done" count={1}>
        <QueueItem status="complete">Write the search route</QueueItem>
      </QueueSection>
    </Queue>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, HugeIcon, Queue, QueueItem, QueueSection } from "@butterui/qwik";
import { Delete02Icon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <Queue label="Work for the agent" class="max-w-md">
      <QueueSection label="Up next" count={2}>
        <QueueItem
          description="Sent 2 minutes ago"
          actions$={() => <Button variant="ghost" size="xs" iconOnly aria-label="Remove">
          <HugeIcon icon={Delete02Icon} />
        </Button>}
        >
          Also cover the empty state
        </QueueItem>
        <QueueItem actions$={() => <Button variant="ghost" size="xs" iconOnly aria-label="Remove">
          <HugeIcon icon={Delete02Icon} />
        </Button>}>
          Then open a pull request
        </QueueItem>
      </QueueSection>
      <QueueSection label="Done" count={1}>
        <QueueItem status="complete">Write the search route</QueueItem>
      </QueueSection>
    </Queue>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, HugeIcon, Queue, QueueItem, QueueItemActions, QueueSection } from "@butterui/angular";
import { Delete02Icon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Button, HugeIcon, Queue, QueueItem, QueueSection, QueueItemActions],
  template: `
    <uf-queue label="Work for the agent" class="max-w-md">
      <uf-queue-section label="Up next" [count]="2">
        <uf-queue-item description="Sent 2 minutes ago">
          Also cover the empty state
          <ng-template ufQueueItemActions>
            <uf-button
              variant="ghost"
              size="xs"
              [iconOnly]="true"
              [ufAttributes]="{ 'aria-label': 'Remove' }"
            >
              <uf-huge-icon [icon]="Delete02Icon" />
            </uf-button>
          </ng-template>
        </uf-queue-item>
        <uf-queue-item>
          Then open a pull request
          <ng-template ufQueueItemActions>
            <uf-button
              variant="ghost"
              size="xs"
              [iconOnly]="true"
              [ufAttributes]="{ 'aria-label': 'Remove' }"
            >
              <uf-huge-icon [icon]="Delete02Icon" />
            </uf-button>
          </ng-template>
        </uf-queue-item>
      </uf-queue-section>
      <uf-queue-section label="Done" [count]="1">
        <uf-queue-item status="complete">Write the search route</uf-queue-item>
      </uf-queue-section>
    </uf-queue>
  `,
})
export class Example {
  protected readonly Delete02Icon = Delete02Icon;
}
```

**Astro**

```astro
---
import { Button, HugeIcon, Queue, QueueItem, QueueSection } from "@butterui/astro";
import { Delete02Icon } from "@hugeicons/core-free-icons";
---

<Queue label="Work for the agent" class="max-w-md">
  <QueueSection label="Up next" count={2}>
    <QueueItem description="Sent 2 minutes ago">
      Also cover the empty state
      <Button slot="actions" variant="ghost" size="xs" iconOnly aria-label="Remove">
        <HugeIcon icon={Delete02Icon} />
      </Button>
    </QueueItem>
    <QueueItem>
      Then open a pull request
      <Button slot="actions" variant="ghost" size="xs" iconOnly aria-label="Remove">
        <HugeIcon icon={Delete02Icon} />
      </Button>
    </QueueItem>
  </QueueSection>
  <QueueSection label="Done" count={1}>
    <QueueItem status="complete">Write the search route</QueueItem>
  </QueueSection>
</Queue>
```

:::

In Astro, opening and closing a section sends an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-status`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="queue-item"][data-status="running"] {
  /* your styles */
}
```

## API reference

### Queue

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Queue"` | The queue's accessible name. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"queue"` | Names the part, on its root element. |

Angular selector: `<uf-queue>`

### QueueItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | `"pending"` | Where the work stands. Sets the icon, and its text for screen readers. |
| `statusLabel` | `string` | — | The status in words, for screen readers. |
| `description` | `string` | — | More about the item, below its content. |

#### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `default` | `children` | The component's content. |
| `actions` | `actions` | Buttons that act on the item, at the end of its row. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"queue-item"` | Names the part, on its root element. |
| `data-status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | The `status` prop. |

Angular selector: `<uf-queue-item>`

### QueueSection

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` * | `string` | — | The section's heading, such as "Up next". |
| `count` | `number` | — | How many items it holds, shown after the label. |
| `defaultOpen` | `boolean` | `true` | Open at first, when the `open` model isn't bound. |

\* Required.

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"queue-section"` | Names the part, on its root element. |

Angular selector: `<uf-queue-section>`
