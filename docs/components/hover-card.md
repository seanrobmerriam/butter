---
title: Hover Card
description: "Previews content in a card while the pointer or focus rests on a trigger."
---

## Usage

Wrap a link or button in HoverCardTrigger. The card opens after `openDelay` ms (200 by default) of hover or keyboard focus and closes `closeDelay` ms (300) after both leave, so the pointer can move onto it. Escape closes it wherever focus is. Touch screens can't hover, so keep anything people need reachable another way, such as the link's own page.

::example{name="hover-card/usage"}

## Placement

`side` takes `top`, `right`, `bottom` or `left`, and `align` lines the card up with the trigger's `start`, `center` or `end`. `sideOffset` sets the gap in pixels.

::example{name="hover-card/placement"}

A card that opens while the pointer or focus rests on its HoverCardTrigger. The content sits inside this root, so moving the pointer from the trigger onto the content keeps it open. Escape closes it at once, wherever focus is. It adds to what the trigger already says, so keep anything people need elsewhere too: touch screens can't hover.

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

## Usage code

:::frameworks

**React**

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/react";

export function Example() {
  return (
    <HoverCard openDelay={300}>
      <HoverCardTrigger>
        <a href="/@butterui" className="font-medium underline underline-offset-4">@butterui</a>
      </HoverCardTrigger>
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
    <HoverCardTrigger>
      <a href="/@butterui" class="font-medium underline underline-offset-4">@butterui</a>
    </HoverCardTrigger>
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
  <HoverCardTrigger>
    <a href="/@butterui" class="font-medium underline underline-offset-4">@butterui</a>
  </HoverCardTrigger>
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
      <HoverCardTrigger>
        <a href="/@butterui" class="font-medium underline underline-offset-4">@butterui</a>
      </HoverCardTrigger>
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
      <HoverCardTrigger>
        <a href="/@butterui" class="font-medium underline underline-offset-4">@butterui</a>
      </HoverCardTrigger>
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
      <uf-hover-card-trigger>
        <a href="/@butterui" class="font-medium underline underline-offset-4">@butterui</a>
      </uf-hover-card-trigger>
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
  <HoverCardTrigger>
    <a href="/@butterui" class="font-medium underline underline-offset-4">@butterui</a>
  </HoverCardTrigger>
  <HoverCardContent align="start">
    <p class="text-sm">Components for every framework. Joined December 2026.</p>
  </HoverCardContent>
</HoverCard>
```

:::

## Placement code

:::frameworks

**React**

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/react";

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-6 py-28">
      <HoverCard openDelay={0}>
        <HoverCardTrigger>
          <a href="#" className="underline underline-offset-4">Above</a>
        </HoverCardTrigger>
        <HoverCardContent side="top" className="w-56 text-sm">
          This card opens above the link.
        </HoverCardContent>
      </HoverCard>
      <HoverCard openDelay={0}>
        <HoverCardTrigger>
          <a href="#" className="underline underline-offset-4">Beside</a>
        </HoverCardTrigger>
        <HoverCardContent side="right" sideOffset={8} className="w-56 text-sm">
          This one opens to the right, 8 px away.
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-wrap items-center gap-6 py-28">
    <HoverCard :openDelay="0">
      <HoverCardTrigger>
        <a href="#" class="underline underline-offset-4">Above</a>
      </HoverCardTrigger>
      <HoverCardContent side="top" class="w-56 text-sm">
        This card opens above the link.
      </HoverCardContent>
    </HoverCard>
    <HoverCard :openDelay="0">
      <HoverCardTrigger>
        <a href="#" class="underline underline-offset-4">Beside</a>
      </HoverCardTrigger>
      <HoverCardContent side="right" :sideOffset="8" class="w-56 text-sm">
        This one opens to the right, 8 px away.
      </HoverCardContent>
    </HoverCard>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/svelte";
</script>

<div class="flex flex-wrap items-center gap-6 py-28">
  <HoverCard openDelay={0}>
    <HoverCardTrigger>
      <a href="#" class="underline underline-offset-4">Above</a>
    </HoverCardTrigger>
    <HoverCardContent side="top" class="w-56 text-sm">
      This card opens above the link.
    </HoverCardContent>
  </HoverCard>
  <HoverCard openDelay={0}>
    <HoverCardTrigger>
      <a href="#" class="underline underline-offset-4">Beside</a>
    </HoverCardTrigger>
    <HoverCardContent side="right" sideOffset={8} class="w-56 text-sm">
      This one opens to the right, 8 px away.
    </HoverCardContent>
  </HoverCard>
</div>
```

**Solid**

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex flex-wrap items-center gap-6 py-28">
      <HoverCard openDelay={0}>
        <HoverCardTrigger>
          <a href="#" class="underline underline-offset-4">Above</a>
        </HoverCardTrigger>
        <HoverCardContent side="top" class="w-56 text-sm">
          This card opens above the link.
        </HoverCardContent>
      </HoverCard>
      <HoverCard openDelay={0}>
        <HoverCardTrigger>
          <a href="#" class="underline underline-offset-4">Beside</a>
        </HoverCardTrigger>
        <HoverCardContent side="right" sideOffset={8} class="w-56 text-sm">
          This one opens to the right, 8 px away.
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex flex-wrap items-center gap-6 py-28">
      <HoverCard openDelay={0}>
        <HoverCardTrigger>
          <a href="#" class="underline underline-offset-4">Above</a>
        </HoverCardTrigger>
        <HoverCardContent side="top" class="w-56 text-sm">
          This card opens above the link.
        </HoverCardContent>
      </HoverCard>
      <HoverCard openDelay={0}>
        <HoverCardTrigger>
          <a href="#" class="underline underline-offset-4">Beside</a>
        </HoverCardTrigger>
        <HoverCardContent side="right" sideOffset={8} class="w-56 text-sm">
          This one opens to the right, 8 px away.
        </HoverCardContent>
      </HoverCard>
    </div>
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
    <div class="flex flex-wrap items-center gap-6 py-28">
      <uf-hover-card [openDelay]="0">
        <uf-hover-card-trigger>
          <a href="#" class="underline underline-offset-4">Above</a>
        </uf-hover-card-trigger>
        <uf-hover-card-content side="top" class="w-56 text-sm">
          This card opens above the link.
        </uf-hover-card-content>
      </uf-hover-card>
      <uf-hover-card [openDelay]="0">
        <uf-hover-card-trigger>
          <a href="#" class="underline underline-offset-4">Beside</a>
        </uf-hover-card-trigger>
        <uf-hover-card-content side="right" [sideOffset]="8" class="w-56 text-sm">
          This one opens to the right, 8 px away.
        </uf-hover-card-content>
      </uf-hover-card>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/astro";
---

<div class="flex flex-wrap items-center gap-6 py-28">
  <HoverCard openDelay={0}>
    <HoverCardTrigger>
      <a href="#" class="underline underline-offset-4">Above</a>
    </HoverCardTrigger>
    <HoverCardContent side="top" class="w-56 text-sm">
      This card opens above the link.
    </HoverCardContent>
  </HoverCard>
  <HoverCard openDelay={0}>
    <HoverCardTrigger>
      <a href="#" class="underline underline-offset-4">Beside</a>
    </HoverCardTrigger>
    <HoverCardContent side="right" sideOffset={8} class="w-56 text-sm">
      This one opens to the right, 8 px away.
    </HoverCardContent>
  </HoverCard>
</div>
```

:::

In Astro, the HoverCard root dispatches an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-side` and `data-align`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="hover-card-content"][data-side="top"] {
  /* your styles */
}
```

## API reference

### HoverCard

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `openDelay` | `number` | `200` | Milliseconds the pointer or focus rests on the trigger before the card opens. |
| `closeDelay` | `number` | `300` | Milliseconds after the pointer or focus leaves before the card closes. |
| `inline` | `boolean` | `false` | Renders a `<span>` rather than a `<div>`, so the card can sit in a paragraph. Set it on HoverCardContent too. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"hover-card"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the card is open. |

Angular selector: `<uf-hover-card>`

### HoverCardContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"center"` | How the panel lines up with its trigger. |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | `"bottom"` | The side of the trigger the panel opens on. |
| `sideOffset` | `number` | `4` | Pixels between the trigger and the card. |
| `inline` | `boolean` | `false` | Renders a `<span>` rather than a `<div>`, for a HoverCard in a paragraph. Its content must be inline elements too. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"hover-card-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the card is open. |
| `data-side` | `"top" \| "bottom" \| "right" \| "left"` | The `side` prop. |
| `data-align` | `"start" \| "center" \| "end"` | The `align` prop. |

Angular selector: `<uf-hover-card-content>`

### HoverCardTrigger

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"hover-card-trigger"` | Names the part, on its root element. |

Angular selector: `<uf-hover-card-trigger>`
