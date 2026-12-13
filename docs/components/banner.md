---
title: Banner
description: "A full-width strip for site-wide announcements, optionally dismissible and pinned to the viewport."
---

With a `storageKey`, a dismissed banner stays hidden on later visits.

::example{name="banner/usage"}

A notice strip. A dismissed banner hides and emits the `dismiss` event; with a `storageKey` it stays hidden on later visits, once the page's script runs (it may show briefly before).

## Import

:::frameworks

**React**

```ts
import { Banner } from "@butterui/react";
```

**Vue**

```ts
import { Banner } from "@butterui/vue";
```

**Svelte**

```ts
import { Banner } from "@butterui/svelte";
```

**Solid**

```ts
import { Banner } from "@butterui/solid";
```

**Qwik**

```ts
import { Banner } from "@butterui/qwik";
```

**Angular**

```ts
import { Banner } from "@butterui/angular";
```

**Astro**

```ts
import { Banner } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Banner, Button } from "@butterui/react";

export function Example() {
  return (
    <Banner
      dismissible
      storageKey="launch-2026"
      variant="muted"
      actions={<Button size="sm" variant="link" href="/blog/launch">Read the announcement</Button>}
    >
      Butter UI 1.0 is here.
    </Banner>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Banner, Button } from "@butterui/vue";
</script>

<template>
  <Banner dismissible storageKey="launch-2026" variant="muted">
    Butter UI 1.0 is here.
    <template #actions>
      <Button size="sm" variant="link" href="/blog/launch">Read the announcement</Button>
    </template>
  </Banner>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Banner, Button } from "@butterui/svelte";
</script>

<Banner dismissible storageKey="launch-2026" variant="muted">
  Butter UI 1.0 is here.
  {#snippet actions()}
    <Button size="sm" variant="link" href="/blog/launch">Read the announcement</Button>
  {/snippet}
</Banner>
```

**Solid**

```tsx
import { Banner, Button } from "@butterui/solid";

export function Example() {
  return (
    <Banner
      dismissible
      storageKey="launch-2026"
      variant="muted"
      actions={<Button size="sm" variant="link" href="/blog/launch">Read the announcement</Button>}
    >
      Butter UI 1.0 is here.
    </Banner>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Banner, Button } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Banner
      dismissible
      storageKey="launch-2026"
      variant="muted"
      actions$={() => <Button size="sm" variant="link" href="/blog/launch">Read the announcement</Button>}
    >
      Butter UI 1.0 is here.
    </Banner>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Banner, BannerActions, Button } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Banner, Button, BannerActions],
  template: `
    <uf-banner [dismissible]="true" storageKey="launch-2026" variant="muted">
      Butter UI 1.0 is here.
      <ng-template ufBannerActions>
        <uf-button size="sm" variant="link" href="/blog/launch">Read the announcement</uf-button>
      </ng-template>
    </uf-banner>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Banner, Button } from "@butterui/astro";
---

<Banner dismissible storageKey="launch-2026" variant="muted">
  Butter UI 1.0 is here.
  <Button slot="actions" size="sm" variant="link" href="/blog/launch">Read the announcement</Button>
</Banner>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `storageKey` | `string` | — | Unique key. When set, dismissing the banner is remembered in localStorage so it stays hidden on future page loads. |
| `dismissible` | `boolean` | `false` | Shows a button that dismisses the banner. |
| `variant` | `"default" \| "outline" \| "muted" \| "dark"` | `"default"` | "dark" inverts the theme tokens (near-black in light mode); "outline" is a clean bordered card on the page background. |
| `position` | `"static" \| "top" \| "bottom"` | `"static"` | "static" renders in flow where placed; "top"/"bottom" pin the banner to the viewport edge. |
| `floating` | `boolean` | `false` | Detach from the edge: margins, rounded corners, and a shadow. |
| `align` | `"stretch" \| "start" \| "center" \| "end"` | `"stretch"` | Floating only. "stretch" spans the viewport width (minus margins); "start"/"center"/"end" shrink the banner to its content and place it. |

### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `dismiss` | `onDismiss` | — | Fires when the banner is dismissed. |

### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `default` | `children` | The component's content. |
| `actions` | `actions` | Buttons or links shown after the banner's content. |

Angular selector: `<uf-banner>`
