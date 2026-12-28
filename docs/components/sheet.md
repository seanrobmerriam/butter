---
title: Sheet
description: "A modal panel that slides in from an edge of the screen."
---

## Usage

SheetTrigger is a button styled like Button (`variant` defaults to `outline`; `size` takes Button's sizes), so put text or an icon in it rather than another Button. The sheet works like Dialog: focus moves in and stays inside, and Escape, the overlay, the X button or anything in a SheetClose closes it. Set `duration` to change how long the slide takes, in milliseconds. It's skipped for users who prefer reduced motion.

::example{name="sheet/usage"}

## Sides and floating

`side` slides the panel in from the `top`, `right`, `bottom` or `left`. `floating` keeps it off the screen's edges with rounded corners. Long content scrolls inside the panel, and SheetFooter stays at the bottom.

::example{name="sheet/sides-and-floating"}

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

## Usage code

:::frameworks

**React**

```tsx
import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/react";

export function Example() {
  return (
    <Sheet>
      <SheetTrigger>Open cart</SheetTrigger>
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
    <SheetTrigger>Open cart</SheetTrigger>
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
  <SheetTrigger>Open cart</SheetTrigger>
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
      <SheetTrigger>Open cart</SheetTrigger>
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
      <SheetTrigger>Open cart</SheetTrigger>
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
      <uf-sheet-trigger>Open cart</uf-sheet-trigger>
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
  <SheetTrigger>Open cart</SheetTrigger>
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

## Sides and floating code

:::frameworks

**React**

```tsx
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/react";

export function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Sheet>
        <SheetTrigger size="sm">Left</SheetTrigger>
        <SheetOverlay />
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription>Slides in from the left.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger size="sm">Bottom</SheetTrigger>
        <SheetOverlay />
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Share</SheetTitle>
            <SheetDescription>Slides up from the bottom.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger size="sm">Floating</SheetTrigger>
        <SheetOverlay />
        <SheetContent side="right" floating>
          <SheetHeader>
            <SheetTitle>Notifications</SheetTitle>
            <SheetDescription>Keeps a gap from the edges.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <Sheet>
      <SheetTrigger size="sm">Left</SheetTrigger>
      <SheetOverlay />
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription>Slides in from the left.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
    <Sheet>
      <SheetTrigger size="sm">Bottom</SheetTrigger>
      <SheetOverlay />
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Share</SheetTitle>
          <SheetDescription>Slides up from the bottom.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
    <Sheet>
      <SheetTrigger size="sm">Floating</SheetTrigger>
      <SheetOverlay />
      <SheetContent side="right" floating>
        <SheetHeader>
          <SheetTitle>Notifications</SheetTitle>
          <SheetDescription>Keeps a gap from the edges.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/svelte";
</script>

<div class="flex flex-wrap gap-3">
  <Sheet>
    <SheetTrigger size="sm">Left</SheetTrigger>
    <SheetOverlay />
    <SheetContent side="left">
      <SheetHeader>
        <SheetTitle>Menu</SheetTitle>
        <SheetDescription>Slides in from the left.</SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
  <Sheet>
    <SheetTrigger size="sm">Bottom</SheetTrigger>
    <SheetOverlay />
    <SheetContent side="bottom">
      <SheetHeader>
        <SheetTitle>Share</SheetTitle>
        <SheetDescription>Slides up from the bottom.</SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
  <Sheet>
    <SheetTrigger size="sm">Floating</SheetTrigger>
    <SheetOverlay />
    <SheetContent side="right" floating>
      <SheetHeader>
        <SheetTitle>Notifications</SheetTitle>
        <SheetDescription>Keeps a gap from the edges.</SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
</div>
```

**Solid**

```tsx
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex flex-wrap gap-3">
      <Sheet>
        <SheetTrigger size="sm">Left</SheetTrigger>
        <SheetOverlay />
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription>Slides in from the left.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger size="sm">Bottom</SheetTrigger>
        <SheetOverlay />
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Share</SheetTitle>
            <SheetDescription>Slides up from the bottom.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger size="sm">Floating</SheetTrigger>
        <SheetOverlay />
        <SheetContent side="right" floating>
          <SheetHeader>
            <SheetTitle>Notifications</SheetTitle>
            <SheetDescription>Keeps a gap from the edges.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex flex-wrap gap-3">
      <Sheet>
        <SheetTrigger size="sm">Left</SheetTrigger>
        <SheetOverlay />
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription>Slides in from the left.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger size="sm">Bottom</SheetTrigger>
        <SheetOverlay />
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Share</SheetTitle>
            <SheetDescription>Slides up from the bottom.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger size="sm">Floating</SheetTrigger>
        <SheetOverlay />
        <SheetContent side="right" floating>
          <SheetHeader>
            <SheetTitle>Notifications</SheetTitle>
            <SheetDescription>Keeps a gap from the edges.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Sheet, SheetContent, SheetDescription, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger],
  template: `
    <div class="flex flex-wrap gap-3">
      <uf-sheet>
        <uf-sheet-trigger size="sm">Left</uf-sheet-trigger>
        <uf-sheet-overlay />
        <uf-sheet-content side="left">
          <uf-sheet-header>
            <uf-sheet-title>Menu</uf-sheet-title>
            <uf-sheet-description>Slides in from the left.</uf-sheet-description>
          </uf-sheet-header>
        </uf-sheet-content>
      </uf-sheet>
      <uf-sheet>
        <uf-sheet-trigger size="sm">Bottom</uf-sheet-trigger>
        <uf-sheet-overlay />
        <uf-sheet-content side="bottom">
          <uf-sheet-header>
            <uf-sheet-title>Share</uf-sheet-title>
            <uf-sheet-description>Slides up from the bottom.</uf-sheet-description>
          </uf-sheet-header>
        </uf-sheet-content>
      </uf-sheet>
      <uf-sheet>
        <uf-sheet-trigger size="sm">Floating</uf-sheet-trigger>
        <uf-sheet-overlay />
        <uf-sheet-content side="right" [floating]="true">
          <uf-sheet-header>
            <uf-sheet-title>Notifications</uf-sheet-title>
            <uf-sheet-description>Keeps a gap from the edges.</uf-sheet-description>
          </uf-sheet-header>
        </uf-sheet-content>
      </uf-sheet>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/astro";
---

<div class="flex flex-wrap gap-3">
  <Sheet>
    <SheetTrigger size="sm">Left</SheetTrigger>
    <SheetOverlay />
    <SheetContent side="left">
      <SheetHeader>
        <SheetTitle>Menu</SheetTitle>
        <SheetDescription>Slides in from the left.</SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
  <Sheet>
    <SheetTrigger size="sm">Bottom</SheetTrigger>
    <SheetOverlay />
    <SheetContent side="bottom">
      <SheetHeader>
        <SheetTitle>Share</SheetTitle>
        <SheetDescription>Slides up from the bottom.</SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
  <Sheet>
    <SheetTrigger size="sm">Floating</SheetTrigger>
    <SheetOverlay />
    <SheetContent side="right" floating>
      <SheetHeader>
        <SheetTitle>Notifications</SheetTitle>
        <SheetDescription>Keeps a gap from the edges.</SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
</div>
```

:::

`showClose: false` on SheetContent hides the X button, and `closeLabel` renames it. `defaultOpen` opens the sheet on first render when `v-model:open` isn't bound. In Astro, the Sheet root dispatches an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-side`, `data-variant`, `data-size` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="sheet"][data-state="open"] {
  /* your styles */
}
```

## API reference

### Sheet

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `duration` | `number` | `500` | Milliseconds the panel takes to slide in and out. |
| `defaultOpen` | `boolean` | `false` | Open at first, when the `open` model isn't bound. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"sheet"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the sheet is open. |

Angular selector: `<uf-sheet>`

### SheetClose

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"sheet-close"` | Names the part, on its root element. |

Angular selector: `<uf-sheet-close>`

### SheetContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | `"right"` | The edge of the screen the panel slides in from. |
| `floating` | `boolean` | `false` | Detach the panel from the screen edges with margins and rounded corners |
| `showClose` | `boolean` | `true` | Shows the X button in the top corner. |
| `closeLabel` | `string` | `"Close"` | The X button's accessible name. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"sheet-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the Sheet is open. |
| `data-side` | `"top" \| "bottom" \| "right" \| "left"` | The `side` prop. |

Inside it:

- `[data-slot="sheet-close-button"]`: The close button in the corner.

Angular selector: `<uf-sheet-content>`

### SheetDescription

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"sheet-description"` | Names the part, on its root element. |

Angular selector: `<uf-sheet-description>`

### SheetFooter

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"sheet-footer"` | Names the part, on its root element. |

Angular selector: `<uf-sheet-footer>`

### SheetHeader

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"sheet-header"` | Names the part, on its root element. |

Angular selector: `<uf-sheet-header>`

### SheetOverlay

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"sheet-overlay"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the Sheet is open. |

Angular selector: `<uf-sheet-overlay>`

### SheetTitle

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"sheet-title"` | Names the part, on its root element. |

Angular selector: `<uf-sheet-title>`

### SheetTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"outline"` | Button's variants (default: outline). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Button's sizes: xs, sm, default, lg or xl. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"sheet-trigger"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the Sheet is open. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-sheet-trigger>`
