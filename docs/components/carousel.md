---
title: Carousel
description: "A swipeable, scroll-snapping set of slides with previous/next controls, dots and thumbnails."
---

## Usage

::example{name="carousel/usage"}

## Responsive slides

`breakpoints` change `slidesPerView` and `spacing` per media query; later matches win. The side padding makes room for the arrows beside the slides.

::example{name="carousel/responsive-slides"}

A slide carousel on native scroll snapping, so it swipes and scrolls like the page. Its CarouselPrevious/Next, CarouselDots and CarouselThumbnails move it; the current slide is the `index` model.

## Import

:::frameworks

**React**

```ts
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious, CarouselThumbnail, CarouselThumbnails } from "@butterui/react";
```

**Vue**

```ts
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious, CarouselThumbnail, CarouselThumbnails } from "@butterui/vue";
```

**Svelte**

```ts
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious, CarouselThumbnail, CarouselThumbnails } from "@butterui/svelte";
```

**Solid**

```ts
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious, CarouselThumbnail, CarouselThumbnails } from "@butterui/solid";
```

**Qwik**

```ts
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious, CarouselThumbnail, CarouselThumbnails } from "@butterui/qwik";
```

**Angular**

```ts
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious, CarouselThumbnail, CarouselThumbnails } from "@butterui/angular";
```

**Astro**

```ts
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious, CarouselThumbnail, CarouselThumbnails } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/react";

export function Example() {
  return (
    <Carousel loop className="w-full max-w-sm">
      <CarouselContent>
        <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/vue";
</script>

<template>
  <Carousel loop class="w-full max-w-sm">
    <CarouselContent>
      <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
      <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
      <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
    <CarouselDots />
  </Carousel>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/svelte";
</script>

<Carousel loop class="w-full max-w-sm">
  <CarouselContent>
    <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
    <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
    <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
  <CarouselDots />
</Carousel>
```

**Solid**

```tsx
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/solid";

export function Example() {
  return (
    <Carousel loop class="w-full max-w-sm">
      <CarouselContent>
        <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Carousel loop class="w-full max-w-sm">
      <CarouselContent>
        <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious],
  template: `
    <uf-carousel [loop]="true" class="w-full max-w-sm">
      <uf-carousel-content>
        <uf-carousel-item><img src="/examples/slide-1.svg" alt="Slide 1" /></uf-carousel-item>
        <uf-carousel-item><img src="/examples/slide-2.svg" alt="Slide 2" /></uf-carousel-item>
        <uf-carousel-item><img src="/examples/slide-3.svg" alt="Slide 3" /></uf-carousel-item>
      </uf-carousel-content>
      <uf-carousel-previous />
      <uf-carousel-next />
      <uf-carousel-dots />
    </uf-carousel>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/astro";
---

<Carousel loop class="w-full max-w-sm">
  <CarouselContent>
    <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
    <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
    <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
  <CarouselDots />
</Carousel>
```

:::

## Responsive slides code

:::frameworks

**React**

```tsx
import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/react";

const breakpoints = [
  { query: "(min-width: 640px)", options: { slidesPerView: 2 } },
  { query: "(min-width: 1024px)", options: { slidesPerView: 3, spacing: 24 } },
];

export function Example() {
  return (
    <Carousel breakpoints={breakpoints} className="w-full min-w-0 px-12">
      <CarouselContent>
        <CarouselItem><Card><CardContent>One</CardContent></Card></CarouselItem>
        <CarouselItem><Card><CardContent>Two</CardContent></Card></CarouselItem>
        <CarouselItem><Card><CardContent>Three</CardContent></Card></CarouselItem>
        <CarouselItem><Card><CardContent>Four</CardContent></Card></CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/vue";

const breakpoints = [
  { query: "(min-width: 640px)", options: { slidesPerView: 2 } },
  { query: "(min-width: 1024px)", options: { slidesPerView: 3, spacing: 24 } },
];
</script>

<template>
  <Carousel :breakpoints="breakpoints" class="w-full min-w-0 px-12">
    <CarouselContent>
      <CarouselItem><Card><CardContent>One</CardContent></Card></CarouselItem>
      <CarouselItem><Card><CardContent>Two</CardContent></Card></CarouselItem>
      <CarouselItem><Card><CardContent>Three</CardContent></Card></CarouselItem>
      <CarouselItem><Card><CardContent>Four</CardContent></Card></CarouselItem>
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/svelte";

  const breakpoints = [
    { query: "(min-width: 640px)", options: { slidesPerView: 2 } },
    { query: "(min-width: 1024px)", options: { slidesPerView: 3, spacing: 24 } },
  ];
</script>

<Carousel breakpoints={breakpoints} class="w-full min-w-0 px-12">
  <CarouselContent>
    <CarouselItem><Card><CardContent>One</CardContent></Card></CarouselItem>
    <CarouselItem><Card><CardContent>Two</CardContent></Card></CarouselItem>
    <CarouselItem><Card><CardContent>Three</CardContent></Card></CarouselItem>
    <CarouselItem><Card><CardContent>Four</CardContent></Card></CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```

**Solid**

```tsx
import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/solid";

const breakpoints = [
  { query: "(min-width: 640px)", options: { slidesPerView: 2 } },
  { query: "(min-width: 1024px)", options: { slidesPerView: 3, spacing: 24 } },
];

export function Example() {
  return (
    <Carousel breakpoints={breakpoints} class="w-full min-w-0 px-12">
      <CarouselContent>
        <CarouselItem><Card><CardContent>One</CardContent></Card></CarouselItem>
        <CarouselItem><Card><CardContent>Two</CardContent></Card></CarouselItem>
        <CarouselItem><Card><CardContent>Three</CardContent></Card></CarouselItem>
        <CarouselItem><Card><CardContent>Four</CardContent></Card></CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/qwik";

const breakpoints = [
  { query: "(min-width: 640px)", options: { slidesPerView: 2 } },
  { query: "(min-width: 1024px)", options: { slidesPerView: 3, spacing: 24 } },
];

export const Example = component$(() => {
  return (
    <Carousel breakpoints={breakpoints} class="w-full min-w-0 px-12">
      <CarouselContent>
        <CarouselItem><Card><CardContent>One</CardContent></Card></CarouselItem>
        <CarouselItem><Card><CardContent>Two</CardContent></Card></CarouselItem>
        <CarouselItem><Card><CardContent>Three</CardContent></Card></CarouselItem>
        <CarouselItem><Card><CardContent>Four</CardContent></Card></CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious],
  template: `
    <uf-carousel [breakpoints]="breakpoints" class="w-full min-w-0 px-12">
      <uf-carousel-content>
        <uf-carousel-item>
          <uf-card><uf-card-content>One</uf-card-content></uf-card>
        </uf-carousel-item>
        <uf-carousel-item>
          <uf-card><uf-card-content>Two</uf-card-content></uf-card>
        </uf-carousel-item>
        <uf-carousel-item>
          <uf-card><uf-card-content>Three</uf-card-content></uf-card>
        </uf-carousel-item>
        <uf-carousel-item>
          <uf-card><uf-card-content>Four</uf-card-content></uf-card>
        </uf-carousel-item>
      </uf-carousel-content>
      <uf-carousel-previous />
      <uf-carousel-next />
    </uf-carousel>
  `,
})
export class Example {
  protected readonly breakpoints = [
    { query: "(min-width: 640px)", options: { slidesPerView: 2 } },
    { query: "(min-width: 1024px)", options: { slidesPerView: 3, spacing: 24 } },
  ];
}
```

**Astro**

```astro
---
import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@butterui/astro";

const breakpoints = [
  { query: "(min-width: 640px)", options: { slidesPerView: 2 } },
  { query: "(min-width: 1024px)", options: { slidesPerView: 3, spacing: 24 } },
];
---

<Carousel breakpoints={breakpoints} class="w-full min-w-0 px-12">
  <CarouselContent>
    <CarouselItem><Card><CardContent>One</CardContent></Card></CarouselItem>
    <CarouselItem><Card><CardContent>Two</CardContent></Card></CarouselItem>
    <CarouselItem><Card><CardContent>Three</CardContent></Card></CarouselItem>
    <CarouselItem><Card><CardContent>Four</CardContent></Card></CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Carousel

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loop` | `boolean` | `false` | Wraps around from the last slide to the first, and back. |
| `autoplay` | `boolean` | `false` | Advances the slides automatically. |
| `autoplayDelay` | `number` | `4000` | Milliseconds between automatic advances. |
| `pauseOnHover` | `boolean` | `true` | Pauses the motion while the pointer is over it. |
| `slidesPerView` | `number \| "auto"` | `1` | How many slides show at once; `auto` uses each slide's own width. |
| `spacing` | `number` | `16` | Gap between slides in px. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the component is laid out in. |
| `breakpoints` | `CarouselBreakpointEntry[]` | `[]` | Responsive overrides by media query, applied in order: `[{ query: "(min-width: 768px)", options: { slidesPerView: 2 } }]`. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `index` | `number` | `onIndexChange` | The current slide, counted from 0. |

Angular selector: `<uf-carousel>`

### CarouselContent

Angular selector: `<uf-carousel-content>`

### CarouselDots

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | — | How many dots; defaults to the number of slides. |

Takes no children.

Angular selector: `<uf-carousel-dots>`

### CarouselItem

Angular selector: `<uf-carousel-item>`

### CarouselNext

Angular selector: `<uf-carousel-next>`

### CarouselPrevious

Angular selector: `<uf-carousel-previous>`

### CarouselThumbnail

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `index` * | `number` | — | The slide it shows, from 0. |

\* Required.

Angular selector: `<uf-carousel-thumbnail>`

### CarouselThumbnails

Angular selector: `<uf-carousel-thumbnails>`

### Types

```ts
export interface CarouselBreakpointEntry {
  /** A media query, e.g. "(min-width: 768px)". */
  query: string;
  options: CarouselBreakpoint;
}

export interface CarouselBreakpoint {
  slidesPerView?: number | "auto";
  spacing?: number;
}
```
