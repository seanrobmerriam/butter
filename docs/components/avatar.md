---
title: Avatar
description: "An image that represents a user, with a fallback for when the image can't load."
---

## Usage

Put an `AvatarImage` and an `AvatarFallback` in an `Avatar`. The fallback shows while the image loads, and stays if it fails.

::example{name="avatar/usage"}

## Sizes

`size` is `xs`, `sm`, `default`, `lg` or `xl` (24 to 64 px). The initials scale with it.

::example{name="avatar/sizes"}

## Group

`AvatarGroup` overlaps its avatars, with a ring in the page's colour between them. Its `size` sizes every avatar in it. With `max`, it shows that many and a count of the rest.

::example{name="avatar/group"}

## Import

:::frameworks

**React**

```ts
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/react";
```

**Vue**

```ts
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/vue";
```

**Svelte**

```ts
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/svelte";
```

**Solid**

```ts
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/solid";
```

**Qwik**

```ts
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/qwik";
```

**Angular**

```ts
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/angular";
```

**Astro**

```ts
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/react";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/examples/missing.png" alt="Grace Hopper" />
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-4">
    <Avatar>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
    <Avatar>
      <AvatarImage src="/examples/missing.png" alt="Grace Hopper" />
      <AvatarFallback>GH</AvatarFallback>
    </Avatar>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Avatar, AvatarFallback, AvatarImage } from "@butterui/svelte";
</script>

<div class="flex items-center gap-4">
  <Avatar>
    <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
    <AvatarFallback>AL</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarImage src="/examples/missing.png" alt="Grace Hopper" />
    <AvatarFallback>GH</AvatarFallback>
  </Avatar>
</div>
```

**Solid**

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/examples/missing.png" alt="Grace Hopper" />
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/examples/missing.png" alt="Grace Hopper" />
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Avatar, AvatarFallback, AvatarImage],
  template: `
    <div class="flex items-center gap-4">
      <uf-avatar>
        <uf-avatar-image src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
        <uf-avatar-fallback>AL</uf-avatar-fallback>
      </uf-avatar>
      <uf-avatar>
        <uf-avatar-image src="/examples/missing.png" alt="Grace Hopper" />
        <uf-avatar-fallback>GH</uf-avatar-fallback>
      </uf-avatar>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/astro";
---

<div class="flex items-center gap-4">
  <Avatar>
    <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
    <AvatarFallback>AL</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarImage src="/examples/missing.png" alt="Grace Hopper" />
    <AvatarFallback>GH</AvatarFallback>
  </Avatar>
</div>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Avatar, AvatarFallback } from "@butterui/react";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="xs"><AvatarFallback>XS</AvatarFallback></Avatar>
      <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>MD</AvatarFallback></Avatar>
      <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
      <Avatar size="xl"><AvatarFallback>XL</AvatarFallback></Avatar>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Avatar, AvatarFallback } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-4">
    <Avatar size="xs"><AvatarFallback>XS</AvatarFallback></Avatar>
    <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>MD</AvatarFallback></Avatar>
    <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
    <Avatar size="xl"><AvatarFallback>XL</AvatarFallback></Avatar>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Avatar, AvatarFallback } from "@butterui/svelte";
</script>

<div class="flex items-center gap-4">
  <Avatar size="xs"><AvatarFallback>XS</AvatarFallback></Avatar>
  <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>MD</AvatarFallback></Avatar>
  <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
  <Avatar size="xl"><AvatarFallback>XL</AvatarFallback></Avatar>
</div>
```

**Solid**

```tsx
import { Avatar, AvatarFallback } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex items-center gap-4">
      <Avatar size="xs"><AvatarFallback>XS</AvatarFallback></Avatar>
      <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>MD</AvatarFallback></Avatar>
      <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
      <Avatar size="xl"><AvatarFallback>XL</AvatarFallback></Avatar>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Avatar, AvatarFallback } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex items-center gap-4">
      <Avatar size="xs"><AvatarFallback>XS</AvatarFallback></Avatar>
      <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>MD</AvatarFallback></Avatar>
      <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
      <Avatar size="xl"><AvatarFallback>XL</AvatarFallback></Avatar>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Avatar, AvatarFallback } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Avatar, AvatarFallback],
  template: `
    <div class="flex items-center gap-4">
      <uf-avatar size="xs"><uf-avatar-fallback>XS</uf-avatar-fallback></uf-avatar>
      <uf-avatar size="sm"><uf-avatar-fallback>SM</uf-avatar-fallback></uf-avatar>
      <uf-avatar><uf-avatar-fallback>MD</uf-avatar-fallback></uf-avatar>
      <uf-avatar size="lg"><uf-avatar-fallback>LG</uf-avatar-fallback></uf-avatar>
      <uf-avatar size="xl"><uf-avatar-fallback>XL</uf-avatar-fallback></uf-avatar>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Avatar, AvatarFallback } from "@butterui/astro";
---

<div class="flex items-center gap-4">
  <Avatar size="xs"><AvatarFallback>XS</AvatarFallback></Avatar>
  <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>MD</AvatarFallback></Avatar>
  <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
  <Avatar size="xl"><AvatarFallback>XL</AvatarFallback></Avatar>
</div>
```

:::

## Group code

:::frameworks

**React**

```tsx
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/react";

export function Example() {
  return (
    <AvatarGroup max={3} size="lg">
      <Avatar>
        <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>TB</AvatarFallback></Avatar>
    </AvatarGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/vue";
</script>

<template>
  <AvatarGroup :max="3" size="lg">
    <Avatar>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
    <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>TB</AvatarFallback></Avatar>
  </AvatarGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/svelte";
</script>

<AvatarGroup max={3} size="lg">
  <Avatar>
    <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
    <AvatarFallback>AL</AvatarFallback>
  </Avatar>
  <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>TB</AvatarFallback></Avatar>
</AvatarGroup>
```

**Solid**

```tsx
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/solid";

export function Example() {
  return (
    <AvatarGroup max={3} size="lg">
      <Avatar>
        <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>TB</AvatarFallback></Avatar>
    </AvatarGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <AvatarGroup max={3} size="lg">
      <Avatar>
        <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>TB</AvatarFallback></Avatar>
    </AvatarGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Avatar, AvatarFallback, AvatarGroup, AvatarImage],
  template: `
    <uf-avatar-group [max]="3" size="lg">
      <uf-avatar>
        <uf-avatar-image src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
        <uf-avatar-fallback>AL</uf-avatar-fallback>
      </uf-avatar>
      <uf-avatar><uf-avatar-fallback>GH</uf-avatar-fallback></uf-avatar>
      <uf-avatar><uf-avatar-fallback>KJ</uf-avatar-fallback></uf-avatar>
      <uf-avatar><uf-avatar-fallback>MH</uf-avatar-fallback></uf-avatar>
      <uf-avatar><uf-avatar-fallback>TB</uf-avatar-fallback></uf-avatar>
    </uf-avatar-group>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/astro";
---

<AvatarGroup max={3} size="lg">
  <Avatar>
    <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
    <AvatarFallback>AL</AvatarFallback>
  </Avatar>
  <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>TB</AvatarFallback></Avatar>
</AvatarGroup>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="avatar"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Avatar

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"avatar"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-avatar>`

### AvatarFallback

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"avatar-fallback"` | Names the part, on its root element. |

Angular selector: `<uf-avatar-fallback>`

### AvatarGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `max` | `number` | — | Shows at most this many avatars (1 to 12), then a "+N" for the rest. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Sizes every avatar in the group, and the "+N", whatever size each Avatar has. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"avatar-group"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-avatar-group>`

### AvatarImage

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` * | `string` | — | The image's URL. |
| `alt` * | `string` | — | Alternative text for the image. |

\* Required.

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"avatar-image"` | Names the part, on its root element. |

Angular selector: `<uf-avatar-image>`
