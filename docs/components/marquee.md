---
title: Marquee
description: "Scrolls its content horizontally in a continuous loop."
---

## Usage

`duration` is the seconds one loop takes. It pauses while the pointer is over it or focus is inside it; set `paused` to stop it from your own control. For users who prefer reduced motion, it stands still and wraps its items instead.

::example{name="marquee/usage"}

## Direction

`direction="right"` runs the loop the other way. `fade` masks the edges; turn it off for a hard edge.

::example{name="marquee/direction"}

Scrolls its content horizontally in a continuous loop. The content is rendered twice for a seamless loop; the copy is hidden from assistive tech and can't take focus. With reduced motion, it stands still and wraps its items instead.

## Import

:::frameworks

**React**

```ts
import { Marquee } from "@butterui/react";
```

**Vue**

```ts
import { Marquee } from "@butterui/vue";
```

**Svelte**

```ts
import { Marquee } from "@butterui/svelte";
```

**Solid**

```ts
import { Marquee } from "@butterui/solid";
```

**Qwik**

```ts
import { Marquee } from "@butterui/qwik";
```

**Angular**

```ts
import { Marquee } from "@butterui/angular";
```

**Astro**

```ts
import { Marquee } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Marquee } from "@butterui/react";

export function Example() {
  return (
    <Marquee duration={20} gap={48}>
      <span>Astro</span>
      <span>React</span>
      <span>Vue</span>
      <span>Svelte</span>
      <span>Solid</span>
      <span>Qwik</span>
      <span>Angular</span>
    </Marquee>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Marquee } from "@butterui/vue";
</script>

<template>
  <Marquee :duration="20" :gap="48">
    <span>Astro</span>
    <span>React</span>
    <span>Vue</span>
    <span>Svelte</span>
    <span>Solid</span>
    <span>Qwik</span>
    <span>Angular</span>
  </Marquee>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Marquee } from "@butterui/svelte";
</script>

<Marquee duration={20} gap={48}>
  <span>Astro</span>
  <span>React</span>
  <span>Vue</span>
  <span>Svelte</span>
  <span>Solid</span>
  <span>Qwik</span>
  <span>Angular</span>
</Marquee>
```

**Solid**

```tsx
import { Marquee } from "@butterui/solid";

export function Example() {
  return (
    <Marquee duration={20} gap={48}>
      <span>Astro</span>
      <span>React</span>
      <span>Vue</span>
      <span>Svelte</span>
      <span>Solid</span>
      <span>Qwik</span>
      <span>Angular</span>
    </Marquee>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Marquee } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Marquee duration={20} gap={48}>
      <span>Astro</span>
      <span>React</span>
      <span>Vue</span>
      <span>Svelte</span>
      <span>Solid</span>
      <span>Qwik</span>
      <span>Angular</span>
    </Marquee>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Marquee, MarqueeDefault } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Marquee, MarqueeDefault],
  template: `
    <uf-marquee [duration]="20" [gap]="48">
      <ng-template ufMarqueeDefault>
        <span>Astro</span>
        <span>React</span>
        <span>Vue</span>
        <span>Svelte</span>
        <span>Solid</span>
        <span>Qwik</span>
        <span>Angular</span>
      </ng-template>
    </uf-marquee>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Marquee } from "@butterui/astro";
---

<Marquee duration={20} gap={48}>
  <span>Astro</span>
  <span>React</span>
  <span>Vue</span>
  <span>Svelte</span>
  <span>Solid</span>
  <span>Qwik</span>
  <span>Angular</span>
</Marquee>
```

:::

## Direction code

:::frameworks

**React**

```tsx
import { Marquee } from "@butterui/react";

export function Example() {
  return (
    <Marquee direction="right" fade={false} duration={25}>
      <span className="rounded-full border px-3 py-1 text-sm">Fast</span>
      <span className="rounded-full border px-3 py-1 text-sm">Accessible</span>
      <span className="rounded-full border px-3 py-1 text-sm">Themeable</span>
      <span className="rounded-full border px-3 py-1 text-sm">Seven frameworks</span>
      <span className="rounded-full border px-3 py-1 text-sm">Open source</span>
    </Marquee>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Marquee } from "@butterui/vue";
</script>

<template>
  <Marquee direction="right" :fade="false" :duration="25">
    <span class="rounded-full border px-3 py-1 text-sm">Fast</span>
    <span class="rounded-full border px-3 py-1 text-sm">Accessible</span>
    <span class="rounded-full border px-3 py-1 text-sm">Themeable</span>
    <span class="rounded-full border px-3 py-1 text-sm">Seven frameworks</span>
    <span class="rounded-full border px-3 py-1 text-sm">Open source</span>
  </Marquee>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Marquee } from "@butterui/svelte";
</script>

<Marquee direction="right" fade={false} duration={25}>
  <span class="rounded-full border px-3 py-1 text-sm">Fast</span>
  <span class="rounded-full border px-3 py-1 text-sm">Accessible</span>
  <span class="rounded-full border px-3 py-1 text-sm">Themeable</span>
  <span class="rounded-full border px-3 py-1 text-sm">Seven frameworks</span>
  <span class="rounded-full border px-3 py-1 text-sm">Open source</span>
</Marquee>
```

**Solid**

```tsx
import { Marquee } from "@butterui/solid";

export function Example() {
  return (
    <Marquee direction="right" fade={false} duration={25}>
      <span class="rounded-full border px-3 py-1 text-sm">Fast</span>
      <span class="rounded-full border px-3 py-1 text-sm">Accessible</span>
      <span class="rounded-full border px-3 py-1 text-sm">Themeable</span>
      <span class="rounded-full border px-3 py-1 text-sm">Seven frameworks</span>
      <span class="rounded-full border px-3 py-1 text-sm">Open source</span>
    </Marquee>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Marquee } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Marquee direction="right" fade={false} duration={25}>
      <span class="rounded-full border px-3 py-1 text-sm">Fast</span>
      <span class="rounded-full border px-3 py-1 text-sm">Accessible</span>
      <span class="rounded-full border px-3 py-1 text-sm">Themeable</span>
      <span class="rounded-full border px-3 py-1 text-sm">Seven frameworks</span>
      <span class="rounded-full border px-3 py-1 text-sm">Open source</span>
    </Marquee>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Marquee, MarqueeDefault } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Marquee, MarqueeDefault],
  template: `
    <uf-marquee direction="right" [fade]="false" [duration]="25">
      <ng-template ufMarqueeDefault>
        <span class="rounded-full border px-3 py-1 text-sm">Fast</span>
        <span class="rounded-full border px-3 py-1 text-sm">Accessible</span>
        <span class="rounded-full border px-3 py-1 text-sm">Themeable</span>
        <span class="rounded-full border px-3 py-1 text-sm">Seven frameworks</span>
        <span class="rounded-full border px-3 py-1 text-sm">Open source</span>
      </ng-template>
    </uf-marquee>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Marquee } from "@butterui/astro";
---

<Marquee direction="right" fade={false} duration={25}>
  <span class="rounded-full border px-3 py-1 text-sm">Fast</span>
  <span class="rounded-full border px-3 py-1 text-sm">Accessible</span>
  <span class="rounded-full border px-3 py-1 text-sm">Themeable</span>
  <span class="rounded-full border px-3 py-1 text-sm">Seven frameworks</span>
  <span class="rounded-full border px-3 py-1 text-sm">Open source</span>
</Marquee>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-direction`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="marquee"][data-direction="right"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `duration` | `number` | `30` | Seconds for one full loop. Lower is faster. |
| `direction` | `"right" \| "left"` | `"left"` | The direction the content scrolls. |
| `pauseOnHover` | `boolean` | `true` | Pauses while the pointer is over it or focus is inside it. |
| `paused` | `boolean` | `false` | Stops the motion, for example from your own pause button. |
| `fade` | `boolean` | `true` | Fade the edges out with a mask. |
| `gap` | `number` | `32` | Gap between items in px. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"marquee"` | Names the part, on its root element. |
| `data-direction` | `"right" \| "left"` | The `direction` prop. |

Angular selector: `<uf-marquee>`
