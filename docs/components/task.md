---
title: Task
description: "One job an agent works through, with its progress."
---

Put a `TaskItem` in for each thing the agent did, and name the files it touched with `TaskFile`. `status` is `pending`, `running`, `waiting`, `complete`, `error` or `cancelled`.

::example{name="task/usage"}

One job an agent works through, with its progress as TaskItems below the title (the `open` model).

A file named in a TaskItem.

One line of a Task's progress. Name the files it touched with TaskFile.

## Import

:::frameworks

**React**

```ts
import { Task, TaskFile, TaskItem } from "@butterui/react";
```

**Vue**

```ts
import { Task, TaskFile, TaskItem } from "@butterui/vue";
```

**Svelte**

```ts
import { Task, TaskFile, TaskItem } from "@butterui/svelte";
```

**Solid**

```ts
import { Task, TaskFile, TaskItem } from "@butterui/solid";
```

**Qwik**

```ts
import { Task, TaskFile, TaskItem } from "@butterui/qwik";
```

**Angular**

```ts
import { Task, TaskFile, TaskItem } from "@butterui/angular";
```

**Astro**

```ts
import { Task, TaskFile, TaskItem } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Task, TaskFile, TaskItem } from "@butterui/react";

export function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Task title="Find where sessions are stored" status="complete">
        <TaskItem>Searched for "session" in 214 files</TaskItem>
        <TaskItem>
          Read
          <TaskFile name="src/session.ts" />
          and
          <TaskFile name="src/server.ts" />
        </TaskItem>
      </Task>
      <Task title="Add the Redis store" status="running">
        <TaskItem>
          Writing
          <TaskFile name="src/redis.ts" />
        </TaskItem>
      </Task>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Task, TaskFile, TaskItem } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-4">
    <Task title="Find where sessions are stored" status="complete">
      <TaskItem>Searched for "session" in 214 files</TaskItem>
      <TaskItem>
        Read
        <TaskFile name="src/session.ts" />
        and
        <TaskFile name="src/server.ts" />
      </TaskItem>
    </Task>
    <Task title="Add the Redis store" status="running">
      <TaskItem>
        Writing
        <TaskFile name="src/redis.ts" />
      </TaskItem>
    </Task>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Task, TaskFile, TaskItem } from "@butterui/svelte";
</script>

<div class="flex w-full max-w-md flex-col gap-4">
  <Task title="Find where sessions are stored" status="complete">
    <TaskItem>Searched for "session" in 214 files</TaskItem>
    <TaskItem>
      Read
      <TaskFile name="src/session.ts" />
      and
      <TaskFile name="src/server.ts" />
    </TaskItem>
  </Task>
  <Task title="Add the Redis store" status="running">
    <TaskItem>
      Writing
      <TaskFile name="src/redis.ts" />
    </TaskItem>
  </Task>
</div>
```

**Solid**

```tsx
import { Task, TaskFile, TaskItem } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full max-w-md flex-col gap-4">
      <Task title="Find where sessions are stored" status="complete">
        <TaskItem>Searched for "session" in 214 files</TaskItem>
        <TaskItem>
          Read
          <TaskFile name="src/session.ts" />
          and
          <TaskFile name="src/server.ts" />
        </TaskItem>
      </Task>
      <Task title="Add the Redis store" status="running">
        <TaskItem>
          Writing
          <TaskFile name="src/redis.ts" />
        </TaskItem>
      </Task>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Task, TaskFile, TaskItem } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-md flex-col gap-4">
      <Task title="Find where sessions are stored" status="complete">
        <TaskItem>Searched for "session" in 214 files</TaskItem>
        <TaskItem>
          Read
          <TaskFile name="src/session.ts" />
          and
          <TaskFile name="src/server.ts" />
        </TaskItem>
      </Task>
      <Task title="Add the Redis store" status="running">
        <TaskItem>
          Writing
          <TaskFile name="src/redis.ts" />
        </TaskItem>
      </Task>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Task, TaskFile, TaskItem } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Task, TaskFile, TaskItem],
  template: `
    <div class="flex w-full max-w-md flex-col gap-4">
      <uf-task title="Find where sessions are stored" status="complete">
        <uf-task-item>Searched for "session" in 214 files</uf-task-item>
        <uf-task-item>
          Read
          <uf-task-file name="src/session.ts" />
          and
          <uf-task-file name="src/server.ts" />
        </uf-task-item>
      </uf-task>
      <uf-task title="Add the Redis store" status="running">
        <uf-task-item>
          Writing
          <uf-task-file name="src/redis.ts" />
        </uf-task-item>
      </uf-task>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Task, TaskFile, TaskItem } from "@butterui/astro";
---

<div class="flex w-full max-w-md flex-col gap-4">
  <Task title="Find where sessions are stored" status="complete">
    <TaskItem>Searched for "session" in 214 files</TaskItem>
    <TaskItem>
      Read
      <TaskFile name="src/session.ts" />
      and
      <TaskFile name="src/server.ts" />
    </TaskItem>
  </Task>
  <Task title="Add the Redis store" status="running">
    <TaskItem>
      Writing
      <TaskFile name="src/redis.ts" />
    </TaskItem>
  </Task>
</div>
```

:::

Give TaskFile an `href` to link to the file. For a call to one tool, with what went in and came out, use [Tool](/docs/components/tool/). In Astro, opening and closing a Task sends an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-status`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="task"][data-status="running"] {
  /* your styles */
}
```

## API reference

### Task

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` * | `string` | — | What the agent is doing. |
| `status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | `"pending"` | Where the work stands. Sets the icon, and its text for screen readers. |
| `statusLabel` | `string` | — | The status in words, for screen readers. |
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
| `data-slot` | `"task"` | Names the part, on its root element. |
| `data-status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | The `status` prop. |

Angular selector: `<uf-task>`

### TaskFile

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` * | `string` | — | The file's name or path. |
| `href` | `string` | — | Links to the file. |

\* Required.

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"task-file"` | Names the part, on its root element. |

Angular selector: `<uf-task-file>`

### TaskItem

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"task-item"` | Names the part, on its root element. |

Angular selector: `<uf-task-item>`
