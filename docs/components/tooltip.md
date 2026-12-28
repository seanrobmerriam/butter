---
title: Tooltip
description: "A short label that appears while the pointer or focus is on an element."
---

## Usage

Wrap a button or link in TooltipTrigger. When it takes focus, the tooltip shows and describes it with `aria-describedby`. A tooltip is extra help, so an icon-only button still needs its own `aria-label`.

::example{name="tooltip/usage"}

## Plain text

Set `focusable` when the trigger is text rather than a control, so keyboard users can reach it too. It gets a dotted underline and a focus ring.

::example{name="tooltip/plain-text"}

## Placement and delay

`side` and `align` place it like Popover, and `sideOffset` sets the gap. Longer text wraps at 20rem. `delay` on Tooltip is how long the pointer rests before it shows (300 ms by default); focus shows it at once, and Escape hides it wherever focus is.

::example{name="tooltip/placement-and-delay"}

A tooltip that shows while the pointer or focus is on its TooltipTrigger, and describes the focused element inside it. The content sits inside this root, so moving the pointer from the trigger onto the content keeps it open. Escape closes it at once, wherever focus is.

## Import

:::frameworks

**React**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/react";
import { PlusSignIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline" iconOnly aria-label="Add to library">
          <HugeIcon icon={PlusSignIcon} size="sm" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">Add to library</TooltipContent>
    </Tooltip>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/vue";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Tooltip>
    <TooltipTrigger>
      <Button variant="outline" iconOnly aria-label="Add to library">
        <HugeIcon :icon="PlusSignIcon" size="sm" />
      </Button>
    </TooltipTrigger>
    <TooltipContent side="top">Add to library</TooltipContent>
  </Tooltip>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/svelte";
  import { PlusSignIcon } from "@hugeicons/core-free-icons";
</script>

<Tooltip>
  <TooltipTrigger>
    <Button variant="outline" iconOnly aria-label="Add to library">
      <HugeIcon icon={PlusSignIcon} size="sm" />
    </Button>
  </TooltipTrigger>
  <TooltipContent side="top">Add to library</TooltipContent>
</Tooltip>
```

**Solid**

```tsx
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/solid";
import { PlusSignIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline" iconOnly aria-label="Add to library">
          <HugeIcon icon={PlusSignIcon} size="sm" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">Add to library</TooltipContent>
    </Tooltip>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/qwik";
import { PlusSignIcon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline" iconOnly aria-label="Add to library">
          <HugeIcon icon={PlusSignIcon} size="sm" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">Add to library</TooltipContent>
    </Tooltip>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/angular";
import { PlusSignIcon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger],
  template: `
    <uf-tooltip>
      <uf-tooltip-trigger>
        <uf-button
          variant="outline"
          [iconOnly]="true"
          [ufAttributes]="{ 'aria-label': 'Add to library' }"
        >
          <uf-huge-icon [icon]="PlusSignIcon" size="sm" />
        </uf-button>
      </uf-tooltip-trigger>
      <uf-tooltip-content side="top">Add to library</uf-tooltip-content>
    </uf-tooltip>
  `,
})
export class Example {
  protected readonly PlusSignIcon = PlusSignIcon;
}
```

**Astro**

```astro
---
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/astro";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
---

<Tooltip>
  <TooltipTrigger>
    <Button variant="outline" iconOnly aria-label="Add to library">
      <HugeIcon icon={PlusSignIcon} size="sm" />
    </Button>
  </TooltipTrigger>
  <TooltipContent side="top">Add to library</TooltipContent>
</Tooltip>
```

:::

## Plain text code

:::frameworks

**React**

```tsx
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/react";

export function Example() {
  return (
    <div className="text-sm">
      Builds run on 
      <Tooltip>
        <TooltipTrigger focusable>CI</TooltipTrigger>
        <TooltipContent>Continuous integration</TooltipContent>
      </Tooltip>
       for every pull request.
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/vue";
</script>

<template>
  <div class="text-sm">
    Builds run on 
    <Tooltip>
      <TooltipTrigger focusable>CI</TooltipTrigger>
      <TooltipContent>Continuous integration</TooltipContent>
    </Tooltip>
     for every pull request.
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/svelte";
</script>

<div class="text-sm">
  Builds run on 
  <Tooltip>
    <TooltipTrigger focusable>CI</TooltipTrigger>
    <TooltipContent>Continuous integration</TooltipContent>
  </Tooltip>
   for every pull request.
</div>
```

**Solid**

```tsx
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/solid";

export function Example() {
  return (
    <div class="text-sm">
      Builds run on 
      <Tooltip>
        <TooltipTrigger focusable>CI</TooltipTrigger>
        <TooltipContent>Continuous integration</TooltipContent>
      </Tooltip>
       for every pull request.
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="text-sm">
      Builds run on 
      <Tooltip>
        <TooltipTrigger focusable>CI</TooltipTrigger>
        <TooltipContent>Continuous integration</TooltipContent>
      </Tooltip>
       for every pull request.
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Tooltip, TooltipContent, TooltipTrigger],
  template: `
    <div class="text-sm">
      Builds run on 
      <uf-tooltip>
        <uf-tooltip-trigger [focusable]="true">CI</uf-tooltip-trigger>
        <uf-tooltip-content>Continuous integration</uf-tooltip-content>
      </uf-tooltip>
       for every pull request.
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/astro";
---

<div class="text-sm">
  Builds run on 
  <Tooltip>
    <TooltipTrigger focusable>CI</TooltipTrigger>
    <TooltipContent>Continuous integration</TooltipContent>
  </Tooltip>
   for every pull request.
</div>
```

:::

## Placement and delay code

:::frameworks

**React**

```tsx
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/react";

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3 py-10">
      <Tooltip delay={0}>
        <TooltipTrigger><Button variant="outline" size="sm">No delay</Button></TooltipTrigger>
        <TooltipContent side="bottom" align="start">
          Shows as soon as the pointer arrives.
        </TooltipContent>
      </Tooltip>
      <Tooltip delay={800}>
        <TooltipTrigger><Button variant="outline" size="sm">Slow</Button></TooltipTrigger>
        <TooltipContent side="right">
          Waits 800 ms, so it stays out of the way of a passing pointer.
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-wrap items-center gap-3 py-10">
    <Tooltip :delay="0">
      <TooltipTrigger><Button variant="outline" size="sm">No delay</Button></TooltipTrigger>
      <TooltipContent side="bottom" align="start">
        Shows as soon as the pointer arrives.
      </TooltipContent>
    </Tooltip>
    <Tooltip :delay="800">
      <TooltipTrigger><Button variant="outline" size="sm">Slow</Button></TooltipTrigger>
      <TooltipContent side="right">
        Waits 800 ms, so it stays out of the way of a passing pointer.
      </TooltipContent>
    </Tooltip>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/svelte";
</script>

<div class="flex flex-wrap items-center gap-3 py-10">
  <Tooltip delay={0}>
    <TooltipTrigger><Button variant="outline" size="sm">No delay</Button></TooltipTrigger>
    <TooltipContent side="bottom" align="start">
      Shows as soon as the pointer arrives.
    </TooltipContent>
  </Tooltip>
  <Tooltip delay={800}>
    <TooltipTrigger><Button variant="outline" size="sm">Slow</Button></TooltipTrigger>
    <TooltipContent side="right">
      Waits 800 ms, so it stays out of the way of a passing pointer.
    </TooltipContent>
  </Tooltip>
</div>
```

**Solid**

```tsx
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex flex-wrap items-center gap-3 py-10">
      <Tooltip delay={0}>
        <TooltipTrigger><Button variant="outline" size="sm">No delay</Button></TooltipTrigger>
        <TooltipContent side="bottom" align="start">
          Shows as soon as the pointer arrives.
        </TooltipContent>
      </Tooltip>
      <Tooltip delay={800}>
        <TooltipTrigger><Button variant="outline" size="sm">Slow</Button></TooltipTrigger>
        <TooltipContent side="right">
          Waits 800 ms, so it stays out of the way of a passing pointer.
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex flex-wrap items-center gap-3 py-10">
      <Tooltip delay={0}>
        <TooltipTrigger><Button variant="outline" size="sm">No delay</Button></TooltipTrigger>
        <TooltipContent side="bottom" align="start">
          Shows as soon as the pointer arrives.
        </TooltipContent>
      </Tooltip>
      <Tooltip delay={800}>
        <TooltipTrigger><Button variant="outline" size="sm">Slow</Button></TooltipTrigger>
        <TooltipContent side="right">
          Waits 800 ms, so it stays out of the way of a passing pointer.
        </TooltipContent>
      </Tooltip>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, Tooltip, TooltipContent, TooltipTrigger],
  template: `
    <div class="flex flex-wrap items-center gap-3 py-10">
      <uf-tooltip [delay]="0">
        <uf-tooltip-trigger>
          <uf-button variant="outline" size="sm">No delay</uf-button>
        </uf-tooltip-trigger>
        <uf-tooltip-content side="bottom" align="start">
          Shows as soon as the pointer arrives.
        </uf-tooltip-content>
      </uf-tooltip>
      <uf-tooltip [delay]="800">
        <uf-tooltip-trigger>
          <uf-button variant="outline" size="sm">Slow</uf-button>
        </uf-tooltip-trigger>
        <uf-tooltip-content side="right">
          Waits 800 ms, so it stays out of the way of a passing pointer.
        </uf-tooltip-content>
      </uf-tooltip>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/astro";
---

<div class="flex flex-wrap items-center gap-3 py-10">
  <Tooltip delay={0}>
    <TooltipTrigger><Button variant="outline" size="sm">No delay</Button></TooltipTrigger>
    <TooltipContent side="bottom" align="start">
      Shows as soon as the pointer arrives.
    </TooltipContent>
  </Tooltip>
  <Tooltip delay={800}>
    <TooltipTrigger><Button variant="outline" size="sm">Slow</Button></TooltipTrigger>
    <TooltipContent side="right">
      Waits 800 ms, so it stays out of the way of a passing pointer.
    </TooltipContent>
  </Tooltip>
</div>
```

:::

In Astro, the Tooltip root dispatches an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-side` and `data-align`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="tooltip-content"][data-side="bottom"] {
  /* your styles */
}
```

## API reference

### Tooltip

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `delay` | `number` | `300` | Milliseconds the pointer rests on the trigger before it shows. Focus shows it at once. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"tooltip"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the tooltip is open. |

Angular selector: `<uf-tooltip>`

### TooltipContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | `"top"` | The side of the trigger the panel opens on. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | How the panel lines up with its trigger. |
| `sideOffset` | `number` | `4` | Pixels between the trigger and the tooltip. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"tooltip-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the tooltip is open. |
| `data-side` | `"top" \| "bottom" \| "right" \| "left"` | The `side` prop. |
| `data-align` | `"start" \| "center" \| "end"` | The `align` prop. |

Angular selector: `<uf-tooltip-content>`

### TooltipTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `focusable` | `boolean` | `false` | Makes the trigger itself take focus, for plain text. Leave it off when it wraps a button or link, which take focus on their own and get the description when focused. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"tooltip-trigger"` | Names the part, on its root element. |

Angular selector: `<uf-tooltip-trigger>`
