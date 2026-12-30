---
title: Carousel
description: "A swipeable, scroll-snapping set of slides with previous/next controls, dots and thumbnails."
---

## Usage

Left and Right move the slides while focus is in the carousel, and `label` names it for screen readers.

::example{name="carousel/usage"}

## Responsive slides

`breakpoints` change `slidesPerView` and `spacing` per media query; later matches win. The side padding makes room for the arrows beside the slides.

::example{name="carousel/responsive-slides"}

## Thumbnails and autoplay

Each CarouselThumbnail jumps to the slide its `index` names. `autoplay` turns the slides every `autoplayDelay` ms; it pauses while the pointer is over the carousel or focus is in it, and doesn't run with reduced motion.

::example{name="carousel/thumbnails-and-autoplay"}

A slide carousel on native scroll snapping, so it swipes and scrolls like the page. Its CarouselPrevious/Next, CarouselDots and CarouselThumbnails move it, and so do Left and Right (Up and Down when vertical) while focus is inside it; the current slide is the `index` model. Autoplay pauses while the pointer is over it or focus is in it, and doesn't run with reduced motion.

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
    <Carousel loop label="Featured slides" className="w-full max-w-sm">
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
  <Carousel loop label="Featured slides" class="w-full max-w-sm">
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

<Carousel loop label="Featured slides" class="w-full max-w-sm">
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
    <Carousel loop label="Featured slides" class="w-full max-w-sm">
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
    <Carousel loop label="Featured slides" class="w-full max-w-sm">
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
    <uf-carousel [loop]="true" label="Featured slides" class="w-full max-w-sm">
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

<Carousel loop label="Featured slides" class="w-full max-w-sm">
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

## Thumbnails and autoplay code

:::frameworks

**React**

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselThumbnail, CarouselThumbnails } from "@butterui/react";

export function Example() {
  return (
    <Carousel autoplay loop autoplayDelay={5000} className="w-full max-w-sm">
      <CarouselContent>
        <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
      </CarouselContent>
      <CarouselThumbnails>
        <CarouselThumbnail index={0}>
          <img src="/examples/slide-1.svg" alt="" className="h-10 w-16 object-cover" />
        </CarouselThumbnail>
        <CarouselThumbnail index={1}>
          <img src="/examples/slide-2.svg" alt="" className="h-10 w-16 object-cover" />
        </CarouselThumbnail>
        <CarouselThumbnail index={2}>
          <img src="/examples/slide-3.svg" alt="" className="h-10 w-16 object-cover" />
        </CarouselThumbnail>
      </CarouselThumbnails>
    </Carousel>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Carousel, CarouselContent, CarouselItem, CarouselThumbnail, CarouselThumbnails } from "@butterui/vue";
</script>

<template>
  <Carousel autoplay loop :autoplayDelay="5000" class="w-full max-w-sm">
    <CarouselContent>
      <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
      <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
      <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
    </CarouselContent>
    <CarouselThumbnails>
      <CarouselThumbnail :index="0">
        <img src="/examples/slide-1.svg" alt="" class="h-10 w-16 object-cover" />
      </CarouselThumbnail>
      <CarouselThumbnail :index="1">
        <img src="/examples/slide-2.svg" alt="" class="h-10 w-16 object-cover" />
      </CarouselThumbnail>
      <CarouselThumbnail :index="2">
        <img src="/examples/slide-3.svg" alt="" class="h-10 w-16 object-cover" />
      </CarouselThumbnail>
    </CarouselThumbnails>
  </Carousel>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Carousel, CarouselContent, CarouselItem, CarouselThumbnail, CarouselThumbnails } from "@butterui/svelte";
</script>

<Carousel autoplay loop autoplayDelay={5000} class="w-full max-w-sm">
  <CarouselContent>
    <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
    <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
    <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
  </CarouselContent>
  <CarouselThumbnails>
    <CarouselThumbnail index={0}>
      <img src="/examples/slide-1.svg" alt="" class="h-10 w-16 object-cover" />
    </CarouselThumbnail>
    <CarouselThumbnail index={1}>
      <img src="/examples/slide-2.svg" alt="" class="h-10 w-16 object-cover" />
    </CarouselThumbnail>
    <CarouselThumbnail index={2}>
      <img src="/examples/slide-3.svg" alt="" class="h-10 w-16 object-cover" />
    </CarouselThumbnail>
  </CarouselThumbnails>
</Carousel>
```

**Solid**

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselThumbnail, CarouselThumbnails } from "@butterui/solid";

export function Example() {
  return (
    <Carousel autoplay loop autoplayDelay={5000} class="w-full max-w-sm">
      <CarouselContent>
        <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
      </CarouselContent>
      <CarouselThumbnails>
        <CarouselThumbnail index={0}>
          <img src="/examples/slide-1.svg" alt="" class="h-10 w-16 object-cover" />
        </CarouselThumbnail>
        <CarouselThumbnail index={1}>
          <img src="/examples/slide-2.svg" alt="" class="h-10 w-16 object-cover" />
        </CarouselThumbnail>
        <CarouselThumbnail index={2}>
          <img src="/examples/slide-3.svg" alt="" class="h-10 w-16 object-cover" />
        </CarouselThumbnail>
      </CarouselThumbnails>
    </Carousel>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Carousel, CarouselContent, CarouselItem, CarouselThumbnail, CarouselThumbnails } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Carousel autoplay loop autoplayDelay={5000} class="w-full max-w-sm">
      <CarouselContent>
        <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
        <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
      </CarouselContent>
      <CarouselThumbnails>
        <CarouselThumbnail index={0}>
          <img src="/examples/slide-1.svg" alt="" class="h-10 w-16 object-cover" />
        </CarouselThumbnail>
        <CarouselThumbnail index={1}>
          <img src="/examples/slide-2.svg" alt="" class="h-10 w-16 object-cover" />
        </CarouselThumbnail>
        <CarouselThumbnail index={2}>
          <img src="/examples/slide-3.svg" alt="" class="h-10 w-16 object-cover" />
        </CarouselThumbnail>
      </CarouselThumbnails>
    </Carousel>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Carousel, CarouselContent, CarouselItem, CarouselThumbnail, CarouselThumbnails } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Carousel, CarouselContent, CarouselItem, CarouselThumbnail, CarouselThumbnails],
  template: `
    <uf-carousel
      [autoplay]="true"
      [loop]="true"
      [autoplayDelay]="5000"
      class="w-full max-w-sm"
    >
      <uf-carousel-content>
        <uf-carousel-item><img src="/examples/slide-1.svg" alt="Slide 1" /></uf-carousel-item>
        <uf-carousel-item><img src="/examples/slide-2.svg" alt="Slide 2" /></uf-carousel-item>
        <uf-carousel-item><img src="/examples/slide-3.svg" alt="Slide 3" /></uf-carousel-item>
      </uf-carousel-content>
      <uf-carousel-thumbnails>
        <uf-carousel-thumbnail [index]="0">
          <img src="/examples/slide-1.svg" alt="" class="h-10 w-16 object-cover" />
        </uf-carousel-thumbnail>
        <uf-carousel-thumbnail [index]="1">
          <img src="/examples/slide-2.svg" alt="" class="h-10 w-16 object-cover" />
        </uf-carousel-thumbnail>
        <uf-carousel-thumbnail [index]="2">
          <img src="/examples/slide-3.svg" alt="" class="h-10 w-16 object-cover" />
        </uf-carousel-thumbnail>
      </uf-carousel-thumbnails>
    </uf-carousel>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Carousel, CarouselContent, CarouselItem, CarouselThumbnail, CarouselThumbnails } from "@butterui/astro";
---

<Carousel autoplay loop autoplayDelay={5000} class="w-full max-w-sm">
  <CarouselContent>
    <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
    <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
    <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
  </CarouselContent>
  <CarouselThumbnails>
    <CarouselThumbnail index={0}>
      <img src="/examples/slide-1.svg" alt="" class="h-10 w-16 object-cover" />
    </CarouselThumbnail>
    <CarouselThumbnail index={1}>
      <img src="/examples/slide-2.svg" alt="" class="h-10 w-16 object-cover" />
    </CarouselThumbnail>
    <CarouselThumbnail index={2}>
      <img src="/examples/slide-3.svg" alt="" class="h-10 w-16 object-cover" />
    </CarouselThumbnail>
  </CarouselThumbnails>
</Carousel>
```

:::

With `orientation: "vertical"`, give the Carousel a height; Up and Down move it, and the arrows sit above and below the slides. Each slide is named "1 of 3" and so on unless it has an `aria-label` of its own. CarouselPrevious and CarouselNext take a `label`. In Astro, where there is no `v-model`, the Carousel root dispatches an `indexchange` DOM event with `{ index }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-orientation` and `data-active`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="carousel"][data-orientation="vertical"] {
  /* your styles */
}
```

## API reference

### Carousel

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Carousel"` | Names the carousel for screen readers. |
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

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"carousel"` | Names the part, on its root element. |
| `data-orientation` | `"horizontal" \| "vertical"` | The `orientation` prop. |

Angular selector: `<uf-carousel>`

### CarouselContent

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"carousel-content"` | Names the part, on its root element. |

Angular selector: `<uf-carousel-content>`

### CarouselDots

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | — | How many dots; defaults to one per position the carousel can scroll to. |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"carousel-dots"` | Names the part, on its root element. |

Angular selector: `<uf-carousel-dots>`

### CarouselItem

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"carousel-item"` | Names the part, on its root element. |

Angular selector: `<uf-carousel-item>`

### CarouselNext

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Next slide"` | The button's accessible name. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"carousel-next"` | Names the part, on its root element. |

Angular selector: `<uf-carousel-next>`

### CarouselPrevious

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Previous slide"` | The button's accessible name. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"carousel-previous"` | Names the part, on its root element. |

Angular selector: `<uf-carousel-previous>`

### CarouselThumbnail

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `index` * | `number` | — | The slide it shows, from 0. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"carousel-thumbnail"` | Names the part, on its root element. |
| `data-active` | `"true" \| "false"` | Whether its slide is the current one. |

Angular selector: `<uf-carousel-thumbnail>`

### CarouselThumbnails

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"carousel-thumbnails"` | Names the part, on its root element. |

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
