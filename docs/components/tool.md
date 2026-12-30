---
title: Tool
description: "A call an agent made to a tool, with what went in and what came out."
---

## Usage

`input` and `output` are text. JSON is laid out to read, so pass `JSON.stringify(value)` for an object. `status` is `pending`, `running`, `waiting`, `complete`, `error` or `cancelled`.

::example{name="tool/usage"}

## Failed call

`error` says what went wrong.

::example{name="tool/failed-call"}

## Waiting for approval

Its content shows below the input and output. Put a Confirmation there when the call needs a yes first.

::example{name="tool/waiting-for-approval"}

A call an agent made to a tool: its name and status, which open to show what went in and what came out (the `open` model). Its content shows below those, for a result with its own layout or a Confirmation.

## Import

:::frameworks

**React**

```ts
import { Tool } from "@butterui/react";
```

**Vue**

```ts
import { Tool } from "@butterui/vue";
```

**Svelte**

```ts
import { Tool } from "@butterui/svelte";
```

**Solid**

```ts
import { Tool } from "@butterui/solid";
```

**Qwik**

```ts
import { Tool } from "@butterui/qwik";
```

**Angular**

```ts
import { Tool } from "@butterui/angular";
```

**Astro**

```ts
import { Tool } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Tool } from "@butterui/react";

const input = JSON.stringify({ city: "Lisbon", days: 2 });

const output = JSON.stringify([
  { day: "Sat", high: 24 },
  { day: "Sun", high: 22 },
]);

export function Example() {
  return (
    <Tool
      name="get_forecast"
      status="complete"
      input={input}
      output={output}
      defaultOpen
      className="max-w-lg"
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Tool } from "@butterui/vue";

const input = JSON.stringify({ city: "Lisbon", days: 2 });
const output = JSON.stringify([
  { day: "Sat", high: 24 },
  { day: "Sun", high: 22 },
]);
</script>

<template>
  <Tool
    name="get_forecast"
    status="complete"
    :input="input"
    :output="output"
    defaultOpen
    class="max-w-lg"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Tool } from "@butterui/svelte";

  const input = JSON.stringify({ city: "Lisbon", days: 2 });
  const output = JSON.stringify([
    { day: "Sat", high: 24 },
    { day: "Sun", high: 22 },
  ]);
</script>

<Tool
  name="get_forecast"
  status="complete"
  input={input}
  output={output}
  defaultOpen
  class="max-w-lg"
/>
```

**Solid**

```tsx
import { Tool } from "@butterui/solid";

const input = JSON.stringify({ city: "Lisbon", days: 2 });

const output = JSON.stringify([
  { day: "Sat", high: 24 },
  { day: "Sun", high: 22 },
]);

export function Example() {
  return (
    <Tool
      name="get_forecast"
      status="complete"
      input={input}
      output={output}
      defaultOpen
      class="max-w-lg"
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Tool } from "@butterui/qwik";

const input = JSON.stringify({ city: "Lisbon", days: 2 });

const output = JSON.stringify([
  { day: "Sat", high: 24 },
  { day: "Sun", high: 22 },
]);

export const Example = component$(() => {
  return (
    <Tool
      name="get_forecast"
      status="complete"
      input={input}
      output={output}
      defaultOpen
      class="max-w-lg"
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Tool } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Tool],
  template: `
    <uf-tool
      name="get_forecast"
      status="complete"
      [input]="input"
      [output]="output"
      [defaultOpen]="true"
      class="max-w-lg"
    />
  `,
})
export class Example {
  protected readonly input = JSON.stringify({ city: "Lisbon", days: 2 });
  protected readonly output = JSON.stringify([
    { day: "Sat", high: 24 },
    { day: "Sun", high: 22 },
  ]);
}
```

**Astro**

```astro
---
import { Tool } from "@butterui/astro";

const input = JSON.stringify({ city: "Lisbon", days: 2 });

const output = JSON.stringify([
  { day: "Sat", high: 24 },
  { day: "Sun", high: 22 },
]);
---

<Tool
  name="get_forecast"
  status="complete"
  input={input}
  output={output}
  defaultOpen
  class="max-w-lg"
/>
```

:::

## Failed call code

:::frameworks

**React**

```tsx
import { Tool } from "@butterui/react";

const input = JSON.stringify({ city: "Lisbn" });

export function Example() {
  return (
    <Tool
      name="get_forecast"
      status="error"
      input={input}
      error="No city called Lisbn."
      defaultOpen
      className="max-w-lg"
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Tool } from "@butterui/vue";

const input = JSON.stringify({ city: "Lisbn" });
</script>

<template>
  <Tool
    name="get_forecast"
    status="error"
    :input="input"
    error="No city called Lisbn."
    defaultOpen
    class="max-w-lg"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Tool } from "@butterui/svelte";

  const input = JSON.stringify({ city: "Lisbn" });
</script>

<Tool
  name="get_forecast"
  status="error"
  input={input}
  error="No city called Lisbn."
  defaultOpen
  class="max-w-lg"
/>
```

**Solid**

```tsx
import { Tool } from "@butterui/solid";

const input = JSON.stringify({ city: "Lisbn" });

export function Example() {
  return (
    <Tool
      name="get_forecast"
      status="error"
      input={input}
      error="No city called Lisbn."
      defaultOpen
      class="max-w-lg"
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Tool } from "@butterui/qwik";

const input = JSON.stringify({ city: "Lisbn" });

export const Example = component$(() => {
  return (
    <Tool
      name="get_forecast"
      status="error"
      input={input}
      error="No city called Lisbn."
      defaultOpen
      class="max-w-lg"
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Tool } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Tool],
  template: `
    <uf-tool
      name="get_forecast"
      status="error"
      [input]="input"
      error="No city called Lisbn."
      [defaultOpen]="true"
      class="max-w-lg"
    />
  `,
})
export class Example {
  protected readonly input = JSON.stringify({ city: "Lisbn" });
}
```

**Astro**

```astro
---
import { Tool } from "@butterui/astro";

const input = JSON.stringify({ city: "Lisbn" });
---

<Tool
  name="get_forecast"
  status="error"
  input={input}
  error="No city called Lisbn."
  defaultOpen
  class="max-w-lg"
/>
```

:::

## Waiting for approval code

:::frameworks

**React**

```tsx
import { Confirmation, Tool } from "@butterui/react";

const input = JSON.stringify({ to: "team@example.com", subject: "Release notes" });

export function Example() {
  return (
    <Tool
      name="send_email"
      status="waiting"
      input={input}
      defaultOpen
      className="max-w-lg"
    >
      <Confirmation title="Send this email?" approveLabel="Send" />
    </Tool>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Confirmation, Tool } from "@butterui/vue";

const input = JSON.stringify({ to: "team@example.com", subject: "Release notes" });
</script>

<template>
  <Tool
    name="send_email"
    status="waiting"
    :input="input"
    defaultOpen
    class="max-w-lg"
  >
    <Confirmation title="Send this email?" approveLabel="Send" />
  </Tool>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Confirmation, Tool } from "@butterui/svelte";

  const input = JSON.stringify({ to: "team@example.com", subject: "Release notes" });
</script>

<Tool
  name="send_email"
  status="waiting"
  input={input}
  defaultOpen
  class="max-w-lg"
>
  <Confirmation title="Send this email?" approveLabel="Send" />
</Tool>
```

**Solid**

```tsx
import { Confirmation, Tool } from "@butterui/solid";

const input = JSON.stringify({ to: "team@example.com", subject: "Release notes" });

export function Example() {
  return (
    <Tool
      name="send_email"
      status="waiting"
      input={input}
      defaultOpen
      class="max-w-lg"
    >
      <Confirmation title="Send this email?" approveLabel="Send" />
    </Tool>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Confirmation, Tool } from "@butterui/qwik";

const input = JSON.stringify({ to: "team@example.com", subject: "Release notes" });

export const Example = component$(() => {
  return (
    <Tool
      name="send_email"
      status="waiting"
      input={input}
      defaultOpen
      class="max-w-lg"
    >
      <Confirmation title="Send this email?" approveLabel="Send" />
    </Tool>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Confirmation, Tool } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Confirmation, Tool],
  template: `
    <uf-tool
      name="send_email"
      status="waiting"
      [input]="input"
      [defaultOpen]="true"
      class="max-w-lg"
    >
      <uf-confirmation title="Send this email?" approveLabel="Send" />
    </uf-tool>
  `,
})
export class Example {
  protected readonly input = JSON.stringify({ to: "team@example.com", subject: "Release notes" });
}
```

**Astro**

```astro
---
import { Confirmation, Tool } from "@butterui/astro";

const input = JSON.stringify({ to: "team@example.com", subject: "Release notes" });
---

<Tool
  name="send_email"
  status="waiting"
  input={input}
  defaultOpen
  class="max-w-lg"
>
  <Confirmation title="Send this email?" approveLabel="Send" />
</Tool>
```

:::

`statusLabel`, `inputLabel`, `outputLabel` and `errorLabel` replace the English words. In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-status`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="tool"][data-status="running"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` * | `string` | — | The tool's name, such as `search_docs`. |
| `status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | `"pending"` | Where the work stands. Sets the icon, and its text for screen readers. |
| `statusLabel` | `string` | — | The status in words. |
| `input` | `string` | — | What the tool was called with: text, or JSON, which is laid out to read. |
| `output` | `string` | — | What the tool returned: text, or JSON, which is laid out to read. |
| `error` | `string` | — | Why the call failed. |
| `inputLabel` | `string` | `"Input"` | The heading above the input. |
| `outputLabel` | `string` | `"Output"` | The heading above the output. |
| `errorLabel` | `string` | `"Error"` | The heading above the error. |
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
| `data-slot` | `"tool"` | Names the part, on its root element. |
| `data-status` | `"pending" \| "running" \| "waiting" \| "complete" \| "error" \| "cancelled"` | The `status` prop. |

Angular selector: `<uf-tool>`
