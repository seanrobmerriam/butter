---
title: Plan
description: "What an agent means to do, for people to read before it starts."
---

## Usage

Put a `PlanStep` in for each step, and the buttons that accept or change the plan in the `actions` slot.

::example{name="plan/usage"}

## In progress

Set each step's `status` as the agent works through it.

::example{name="plan/in-progress"}

What an agent means to do, before it does it: PlanSteps under a title that opens and closes them (the `open` model), with buttons to approve or change it in the `actions` slot.

One step of a Plan.

## Import

:::frameworks

**React**

```ts
import { Plan, PlanStep } from "@butterui/react";
```

**Vue**

```ts
import { Plan, PlanStep } from "@butterui/vue";
```

**Svelte**

```ts
import { Plan, PlanStep } from "@butterui/svelte";
```

**Solid**

```ts
import { Plan, PlanStep } from "@butterui/solid";
```

**Qwik**

```ts
import { Plan, PlanStep } from "@butterui/qwik";
```

**Angular**

```ts
import { Plan, PlanStep } from "@butterui/angular";
```

**Astro**

```ts
import { Plan, PlanStep } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Button, Plan, PlanStep } from "@butterui/react";

export function Example() {
  return (
    <Plan
      title="Move sessions to Redis"
      description="Sessions live in memory now, so a restart signs everyone out."
      className="max-w-md"
      actions={<><Button variant="ghost" size="sm">Edit</Button><Button size="sm">Start</Button></>}
    >
      <PlanStep>Add a Redis client and its settings</PlanStep>
      <PlanStep>Write sessions to both stores for a day</PlanStep>
      <PlanStep>Read from Redis, then remove the old store</PlanStep>
    </Plan>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Plan, PlanStep } from "@butterui/vue";
</script>

<template>
  <Plan
    title="Move sessions to Redis"
    description="Sessions live in memory now, so a restart signs everyone out."
    class="max-w-md"
  >
    <PlanStep>Add a Redis client and its settings</PlanStep>
    <PlanStep>Write sessions to both stores for a day</PlanStep>
    <PlanStep>Read from Redis, then remove the old store</PlanStep>
    <template #actions>
      <Button variant="ghost" size="sm">Edit</Button>
      <Button size="sm">Start</Button>
    </template>
  </Plan>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Plan, PlanStep } from "@butterui/svelte";
</script>

<Plan
  title="Move sessions to Redis"
  description="Sessions live in memory now, so a restart signs everyone out."
  class="max-w-md"
>
  <PlanStep>Add a Redis client and its settings</PlanStep>
  <PlanStep>Write sessions to both stores for a day</PlanStep>
  <PlanStep>Read from Redis, then remove the old store</PlanStep>
  {#snippet actions()}
    <Button variant="ghost" size="sm">Edit</Button>
    <Button size="sm">Start</Button>
  {/snippet}
</Plan>
```

**Solid**

```tsx
import { Button, Plan, PlanStep } from "@butterui/solid";

export function Example() {
  return (
    <Plan
      title="Move sessions to Redis"
      description="Sessions live in memory now, so a restart signs everyone out."
      class="max-w-md"
      actions={<><Button variant="ghost" size="sm">Edit</Button><Button size="sm">Start</Button></>}
    >
      <PlanStep>Add a Redis client and its settings</PlanStep>
      <PlanStep>Write sessions to both stores for a day</PlanStep>
      <PlanStep>Read from Redis, then remove the old store</PlanStep>
    </Plan>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Plan, PlanStep } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Plan
      title="Move sessions to Redis"
      description="Sessions live in memory now, so a restart signs everyone out."
      class="max-w-md"
      actions$={() => <><Button variant="ghost" size="sm">Edit</Button><Button size="sm">Start</Button></>}
    >
      <PlanStep>Add a Redis client and its settings</PlanStep>
      <PlanStep>Write sessions to both stores for a day</PlanStep>
      <PlanStep>Read from Redis, then remove the old store</PlanStep>
    </Plan>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Plan, PlanActions, PlanStep } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, Plan, PlanStep, PlanActions],
  template: `
    <uf-plan
      title="Move sessions to Redis"
      description="Sessions live in memory now, so a restart signs everyone out."
      class="max-w-md"
    >
      <uf-plan-step>Add a Redis client and its settings</uf-plan-step>
      <uf-plan-step>Write sessions to both stores for a day</uf-plan-step>
      <uf-plan-step>Read from Redis, then remove the old store</uf-plan-step>
      <ng-template ufPlanActions>
        <uf-button variant="ghost" size="sm">Edit</uf-button>
        <uf-button size="sm">Start</uf-button>
      </ng-template>
    </uf-plan>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button, Plan, PlanStep } from "@butterui/astro";
---

<Plan
  title="Move sessions to Redis"
  description="Sessions live in memory now, so a restart signs everyone out."
  class="max-w-md"
>
  <PlanStep>Add a Redis client and its settings</PlanStep>
  <PlanStep>Write sessions to both stores for a day</PlanStep>
  <PlanStep>Read from Redis, then remove the old store</PlanStep>
  <Fragment slot="actions"><Button variant="ghost" size="sm">Edit</Button><Button size="sm">Start</Button></Fragment>
</Plan>
```

:::

## In progress code

:::frameworks

**React**

```tsx
import { Plan, PlanStep } from "@butterui/react";

export function Example() {
  return (
    <Plan title="Move sessions to Redis" className="max-w-md">
      <PlanStep status="complete">Add a Redis client and its settings</PlanStep>
      <PlanStep status="running">Write sessions to both stores for a day</PlanStep>
      <PlanStep>Read from Redis, then remove the old store</PlanStep>
    </Plan>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Plan, PlanStep } from "@butterui/vue";
</script>

<template>
  <Plan title="Move sessions to Redis" class="max-w-md">
    <PlanStep status="complete">Add a Redis client and its settings</PlanStep>
    <PlanStep status="running">Write sessions to both stores for a day</PlanStep>
    <PlanStep>Read from Redis, then remove the old store</PlanStep>
  </Plan>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Plan, PlanStep } from "@butterui/svelte";
</script>

<Plan title="Move sessions to Redis" class="max-w-md">
  <PlanStep status="complete">Add a Redis client and its settings</PlanStep>
  <PlanStep status="running">Write sessions to both stores for a day</PlanStep>
  <PlanStep>Read from Redis, then remove the old store</PlanStep>
</Plan>
```

**Solid**

```tsx
import { Plan, PlanStep } from "@butterui/solid";

export function Example() {
  return (
    <Plan title="Move sessions to Redis" class="max-w-md">
      <PlanStep status="complete">Add a Redis client and its settings</PlanStep>
      <PlanStep status="running">Write sessions to both stores for a day</PlanStep>
      <PlanStep>Read from Redis, then remove the old store</PlanStep>
    </Plan>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Plan, PlanStep } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Plan title="Move sessions to Redis" class="max-w-md">
      <PlanStep status="complete">Add a Redis client and its settings</PlanStep>
      <PlanStep status="running">Write sessions to both stores for a day</PlanStep>
      <PlanStep>Read from Redis, then remove the old store</PlanStep>
    </Plan>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Plan, PlanStep } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Plan, PlanStep],
  template: `
    <uf-plan title="Move sessions to Redis" class="max-w-md">
      <uf-plan-step status="complete">Add a Redis client and its settings</uf-plan-step>
      <uf-plan-step status="running">Write sessions to both stores for a day</uf-plan-step>
      <uf-plan-step>Read from Redis, then remove the old store</uf-plan-step>
    </uf-plan>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Plan, PlanStep } from "@butterui/astro";
---

<Plan title="Move sessions to Redis" class="max-w-md">
  <PlanStep status="complete">Add a Redis client and its settings</PlanStep>
  <PlanStep status="running">Write sessions to both stores for a day</PlanStep>
  <PlanStep>Read from Redis, then remove the old store</PlanStep>
</Plan>
```

:::

Set `streaming` while the plan is still being written, and its title pulses. In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-streaming` and `data-status`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="plan"][data-streaming] {
  /* your styles */
}
```

## API reference

### Plan

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` * | `string` | — | What the plan sets out to do. |
| `description` | `string` | — | A sentence on what the plan does. |
| `streaming` | `boolean` | `false` | The plan is still being written: its title pulses. |
| `defaultOpen` | `boolean` | `true` | Open at first, when the `open` model isn't bound. |

\* Required.

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

#### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `default` | `children` | The component's content. |
| `actions` | `actions` | Buttons that accept or change the plan, below the steps. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"plan"` | Names the part, on its root element. |
| `data-streaming` | present or absent | Present while `streaming` is true. |

Angular selector: `<uf-plan>`

### PlanStep

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | `"pending"` | Where the work stands. Sets the icon, and its text for screen readers. |
| `statusLabel` | `string` | — | The status in words, for screen readers. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"plan-step"` | Names the part, on its root element. |
| `data-status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | The `status` prop. |

Angular selector: `<uf-plan-step>`
