---
title: Terminal
description: "A command's output, in ANSI colour."
---

## Usage

Pass the `output` as the command wrote it. ANSI text colours, bold, dim, italic and underline show, and other escape codes are dropped. The copy button copies plain text.

::example{name="terminal/usage"}

## While it runs

`streaming` shows a cursor after the output. The Terminal follows new output, until the reader scrolls up.

::example{name="terminal/while-it-runs"}

A command's output, in ANSI colour. It scrolls to follow new output, until the reader scrolls up. It's dark in both themes, as terminal colours expect.

## Import

:::frameworks

**React**

```ts
import { Terminal } from "@butterui/react";
```

**Vue**

```ts
import { Terminal } from "@butterui/vue";
```

**Svelte**

```ts
import { Terminal } from "@butterui/svelte";
```

**Solid**

```ts
import { Terminal } from "@butterui/solid";
```

**Qwik**

```ts
import { Terminal } from "@butterui/qwik";
```

**Angular**

```ts
import { Terminal } from "@butterui/angular";
```

**Astro**

```ts
import { Terminal } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Terminal } from "@butterui/react";

const output = [
  "\u001b[1mvite\u001b[22m building for production...",
  "\u001b[32m✓\u001b[39m 214 modules transformed.",
  "dist/index.html   \u001b[2m0.46 kB\u001b[22m",
  "dist/app.js      \u001b[36m142.10 kB\u001b[39m",
  "\u001b[33mwarning:\u001b[39m 1 chunk is larger than 100 kB",
  "\u001b[32mbuilt in 1.84s\u001b[39m",
].join("\n");

export function Example() {
  return (
    <Terminal title="pnpm build" output={output} className="max-w-lg" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Terminal } from "@butterui/vue";

const output = [
  "\u001b[1mvite\u001b[22m building for production...",
  "\u001b[32m✓\u001b[39m 214 modules transformed.",
  "dist/index.html   \u001b[2m0.46 kB\u001b[22m",
  "dist/app.js      \u001b[36m142.10 kB\u001b[39m",
  "\u001b[33mwarning:\u001b[39m 1 chunk is larger than 100 kB",
  "\u001b[32mbuilt in 1.84s\u001b[39m",
].join("\n");
</script>

<template>
  <Terminal title="pnpm build" :output="output" class="max-w-lg" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Terminal } from "@butterui/svelte";

  const output = [
    "\u001b[1mvite\u001b[22m building for production...",
    "\u001b[32m✓\u001b[39m 214 modules transformed.",
    "dist/index.html   \u001b[2m0.46 kB\u001b[22m",
    "dist/app.js      \u001b[36m142.10 kB\u001b[39m",
    "\u001b[33mwarning:\u001b[39m 1 chunk is larger than 100 kB",
    "\u001b[32mbuilt in 1.84s\u001b[39m",
  ].join("\n");
</script>

<Terminal title="pnpm build" output={output} class="max-w-lg" />
```

**Solid**

```tsx
import { Terminal } from "@butterui/solid";

const output = [
  "\u001b[1mvite\u001b[22m building for production...",
  "\u001b[32m✓\u001b[39m 214 modules transformed.",
  "dist/index.html   \u001b[2m0.46 kB\u001b[22m",
  "dist/app.js      \u001b[36m142.10 kB\u001b[39m",
  "\u001b[33mwarning:\u001b[39m 1 chunk is larger than 100 kB",
  "\u001b[32mbuilt in 1.84s\u001b[39m",
].join("\n");

export function Example() {
  return (
    <Terminal title="pnpm build" output={output} class="max-w-lg" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Terminal } from "@butterui/qwik";

const output = [
  "\u001b[1mvite\u001b[22m building for production...",
  "\u001b[32m✓\u001b[39m 214 modules transformed.",
  "dist/index.html   \u001b[2m0.46 kB\u001b[22m",
  "dist/app.js      \u001b[36m142.10 kB\u001b[39m",
  "\u001b[33mwarning:\u001b[39m 1 chunk is larger than 100 kB",
  "\u001b[32mbuilt in 1.84s\u001b[39m",
].join("\n");

export const Example = component$(() => {
  return (
    <Terminal title="pnpm build" output={output} class="max-w-lg" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Terminal } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Terminal],
  template: `
    <uf-terminal title="pnpm build" [output]="output" class="max-w-lg" />
  `,
})
export class Example {
  protected readonly output = [
    "\u001b[1mvite\u001b[22m building for production...",
    "\u001b[32m✓\u001b[39m 214 modules transformed.",
    "dist/index.html   \u001b[2m0.46 kB\u001b[22m",
    "dist/app.js      \u001b[36m142.10 kB\u001b[39m",
    "\u001b[33mwarning:\u001b[39m 1 chunk is larger than 100 kB",
    "\u001b[32mbuilt in 1.84s\u001b[39m",
  ].join("\n");
}
```

**Astro**

```astro
---
import { Terminal } from "@butterui/astro";

const output = [
  "\u001b[1mvite\u001b[22m building for production...",
  "\u001b[32m✓\u001b[39m 214 modules transformed.",
  "dist/index.html   \u001b[2m0.46 kB\u001b[22m",
  "dist/app.js      \u001b[36m142.10 kB\u001b[39m",
  "\u001b[33mwarning:\u001b[39m 1 chunk is larger than 100 kB",
  "\u001b[32mbuilt in 1.84s\u001b[39m",
].join("\n");
---

<Terminal title="pnpm build" output={output} class="max-w-lg" />
```

:::

## While it runs code

:::frameworks

**React**

```tsx
import { Terminal } from "@butterui/react";

export function Example() {
  return (
    <Terminal
      title="pnpm test"
      output="Running 48 tests..."
      streaming
      className="max-w-lg"
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Terminal } from "@butterui/vue";
</script>

<template>
  <Terminal
    title="pnpm test"
    output="Running 48 tests..."
    streaming
    class="max-w-lg"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Terminal } from "@butterui/svelte";
</script>

<Terminal
  title="pnpm test"
  output="Running 48 tests..."
  streaming
  class="max-w-lg"
/>
```

**Solid**

```tsx
import { Terminal } from "@butterui/solid";

export function Example() {
  return (
    <Terminal
      title="pnpm test"
      output="Running 48 tests..."
      streaming
      class="max-w-lg"
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Terminal } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Terminal
      title="pnpm test"
      output="Running 48 tests..."
      streaming
      class="max-w-lg"
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Terminal } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Terminal],
  template: `
    <uf-terminal
      title="pnpm test"
      output="Running 48 tests..."
      [streaming]="true"
      class="max-w-lg"
    />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Terminal } from "@butterui/astro";
---

<Terminal
  title="pnpm test"
  output="Running 48 tests..."
  streaming
  class="max-w-lg"
/>
```

:::

It's dark in both themes, since terminal colours are chosen for a dark background. It shows output only, and doesn't take input.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-streaming`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="terminal"][data-streaming] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `output` * | `string` | — | The command's output. ANSI colours show; other escape codes are dropped. |
| `title` | `string` | `"Terminal"` | Shown in the header, such as the command that ran. |
| `streaming` | `boolean` | `false` | The command is still running: a cursor blinks after the output. |
| `copyable` | `boolean` | `true` | Shows a button that copies the output as plain text. |
| `copyLabel` | `string` | `"Copy output"` | The copy button's accessible name. |

\* Required.

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"terminal"` | Names the part, on its root element. |
| `data-streaming` | present or absent | Present while `streaming` is true. |

Inside it:

- `[data-slot="terminal-viewport"]`: The scrolling output.

Angular selector: `<uf-terminal>`
