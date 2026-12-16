---
title: Hover Card
description: "Previews content in a card while the pointer or focus rests on a trigger."
---

::example{name="hover-card/usage"}

A card that opens while the pointer or focus rests on its HoverCardTrigger. The content sits inside this root, so moving the pointer from the trigger onto the content keeps it open. Escape closes it at once.

## Import

:::frameworks

**React**

```ts
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/react";
```

**Vue**

```ts
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/react";

export function Example() {
  return (
    <HoverCard openDelay={300}>
      <HoverCardTrigger><a href="/@butterui">@butterui</a></HoverCardTrigger>
      <HoverCardContent align="start">
        <p className="text-sm">Components for every framework. Joined December 2026.</p>
      </HoverCardContent>
    </HoverCard>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/vue";
</script>

<template>
  <HoverCard :openDelay="300">
    <HoverCardTrigger><a href="/@butterui">@butterui</a></HoverCardTrigger>
    <HoverCardContent align="start">
      <p class="text-sm">Components for every framework. Joined December 2026.</p>
    </HoverCardContent>
  </HoverCard>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/svelte";
</script>

<HoverCard openDelay={300}>
  <HoverCardTrigger><a href="/@butterui">@butterui</a></HoverCardTrigger>
  <HoverCardContent align="start">
    <p class="text-sm">Components for every framework. Joined December 2026.</p>
  </HoverCardContent>
</HoverCard>
```

**Solid**

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/solid";

export function Example() {
  return (
    <HoverCard openDelay={300}>
      <HoverCardTrigger><a href="/@butterui">@butterui</a></HoverCardTrigger>
      <HoverCardContent align="start">
        <p class="text-sm">Components for every framework. Joined December 2026.</p>
      </HoverCardContent>
    </HoverCard>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <HoverCard openDelay={300}>
      <HoverCardTrigger><a href="/@butterui">@butterui</a></HoverCardTrigger>
      <HoverCardContent align="start">
        <p class="text-sm">Components for every framework. Joined December 2026.</p>
      </HoverCardContent>
    </HoverCard>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [HoverCard, HoverCardContent, HoverCardTrigger],
  template: `
    <uf-hover-card [openDelay]="300">
      <uf-hover-card-trigger><a href="/@butterui">@butterui</a></uf-hover-card-trigger>
      <uf-hover-card-content align="start">
        <p class="text-sm">Components for every framework. Joined December 2026.</p>
      </uf-hover-card-content>
    </uf-hover-card>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/astro";
---

<HoverCard openDelay={300}>
  <HoverCardTrigger><a href="/@butterui">@butterui</a></HoverCardTrigger>
  <HoverCardContent align="start">
    <p class="text-sm">Components for every framework. Joined December 2026.</p>
  </HoverCardContent>
</HoverCard>
```

:::

## API reference

### HoverCard

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `openDelay` | `number` | `200` | Milliseconds the pointer or focus rests on the trigger before the card opens. |
| `closeDelay` | `number` | `300` | Milliseconds after the pointer or focus leaves before the card closes. |

Angular selector: `<uf-hover-card>`

### HoverCardContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"center"` | How the panel lines up with its trigger. |
| `side` | `"top" \| "bottom"` | `"bottom"` | The side of the trigger the panel opens on. |
| `sideOffset` | `number` | `4` | Pixels between the trigger and the card. |

Angular selector: `<uf-hover-card-content>`

### HoverCardTrigger

Angular selector: `<uf-hover-card-trigger>`
