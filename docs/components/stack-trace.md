---
title: Stack Trace
description: "A JavaScript error, with its call stack laid out to read."
---

## Usage

Pass an error's `stack`. It reads the format of Chrome and Node, and that of Firefox and Safari. Frames from `node_modules` and the runtime are dimmed; `hideExternal` leaves them out.

::example{name="stack-trace/usage"}

## Links to your editor

`fileUrl` makes a link of each frame in your own code. `{file}`, `{line}` and `{column}` are filled in, so `vscode://file/{file}:{line}:{column}` opens VS Code at the right place.

::example{name="stack-trace/links-to-your-editor"}

A JavaScript error, with its call stack behind the message (the `open` model). Frames outside the app's own code are dimmed.

## Import

:::frameworks

**React**

```ts
import { StackTrace } from "@butterui/react";
```

**Vue**

```ts
import { StackTrace } from "@butterui/vue";
```

**Svelte**

```ts
import { StackTrace } from "@butterui/svelte";
```

**Solid**

```ts
import { StackTrace } from "@butterui/solid";
```

**Qwik**

```ts
import { StackTrace } from "@butterui/qwik";
```

**Angular**

```ts
import { StackTrace } from "@butterui/angular";
```

**Astro**

```ts
import { StackTrace } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { StackTrace } from "@butterui/react";

const trace = [
  "TypeError: Cannot read properties of undefined (reading 'items')",
  "    at renderCart (/app/src/cart.ts:42:18)",
  "    at CartPage (/app/src/pages/cart.tsx:17:5)",
  "    at renderWithHooks (/app/node_modules/react-dom/index.js:1204:22)",
  "    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)",
].join("\n");

export function Example() {
  return (
    <StackTrace trace={trace} defaultOpen className="max-w-xl" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { StackTrace } from "@butterui/vue";

const trace = [
  "TypeError: Cannot read properties of undefined (reading 'items')",
  "    at renderCart (/app/src/cart.ts:42:18)",
  "    at CartPage (/app/src/pages/cart.tsx:17:5)",
  "    at renderWithHooks (/app/node_modules/react-dom/index.js:1204:22)",
  "    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)",
].join("\n");
</script>

<template>
  <StackTrace :trace="trace" defaultOpen class="max-w-xl" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { StackTrace } from "@butterui/svelte";

  const trace = [
    "TypeError: Cannot read properties of undefined (reading 'items')",
    "    at renderCart (/app/src/cart.ts:42:18)",
    "    at CartPage (/app/src/pages/cart.tsx:17:5)",
    "    at renderWithHooks (/app/node_modules/react-dom/index.js:1204:22)",
    "    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)",
  ].join("\n");
</script>

<StackTrace trace={trace} defaultOpen class="max-w-xl" />
```

**Solid**

```tsx
import { StackTrace } from "@butterui/solid";

const trace = [
  "TypeError: Cannot read properties of undefined (reading 'items')",
  "    at renderCart (/app/src/cart.ts:42:18)",
  "    at CartPage (/app/src/pages/cart.tsx:17:5)",
  "    at renderWithHooks (/app/node_modules/react-dom/index.js:1204:22)",
  "    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)",
].join("\n");

export function Example() {
  return (
    <StackTrace trace={trace} defaultOpen class="max-w-xl" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { StackTrace } from "@butterui/qwik";

const trace = [
  "TypeError: Cannot read properties of undefined (reading 'items')",
  "    at renderCart (/app/src/cart.ts:42:18)",
  "    at CartPage (/app/src/pages/cart.tsx:17:5)",
  "    at renderWithHooks (/app/node_modules/react-dom/index.js:1204:22)",
  "    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)",
].join("\n");

export const Example = component$(() => {
  return (
    <StackTrace trace={trace} defaultOpen class="max-w-xl" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { StackTrace } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [StackTrace],
  template: `
    <uf-stack-trace [trace]="trace" [defaultOpen]="true" class="max-w-xl" />
  `,
})
export class Example {
  protected readonly trace = [
    "TypeError: Cannot read properties of undefined (reading 'items')",
    "    at renderCart (/app/src/cart.ts:42:18)",
    "    at CartPage (/app/src/pages/cart.tsx:17:5)",
    "    at renderWithHooks (/app/node_modules/react-dom/index.js:1204:22)",
    "    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)",
  ].join("\n");
}
```

**Astro**

```astro
---
import { StackTrace } from "@butterui/astro";

const trace = [
  "TypeError: Cannot read properties of undefined (reading 'items')",
  "    at renderCart (/app/src/cart.ts:42:18)",
  "    at CartPage (/app/src/pages/cart.tsx:17:5)",
  "    at renderWithHooks (/app/node_modules/react-dom/index.js:1204:22)",
  "    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)",
].join("\n");
---

<StackTrace trace={trace} defaultOpen class="max-w-xl" />
```

:::

## Links to your editor code

:::frameworks

**React**

```tsx
import { StackTrace } from "@butterui/react";

const trace = [
  "RangeError: Invalid time value",
  "    at formatDate (/app/src/dates.ts:8:12)",
  "    at Invoice (/app/src/invoice.tsx:31:20)",
].join("\n");

export function Example() {
  return (
    <StackTrace
      trace={trace}
      fileUrl="vscode://file/{file}:{line}:{column}"
      defaultOpen
      className="max-w-xl"
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { StackTrace } from "@butterui/vue";

const trace = [
  "RangeError: Invalid time value",
  "    at formatDate (/app/src/dates.ts:8:12)",
  "    at Invoice (/app/src/invoice.tsx:31:20)",
].join("\n");
</script>

<template>
  <StackTrace
    :trace="trace"
    fileUrl="vscode://file/{file}:{line}:{column}"
    defaultOpen
    class="max-w-xl"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { StackTrace } from "@butterui/svelte";

  const trace = [
    "RangeError: Invalid time value",
    "    at formatDate (/app/src/dates.ts:8:12)",
    "    at Invoice (/app/src/invoice.tsx:31:20)",
  ].join("\n");
</script>

<StackTrace
  trace={trace}
  fileUrl={"vscode://file/{file}:{line}:{column}"}
  defaultOpen
  class="max-w-xl"
/>
```

**Solid**

```tsx
import { StackTrace } from "@butterui/solid";

const trace = [
  "RangeError: Invalid time value",
  "    at formatDate (/app/src/dates.ts:8:12)",
  "    at Invoice (/app/src/invoice.tsx:31:20)",
].join("\n");

export function Example() {
  return (
    <StackTrace
      trace={trace}
      fileUrl="vscode://file/{file}:{line}:{column}"
      defaultOpen
      class="max-w-xl"
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { StackTrace } from "@butterui/qwik";

const trace = [
  "RangeError: Invalid time value",
  "    at formatDate (/app/src/dates.ts:8:12)",
  "    at Invoice (/app/src/invoice.tsx:31:20)",
].join("\n");

export const Example = component$(() => {
  return (
    <StackTrace
      trace={trace}
      fileUrl="vscode://file/{file}:{line}:{column}"
      defaultOpen
      class="max-w-xl"
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { StackTrace } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [StackTrace],
  template: `
    <uf-stack-trace
      [trace]="trace"
      fileUrl="vscode://file/{file}:{line}:{column}"
      [defaultOpen]="true"
      class="max-w-xl"
    />
  `,
})
export class Example {
  protected readonly trace = [
    "RangeError: Invalid time value",
    "    at formatDate (/app/src/dates.ts:8:12)",
    "    at Invoice (/app/src/invoice.tsx:31:20)",
  ].join("\n");
}
```

**Astro**

```astro
---
import { StackTrace } from "@butterui/astro";

const trace = [
  "RangeError: Invalid time value",
  "    at formatDate (/app/src/dates.ts:8:12)",
  "    at Invoice (/app/src/invoice.tsx:31:20)",
].join("\n");
---

<StackTrace
  trace={trace}
  fileUrl="vscode://file/{file}:{line}:{column}"
  defaultOpen
  class="max-w-xl"
/>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="stack-trace"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trace` * | `string` | — | The error's `stack`, as Chrome, Node, Firefox or Safari writes it. |
| `fileUrl` | `string` | — | Links the app's own files, with `{file}`, `{line}` and `{column}` filled in: `vscode://file/{file}:{line}:{column}`. |
| `hideExternal` | `boolean` | `false` | Leaves out frames from `node_modules` and the runtime, instead of dimming them. |
| `copyLabel` | `string` | `"Copy stack trace"` | The copy button's accessible name. |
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
| `data-slot` | `"stack-trace"` | Names the part, on its root element. |

Inside it:

- `[data-slot="stack-trace-frames"]`: The list of frames. A frame from a dependency has `data-external`.

Angular selector: `<uf-stack-trace>`
