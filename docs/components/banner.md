---
title: Banner
description: "A full-width strip for site-wide announcements, optionally dismissible and pinned to the viewport."
---

## Usage

With a `storageKey`, a dismissed banner stays hidden on later visits. Such a banner shows once the page's script has checked it wasn't dismissed, so it never flashes on screen first. `dismissLabel` names the close button for screen readers.

::example{name="banner/usage"}

## Variants

`default`, `muted`, `dark` and `outline`, plus Alert's tones (`destructive`, `success`, `warning`, `info`), each with a `-solid` version.

::example{name="banner/variants"}

## Floating

`floating` lifts the banner off the edge with margins, rounded corners and a shadow, pinned to the bottom unless `position` is `top`. `align` places it: `stretch` (the default), `start`, `center` or `end`. This preview keeps it inside the box.

::example{name="banner/floating"}

A notice strip. A dismissed banner hides and emits the `dismiss` event. With a `storageKey`, it stays hidden on later visits: such a banner starts hidden and shows once the page's script has checked that it wasn't dismissed, so a dismissed one never flashes on screen. In Astro, Banner.client.ts does the same work in the browser.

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

## Usage code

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

## Variants code

:::frameworks

**React**

```tsx
import { Banner } from "@butterui/react";

export function Example() {
  return (
    <div className="flex w-full flex-col gap-2">
      <Banner variant="default">New: dark mode for every component.</Banner>
      <Banner variant="muted">Docs moved to a new address.</Banner>
      <Banner variant="dark">Black Friday: 40% off Pro.</Banner>
      <Banner variant="outline">Scheduled maintenance on Sunday.</Banner>
      <Banner variant="warning">Your trial ends in 3 days.</Banner>
      <Banner variant="info-solid">Version 2.0 is out.</Banner>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Banner } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full flex-col gap-2">
    <Banner variant="default">New: dark mode for every component.</Banner>
    <Banner variant="muted">Docs moved to a new address.</Banner>
    <Banner variant="dark">Black Friday: 40% off Pro.</Banner>
    <Banner variant="outline">Scheduled maintenance on Sunday.</Banner>
    <Banner variant="warning">Your trial ends in 3 days.</Banner>
    <Banner variant="info-solid">Version 2.0 is out.</Banner>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Banner } from "@butterui/svelte";
</script>

<div class="flex w-full flex-col gap-2">
  <Banner variant="default">New: dark mode for every component.</Banner>
  <Banner variant="muted">Docs moved to a new address.</Banner>
  <Banner variant="dark">Black Friday: 40% off Pro.</Banner>
  <Banner variant="outline">Scheduled maintenance on Sunday.</Banner>
  <Banner variant="warning">Your trial ends in 3 days.</Banner>
  <Banner variant="info-solid">Version 2.0 is out.</Banner>
</div>
```

**Solid**

```tsx
import { Banner } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full flex-col gap-2">
      <Banner variant="default">New: dark mode for every component.</Banner>
      <Banner variant="muted">Docs moved to a new address.</Banner>
      <Banner variant="dark">Black Friday: 40% off Pro.</Banner>
      <Banner variant="outline">Scheduled maintenance on Sunday.</Banner>
      <Banner variant="warning">Your trial ends in 3 days.</Banner>
      <Banner variant="info-solid">Version 2.0 is out.</Banner>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Banner } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full flex-col gap-2">
      <Banner variant="default">New: dark mode for every component.</Banner>
      <Banner variant="muted">Docs moved to a new address.</Banner>
      <Banner variant="dark">Black Friday: 40% off Pro.</Banner>
      <Banner variant="outline">Scheduled maintenance on Sunday.</Banner>
      <Banner variant="warning">Your trial ends in 3 days.</Banner>
      <Banner variant="info-solid">Version 2.0 is out.</Banner>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Banner } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Banner],
  template: `
    <div class="flex w-full flex-col gap-2">
      <uf-banner variant="default">New: dark mode for every component.</uf-banner>
      <uf-banner variant="muted">Docs moved to a new address.</uf-banner>
      <uf-banner variant="dark">Black Friday: 40% off Pro.</uf-banner>
      <uf-banner variant="outline">Scheduled maintenance on Sunday.</uf-banner>
      <uf-banner variant="warning">Your trial ends in 3 days.</uf-banner>
      <uf-banner variant="info-solid">Version 2.0 is out.</uf-banner>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Banner } from "@butterui/astro";
---

<div class="flex w-full flex-col gap-2">
  <Banner variant="default">New: dark mode for every component.</Banner>
  <Banner variant="muted">Docs moved to a new address.</Banner>
  <Banner variant="dark">Black Friday: 40% off Pro.</Banner>
  <Banner variant="outline">Scheduled maintenance on Sunday.</Banner>
  <Banner variant="warning">Your trial ends in 3 days.</Banner>
  <Banner variant="info-solid">Version 2.0 is out.</Banner>
</div>
```

:::

## Floating code

:::frameworks

**React**

```tsx
import { Banner, Button } from "@butterui/react";

export function Example() {
  return (
    <div className="relative h-36 w-full overflow-hidden rounded-lg border border-dashed [transform:translateZ(0)]">
      <Banner
        floating
        align="end"
        dismissible
        variant="dark"
        actions={<Button size="sm" variant="secondary">OK</Button>}
      >
        We use cookies to keep you signed in.
      </Banner>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Banner, Button } from "@butterui/vue";
</script>

<template>
  <div class="relative h-36 w-full overflow-hidden rounded-lg border border-dashed [transform:translateZ(0)]">
    <Banner floating align="end" dismissible variant="dark">
      We use cookies to keep you signed in.
      <template #actions>
        <Button size="sm" variant="secondary">OK</Button>
      </template>
    </Banner>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Banner, Button } from "@butterui/svelte";
</script>

<div class="relative h-36 w-full overflow-hidden rounded-lg border border-dashed [transform:translateZ(0)]">
  <Banner floating align="end" dismissible variant="dark">
    We use cookies to keep you signed in.
    {#snippet actions()}
      <Button size="sm" variant="secondary">OK</Button>
    {/snippet}
  </Banner>
</div>
```

**Solid**

```tsx
import { Banner, Button } from "@butterui/solid";

export function Example() {
  return (
    <div class="relative h-36 w-full overflow-hidden rounded-lg border border-dashed [transform:translateZ(0)]">
      <Banner
        floating
        align="end"
        dismissible
        variant="dark"
        actions={<Button size="sm" variant="secondary">OK</Button>}
      >
        We use cookies to keep you signed in.
      </Banner>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Banner, Button } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="relative h-36 w-full overflow-hidden rounded-lg border border-dashed [transform:translateZ(0)]">
      <Banner
        floating
        align="end"
        dismissible
        variant="dark"
        actions$={() => <Button size="sm" variant="secondary">OK</Button>}
      >
        We use cookies to keep you signed in.
      </Banner>
    </div>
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
    <div class="relative h-36 w-full overflow-hidden rounded-lg border border-dashed [transform:translateZ(0)]">
      <uf-banner [floating]="true" align="end" [dismissible]="true" variant="dark">
        We use cookies to keep you signed in.
        <ng-template ufBannerActions>
          <uf-button size="sm" variant="secondary">OK</uf-button>
        </ng-template>
      </uf-banner>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Banner, Button } from "@butterui/astro";
---

<div class="relative h-36 w-full overflow-hidden rounded-lg border border-dashed [transform:translateZ(0)]">
  <Banner floating align="end" dismissible variant="dark">
    We use cookies to keep you signed in.
    <Button slot="actions" size="sm" variant="secondary">OK</Button>
  </Banner>
</div>
```

:::

## Pinned banners

With `position="top"` or `"bottom"`, the banner is fixed to that edge of the window and covers what's beneath it. Leave room for it, such as with padding on the page's top or bottom that matches the banner's height.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island. Its events are DOM events on the component's root element, such as `addEventListener("dismiss", …)`.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-variant`, `data-position` and `data-align`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="banner"][data-variant="outline"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `storageKey` | `string` | — | Unique key. When set, dismissing the banner is remembered in localStorage so it stays hidden on future page loads. |
| `dismissible` | `boolean` | `false` | Shows a close button that hides the banner. |
| `dismissLabel` | `string` | `"Dismiss banner"` | The close button's name for screen readers. |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "muted" \| "dark"` | `"default"` | "dark" inverts the theme tokens (near-black in light mode); "outline" is a clean bordered card on the page background. The tones match Alert's, each with a stronger `-solid` version. |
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

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"banner"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "muted" \| "dark"` | The `variant` prop. |
| `data-position` | `"static" \| "top" \| "bottom"` | The `position` prop. |
| `data-align` | `"stretch" \| "start" \| "center" \| "end"` | The `align` prop. |

Angular selector: `<uf-banner>`
