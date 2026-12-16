---
title: Marquee
description: "Scrolls its content horizontally in a continuous loop."
---

`duration` is the seconds one loop takes. Motion stops for users who prefer reduced motion.

::example{name="marquee/usage"}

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

## Code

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

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `duration` | `number` | `30` | Seconds for one full loop. Lower is faster. |
| `direction` | `"left" \| "right"` | `"left"` | The direction the content scrolls. |
| `pauseOnHover` | `boolean` | `true` | Pauses the motion while the pointer is over it. |
| `fade` | `boolean` | `true` | Fade the edges out with a mask. |
| `gap` | `number` | `32` | Gap between items in px. |

Angular selector: `<uf-marquee>`
