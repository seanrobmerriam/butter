---
title: Kbd
description: "Displays a keyboard key or shortcut."
---

## Usage

Wrap the keys of one shortcut in a `KbdGroup`: it renders an outer `<kbd>`, which marks them as one combination. Set `separator` to show text, such as `+`, between the keys.

::example{name="kbd/usage"}

## Sizes

`size` takes the same names as Button: `xs`, `sm`, `default`, `lg` and `xl`.

::example{name="kbd/sizes"}

## In text

A single key needs no group.

::example{name="kbd/in-text"}

## Import

:::frameworks

**React**

```ts
import { Kbd, KbdGroup } from "@butterui/react";
```

**Vue**

```ts
import { Kbd, KbdGroup } from "@butterui/vue";
```

**Svelte**

```ts
import { Kbd, KbdGroup } from "@butterui/svelte";
```

**Solid**

```ts
import { Kbd, KbdGroup } from "@butterui/solid";
```

**Qwik**

```ts
import { Kbd, KbdGroup } from "@butterui/qwik";
```

**Angular**

```ts
import { Kbd, KbdGroup } from "@butterui/angular";
```

**Astro**

```ts
import { Kbd, KbdGroup } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Kbd, KbdGroup } from "@butterui/react";

export function Example() {
  return (
    <>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
      <KbdGroup separator="+">
        <Kbd>Ctrl</Kbd>
        <Kbd>C</Kbd>
      </KbdGroup>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Kbd, KbdGroup } from "@butterui/vue";
</script>

<template>
  <KbdGroup>
    <Kbd>⌘</Kbd>
    <Kbd>Shift</Kbd>
    <Kbd>P</Kbd>
  </KbdGroup>
  <KbdGroup separator="+">
    <Kbd>Ctrl</Kbd>
    <Kbd>C</Kbd>
  </KbdGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Kbd, KbdGroup } from "@butterui/svelte";
</script>

<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>Shift</Kbd>
  <Kbd>P</Kbd>
</KbdGroup>
<KbdGroup separator="+">
  <Kbd>Ctrl</Kbd>
  <Kbd>C</Kbd>
</KbdGroup>
```

**Solid**

```tsx
import { Kbd, KbdGroup } from "@butterui/solid";

export function Example() {
  return (
    <>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
      <KbdGroup separator="+">
        <Kbd>Ctrl</Kbd>
        <Kbd>C</Kbd>
      </KbdGroup>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Kbd, KbdGroup } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
      <KbdGroup separator="+">
        <Kbd>Ctrl</Kbd>
        <Kbd>C</Kbd>
      </KbdGroup>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Kbd, KbdGroup } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Kbd, KbdGroup],
  template: `
    <uf-kbd-group>
      <uf-kbd>⌘</uf-kbd>
      <uf-kbd>Shift</uf-kbd>
      <uf-kbd>P</uf-kbd>
    </uf-kbd-group>
    <uf-kbd-group separator="+">
      <uf-kbd>Ctrl</uf-kbd>
      <uf-kbd>C</uf-kbd>
    </uf-kbd-group>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Kbd, KbdGroup } from "@butterui/astro";
---

<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>Shift</Kbd>
  <Kbd>P</Kbd>
</KbdGroup>
<KbdGroup separator="+">
  <Kbd>Ctrl</Kbd>
  <Kbd>C</Kbd>
</KbdGroup>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Kbd } from "@butterui/react";

export function Example() {
  return (
    <>
      <Kbd size="xs">Esc</Kbd>
      <Kbd size="sm">Esc</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd size="lg">Esc</Kbd>
      <Kbd size="xl">Esc</Kbd>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Kbd } from "@butterui/vue";
</script>

<template>
  <Kbd size="xs">Esc</Kbd>
  <Kbd size="sm">Esc</Kbd>
  <Kbd>Esc</Kbd>
  <Kbd size="lg">Esc</Kbd>
  <Kbd size="xl">Esc</Kbd>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Kbd } from "@butterui/svelte";
</script>

<Kbd size="xs">Esc</Kbd>
<Kbd size="sm">Esc</Kbd>
<Kbd>Esc</Kbd>
<Kbd size="lg">Esc</Kbd>
<Kbd size="xl">Esc</Kbd>
```

**Solid**

```tsx
import { Kbd } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Kbd size="xs">Esc</Kbd>
      <Kbd size="sm">Esc</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd size="lg">Esc</Kbd>
      <Kbd size="xl">Esc</Kbd>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Kbd } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Kbd size="xs">Esc</Kbd>
      <Kbd size="sm">Esc</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd size="lg">Esc</Kbd>
      <Kbd size="xl">Esc</Kbd>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Kbd } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Kbd],
  template: `
    <uf-kbd size="xs">Esc</uf-kbd>
    <uf-kbd size="sm">Esc</uf-kbd>
    <uf-kbd>Esc</uf-kbd>
    <uf-kbd size="lg">Esc</uf-kbd>
    <uf-kbd size="xl">Esc</uf-kbd>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Kbd } from "@butterui/astro";
---

<Kbd size="xs">Esc</Kbd>
<Kbd size="sm">Esc</Kbd>
<Kbd>Esc</Kbd>
<Kbd size="lg">Esc</Kbd>
<Kbd size="xl">Esc</Kbd>
```

:::

## In text code

:::frameworks

**React**

```tsx
import { Kbd } from "@butterui/react";

export function Example() {
  return (
    <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
      Press
      <Kbd>Esc</Kbd>
      to close the dialog.
    </p>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Kbd } from "@butterui/vue";
</script>

<template>
  <p class="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
    Press
    <Kbd>Esc</Kbd>
    to close the dialog.
  </p>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Kbd } from "@butterui/svelte";
</script>

<p class="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
  Press
  <Kbd>Esc</Kbd>
  to close the dialog.
</p>
```

**Solid**

```tsx
import { Kbd } from "@butterui/solid";

export function Example() {
  return (
    <p class="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
      Press
      <Kbd>Esc</Kbd>
      to close the dialog.
    </p>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Kbd } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <p class="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
      Press
      <Kbd>Esc</Kbd>
      to close the dialog.
    </p>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Kbd } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Kbd],
  template: `
    <p class="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
      Press
      <uf-kbd>Esc</uf-kbd>
      to close the dialog.
    </p>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Kbd } from "@butterui/astro";
---

<p class="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
  Press
  <Kbd>Esc</Kbd>
  to close the dialog.
</p>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="kbd"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Kbd

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"kbd"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-kbd>`

### KbdGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `separator` | `string` | — | Text shown between the keys, such as "+". |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"kbd-group"` | Names the part, on its root element. |

Angular selector: `<uf-kbd-group>`
