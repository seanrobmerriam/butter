---
title: Sheet
description: "A modal panel that slides in from an edge of the screen."
---

Set `duration` to change how long the slide takes, in milliseconds. It's skipped for users who prefer reduced motion.

::example{name="sheet/usage"}

A modal sheet. It owns the open state (the `open` model), and handles its parts' events here: a SheetTrigger opens it, a SheetClose and the overlay close it, Escape closes it, and Tab stays inside the content while it's open (its focus guards). Focus moves into the content on open and back to where it was on close, and the page doesn't scroll under it.

## Import

:::frameworks

**React**

```ts
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/react";

export function Example() {
  return (
    <Sheet>
      <SheetTrigger><Button variant="outline">Open cart</Button></SheetTrigger>
      <SheetOverlay />
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>2 items</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose><Button variant="outline">Keep shopping</Button></SheetClose>
          <Button>Check out</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/vue";
</script>

<template>
  <Sheet>
    <SheetTrigger><Button variant="outline">Open cart</Button></SheetTrigger>
    <SheetOverlay />
    <SheetContent side="right">
      <SheetHeader>
        <SheetTitle>Your cart</SheetTitle>
        <SheetDescription>2 items</SheetDescription>
      </SheetHeader>
      <SheetFooter>
        <SheetClose><Button variant="outline">Keep shopping</Button></SheetClose>
        <Button>Check out</Button>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/svelte";
</script>

<Sheet>
  <SheetTrigger><Button variant="outline">Open cart</Button></SheetTrigger>
  <SheetOverlay />
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Your cart</SheetTitle>
      <SheetDescription>2 items</SheetDescription>
    </SheetHeader>
    <SheetFooter>
      <SheetClose><Button variant="outline">Keep shopping</Button></SheetClose>
      <Button>Check out</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>
```

**Solid**

```tsx
import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Sheet>
      <SheetTrigger><Button variant="outline">Open cart</Button></SheetTrigger>
      <SheetOverlay />
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>2 items</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose><Button variant="outline">Keep shopping</Button></SheetClose>
          <Button>Check out</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Sheet>
      <SheetTrigger><Button variant="outline">Open cart</Button></SheetTrigger>
      <SheetOverlay />
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>2 items</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose><Button variant="outline">Keep shopping</Button></SheetClose>
          <Button>Check out</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger],
  template: `
    <uf-sheet>
      <uf-sheet-trigger><uf-button variant="outline">Open cart</uf-button></uf-sheet-trigger>
      <uf-sheet-overlay />
      <uf-sheet-content side="right">
        <uf-sheet-header>
          <uf-sheet-title>Your cart</uf-sheet-title>
          <uf-sheet-description>2 items</uf-sheet-description>
        </uf-sheet-header>
        <uf-sheet-footer>
          <uf-sheet-close><uf-button variant="outline">Keep shopping</uf-button></uf-sheet-close>
          <uf-button>Check out</uf-button>
        </uf-sheet-footer>
      </uf-sheet-content>
    </uf-sheet>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/astro";
---

<Sheet>
  <SheetTrigger><Button variant="outline">Open cart</Button></SheetTrigger>
  <SheetOverlay />
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Your cart</SheetTitle>
      <SheetDescription>2 items</SheetDescription>
    </SheetHeader>
    <SheetFooter>
      <SheetClose><Button variant="outline">Keep shopping</Button></SheetClose>
      <Button>Check out</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Sheet

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `duration` | `number` | `500` | Milliseconds the panel takes to slide in and out. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

Angular selector: `<uf-sheet>`

### SheetClose

Angular selector: `<uf-sheet-close>`

### SheetContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"right"` | The edge of the screen the panel slides in from. |
| `floating` | `boolean` | `false` | Detach the panel from the screen edges with margins and rounded corners |
| `showCloseButton` | `boolean` | `true` | Shows a close button in the panel's corner. |

Angular selector: `<uf-sheet-content>`

### SheetDescription

Angular selector: `<uf-sheet-description>`

### SheetFooter

Angular selector: `<uf-sheet-footer>`

### SheetHeader

Angular selector: `<uf-sheet-header>`

### SheetOverlay

Takes no children.

Angular selector: `<uf-sheet-overlay>`

### SheetTitle

Angular selector: `<uf-sheet-title>`

### SheetTrigger

Angular selector: `<uf-sheet-trigger>`
