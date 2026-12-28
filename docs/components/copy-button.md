---
title: Copy Button
description: "An icon button that copies text to the clipboard."
---

Pass the `text` to copy. The icon turns to a check, and the button's name to "Copied", for two seconds. Terminal and StackTrace use it, and it fits in MessageActions.

::example{name="copy-button/usage"}

An icon button that copies text to the clipboard, and shows a check once it has.

## Import

:::frameworks

**React**

```ts
import { CopyButton } from "@butterui/react";
```

**Vue**

```ts
import { CopyButton } from "@butterui/vue";
```

**Svelte**

```ts
import { CopyButton } from "@butterui/svelte";
```

**Solid**

```ts
import { CopyButton } from "@butterui/solid";
```

**Qwik**

```ts
import { CopyButton } from "@butterui/qwik";
```

**Angular**

```ts
import { CopyButton } from "@butterui/angular";
```

**Astro**

```ts
import { CopyButton } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { CopyButton } from "@butterui/react";

export function Example() {
  return (
    <div className="flex items-center gap-2 rounded-md border py-1 ps-3 pe-1 font-mono text-sm">
      <span>pnpm add @butterui/react</span>
      <CopyButton text="pnpm add @butterui/react" label="Copy command" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { CopyButton } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-2 rounded-md border py-1 ps-3 pe-1 font-mono text-sm">
    <span>pnpm add @butterui/react</span>
    <CopyButton text="pnpm add @butterui/react" label="Copy command" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { CopyButton } from "@butterui/svelte";
</script>

<div class="flex items-center gap-2 rounded-md border py-1 ps-3 pe-1 font-mono text-sm">
  <span>pnpm add @butterui/react</span>
  <CopyButton text="pnpm add @butterui/react" label="Copy command" />
</div>
```

**Solid**

```tsx
import { CopyButton } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex items-center gap-2 rounded-md border py-1 ps-3 pe-1 font-mono text-sm">
      <span>pnpm add @butterui/react</span>
      <CopyButton text="pnpm add @butterui/react" label="Copy command" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { CopyButton } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex items-center gap-2 rounded-md border py-1 ps-3 pe-1 font-mono text-sm">
      <span>pnpm add @butterui/react</span>
      <CopyButton text="pnpm add @butterui/react" label="Copy command" />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { CopyButton } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [CopyButton],
  template: `
    <div class="flex items-center gap-2 rounded-md border py-1 ps-3 pe-1 font-mono text-sm">
      <span>pnpm add @butterui/react</span>
      <uf-copy-button text="pnpm add @butterui/react" label="Copy command" />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { CopyButton } from "@butterui/astro";
---

<div class="flex items-center gap-2 rounded-md border py-1 ps-3 pe-1 font-mono text-sm">
  <span>pnpm add @butterui/react</span>
  <CopyButton text="pnpm add @butterui/react" label="Copy command" />
</div>
```

:::

Browsers only let pages on HTTPS (or `localhost`) write to the clipboard. Where that isn't allowed, the button does nothing.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-variant`, `data-size` and `data-copied`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="copy-button"][data-variant="outline"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` * | `string` | — | What it copies. |
| `label` | `string` | `"Copy"` | The button's accessible name. |
| `copiedLabel` | `string` | `"Copied"` | The name for the two seconds after copying. |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"ghost"` | Button's variants (default: ghost). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"xs"` | Button's sizes (default: xs). |

\* Required.

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"copy-button"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-copied` | `"true" \| "false"` | Whether the text was just copied. |

Angular selector: `<uf-copy-button>`
