---
title: Avatar
description: "An image that represents a user, with a fallback for when the image can't load."
---

## Usage

::example{name="avatar/usage"}

## Group

`AvatarGroup` overlaps its avatars. With `max`, it shows that many and a count of the rest.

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
    <Avatar>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/vue";
</script>

<template>
  <Avatar>
    <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
    <AvatarFallback>AL</AvatarFallback>
  </Avatar>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Avatar, AvatarFallback, AvatarImage } from "@butterui/svelte";
</script>

<Avatar>
  <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
  <AvatarFallback>AL</AvatarFallback>
</Avatar>
```

**Solid**

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/solid";

export function Example() {
  return (
    <Avatar>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Avatar>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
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
    <uf-avatar>
      <uf-avatar-image src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <uf-avatar-fallback>AL</uf-avatar-fallback>
    </uf-avatar>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/astro";
---

<Avatar>
  <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
  <AvatarFallback>AL</AvatarFallback>
</Avatar>
```

:::

## Group code

:::frameworks

**React**

```tsx
import { Avatar, AvatarFallback, AvatarGroup } from "@butterui/react";

export function Example() {
  return (
    <AvatarGroup max={3}>
      <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
    </AvatarGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarGroup } from "@butterui/vue";
</script>

<template>
  <AvatarGroup :max="3">
    <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
  </AvatarGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Avatar, AvatarFallback, AvatarGroup } from "@butterui/svelte";
</script>

<AvatarGroup max={3}>
  <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
</AvatarGroup>
```

**Solid**

```tsx
import { Avatar, AvatarFallback, AvatarGroup } from "@butterui/solid";

export function Example() {
  return (
    <AvatarGroup max={3}>
      <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
    </AvatarGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Avatar, AvatarFallback, AvatarGroup } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <AvatarGroup max={3}>
      <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
    </AvatarGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Avatar, AvatarFallback, AvatarGroup } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Avatar, AvatarFallback, AvatarGroup],
  template: `
    <uf-avatar-group [max]="3">
      <uf-avatar><uf-avatar-fallback>AL</uf-avatar-fallback></uf-avatar>
      <uf-avatar><uf-avatar-fallback>GH</uf-avatar-fallback></uf-avatar>
      <uf-avatar><uf-avatar-fallback>KJ</uf-avatar-fallback></uf-avatar>
      <uf-avatar><uf-avatar-fallback>MH</uf-avatar-fallback></uf-avatar>
    </uf-avatar-group>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Avatar, AvatarFallback, AvatarGroup } from "@butterui/astro";
---

<AvatarGroup max={3}>
  <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
</AvatarGroup>
```

:::

## API reference

### Avatar

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | The component's size. |

Angular selector: `<uf-avatar>`

### AvatarFallback

Angular selector: `<uf-avatar-fallback>`

### AvatarGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `max` | `number` | — | Shows at most this many avatars (1 to 12), then a "+N" for the rest. |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | The component's size. |

Angular selector: `<uf-avatar-group>`

### AvatarImage

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` * | `string` | — | The image's URL. |
| `alt` * | `string` | — | Alternative text for the image. |

\* Required.

Takes no children.

Angular selector: `<uf-avatar-image>`
