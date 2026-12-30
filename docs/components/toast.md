---
title: Toast
description: "Brief notifications that appear in a corner of the screen and dismiss themselves."
---

::example{component="ToastPreview"}

Put one `Toaster` in your layout, then call `toast()` from anywhere. `toast()` signals the Toaster through a window event, so it works from any framework's code, or none. The Astro `Toaster` works in the browser too, with no framework island: call `toast()` from `@butterui/astro/toast` in a page script, or `window.toast()` from inline code.

Each toast is announced to screen readers when it appears (a destructive one interrupts, the rest wait their turn), and its timer pauses while the pointer or keyboard focus is on it. `label` names the Toaster's region and `dismissLabel` the dismiss buttons, for other languages.

Shows the toasts `toast()` sends. A toast dismisses itself after its duration, paused while the pointer or keyboard focus is on it. Put one Toaster in the page.

## Import

:::frameworks

**React**

```ts
import { Toaster } from "@butterui/react";
```

**Vue**

```ts
import { Toaster } from "@butterui/vue";
```

**Svelte**

```ts
import { Toaster } from "@butterui/svelte";
```

**Solid**

```ts
import { Toaster } from "@butterui/solid";
```

**Qwik**

```ts
import { Toaster } from "@butterui/qwik";
```

**Angular**

```ts
import { Toaster } from "@butterui/angular";
```

**Astro**

```ts
import { Toaster } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Toaster } from "@butterui/react";

export function Example() {
  return (
    <Toaster position="bottom-right" max={5} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Toaster } from "@butterui/vue";
</script>

<template>
  <Toaster position="bottom-right" :max="5" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Toaster } from "@butterui/svelte";
</script>

<Toaster position="bottom-right" max={5} />
```

**Solid**

```tsx
import { Toaster } from "@butterui/solid";

export function Example() {
  return (
    <Toaster position="bottom-right" max={5} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Toaster } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Toaster position="bottom-right" max={5} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Toaster } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Toaster],
  template: `
    <uf-toaster position="bottom-right" [max]="5" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Toaster } from "@butterui/astro";
---

<Toaster position="bottom-right" max={5} />
```

:::

## Show a toast

Import `toast` from your framework's package, at `@butterui/<framework>/toast`. It works from any code, since it signals the page's Toaster through a window event:

```ts
import { toast } from "@butterui/react/toast";

toast("Event created");
toast({ title: "Saved", description: "Your changes are live.", duration: 6000 });
toast.success("Payment received");
toast.destructive({ title: "Upload failed", description: "The file is too large." });
toast.warning("Your trial ends tomorrow");
toast.info("A new version is available");

// With an action
toast({
  title: "Message archived",
  action: { label: "Undo", onClick: () => restore() },
});

// Loading, then success or error
toast.promise(saveSettings(), {
  loading: "Saving…",
  success: "Settings saved",
  error: (reason) => ({ title: "Couldn't save", description: String(reason) }),
});

// Dismiss early
const id = toast("Uploading…");
toast.dismiss(id);
```

`toast()` returns the toast's id. A `duration` of `0` keeps the toast until it's dismissed; the default is 4000 ms.

### Toast options

| Option | Type | Description |
| --- | --- | --- |
| `title` | `string` | Bold first line. |
| `description` | `string` | Body text. Passing a string to `toast()` sets this. |
| `type` | `"default" \| "success" \| "destructive" \| "warning" \| "info" \| "loading"` | The toast's tone and icon. |
| `duration` | `number` | Milliseconds before it dismisses itself; `0` keeps it. Default `4000`. |
| `action` | `{ label: string; onClick: () => void }` | A button in the toast. |

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-position`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="toaster"][data-position="top-center"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `"top-left" \| "top-center" \| "top-right" \| "bottom-left" \| "bottom-center" \| "bottom-right"` | `"bottom-right"` | Where on the screen the toasts appear. |
| `max` | `number` | `5` | Maximum number of toasts shown at once; the oldest is dismissed when exceeded. |
| `label` | `string` | `"Notifications"` | Names the notifications region for screen readers. |
| `dismissLabel` | `string` | `"Dismiss notification"` | The accessible name of each toast's dismiss button. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"toaster"` | Names the part, on its root element. |
| `data-position` | `"top-left" \| "top-center" \| "top-right" \| "bottom-left" \| "bottom-center" \| "bottom-right"` | The `position` prop. |

Angular selector: `<uf-toaster>`
