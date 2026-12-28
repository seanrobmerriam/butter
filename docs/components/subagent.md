---
title: Subagent
description: "An agent that another agent handed a job to, with its own work inside."
---

Give it the agent's `name` and `task`, and set `status` as it works. Open it to see what it did: put a Tool, a Task, text or another Subagent inside. `meta` holds a short fact, such as the time taken.

::example{name="subagent/usage"}

An agent that another agent handed a job to. Opening it (the `open` model) shows its own work: put Tools, Tasks, text or more Subagents inside.

## Import

:::frameworks

**React**

```ts
import { Subagent } from "@butterui/react";
```

**Vue**

```ts
import { Subagent } from "@butterui/vue";
```

**Svelte**

```ts
import { Subagent } from "@butterui/svelte";
```

**Solid**

```ts
import { Subagent } from "@butterui/solid";
```

**Qwik**

```ts
import { Subagent } from "@butterui/qwik";
```

**Angular**

```ts
import { Subagent } from "@butterui/angular";
```

**Astro**

```ts
import { Subagent } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Subagent, Tool } from "@butterui/react";

const input = JSON.stringify({ query: "focus trap" });

export function Example() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Subagent
        name="Researcher"
        task="Find how other libraries handle focus"
        status="complete"
        meta="42 s"
        defaultOpen
      >
        <Tool name="search_docs" status="complete" input={input} output="6 results" />
        <p>Most of them send focus back to the button that opened the dialog.</p>
      </Subagent>
      <Subagent
        name="Reviewer"
        task="Check the change for regressions"
        status="running"
      >
        <p>Reading the diff.</p>
      </Subagent>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Subagent, Tool } from "@butterui/vue";

const input = JSON.stringify({ query: "focus trap" });
</script>

<template>
  <div class="flex w-full max-w-lg flex-col gap-3">
    <Subagent
      name="Researcher"
      task="Find how other libraries handle focus"
      status="complete"
      meta="42 s"
      defaultOpen
    >
      <Tool name="search_docs" status="complete" :input="input" output="6 results" />
      <p>Most of them send focus back to the button that opened the dialog.</p>
    </Subagent>
    <Subagent
      name="Reviewer"
      task="Check the change for regressions"
      status="running"
    >
      <p>Reading the diff.</p>
    </Subagent>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Subagent, Tool } from "@butterui/svelte";

  const input = JSON.stringify({ query: "focus trap" });
</script>

<div class="flex w-full max-w-lg flex-col gap-3">
  <Subagent
    name="Researcher"
    task="Find how other libraries handle focus"
    status="complete"
    meta="42 s"
    defaultOpen
  >
    <Tool name="search_docs" status="complete" input={input} output="6 results" />
    <p>Most of them send focus back to the button that opened the dialog.</p>
  </Subagent>
  <Subagent
    name="Reviewer"
    task="Check the change for regressions"
    status="running"
  >
    <p>Reading the diff.</p>
  </Subagent>
</div>
```

**Solid**

```tsx
import { Subagent, Tool } from "@butterui/solid";

const input = JSON.stringify({ query: "focus trap" });

export function Example() {
  return (
    <div class="flex w-full max-w-lg flex-col gap-3">
      <Subagent
        name="Researcher"
        task="Find how other libraries handle focus"
        status="complete"
        meta="42 s"
        defaultOpen
      >
        <Tool name="search_docs" status="complete" input={input} output="6 results" />
        <p>Most of them send focus back to the button that opened the dialog.</p>
      </Subagent>
      <Subagent
        name="Reviewer"
        task="Check the change for regressions"
        status="running"
      >
        <p>Reading the diff.</p>
      </Subagent>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Subagent, Tool } from "@butterui/qwik";

const input = JSON.stringify({ query: "focus trap" });

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-lg flex-col gap-3">
      <Subagent
        name="Researcher"
        task="Find how other libraries handle focus"
        status="complete"
        meta="42 s"
        defaultOpen
      >
        <Tool name="search_docs" status="complete" input={input} output="6 results" />
        <p>Most of them send focus back to the button that opened the dialog.</p>
      </Subagent>
      <Subagent
        name="Reviewer"
        task="Check the change for regressions"
        status="running"
      >
        <p>Reading the diff.</p>
      </Subagent>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Subagent, Tool } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Subagent, Tool],
  template: `
    <div class="flex w-full max-w-lg flex-col gap-3">
      <uf-subagent
        name="Researcher"
        task="Find how other libraries handle focus"
        status="complete"
        meta="42 s"
        [defaultOpen]="true"
      >
        <uf-tool name="search_docs" status="complete" [input]="input" output="6 results" />
        <p>Most of them send focus back to the button that opened the dialog.</p>
      </uf-subagent>
      <uf-subagent
        name="Reviewer"
        task="Check the change for regressions"
        status="running"
      >
        <p>Reading the diff.</p>
      </uf-subagent>
    </div>
  `,
})
export class Example {
  protected readonly input = JSON.stringify({ query: "focus trap" });
}
```

**Astro**

```astro
---
import { Subagent, Tool } from "@butterui/astro";

const input = JSON.stringify({ query: "focus trap" });
---

<div class="flex w-full max-w-lg flex-col gap-3">
  <Subagent
    name="Researcher"
    task="Find how other libraries handle focus"
    status="complete"
    meta="42 s"
    defaultOpen
  >
    <Tool name="search_docs" status="complete" input={input} output="6 results" />
    <p>Most of them send focus back to the button that opened the dialog.</p>
  </Subagent>
  <Subagent
    name="Reviewer"
    task="Check the change for regressions"
    status="running"
  >
    <p>Reading the diff.</p>
  </Subagent>
</div>
```

:::

In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-status`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="subagent"][data-status="running"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` * | `string` | — | The agent's name or role. |
| `task` | `string` | — | The job it was given. |
| `status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | `"pending"` | Where the work stands. Sets the icon, and its text for screen readers. |
| `statusLabel` | `string` | — | The status in words. |
| `meta` | `string` | — | A short fact beside the status, such as the model or the time taken. |
| `defaultOpen` | `boolean` | `false` | Open at first, when the `open` model isn't bound. |

\* Required.

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"subagent"` | Names the part, on its root element. |
| `data-status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | The `status` prop. |

Angular selector: `<uf-subagent>`
