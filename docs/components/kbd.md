---
title: Kbd
description: "Displays a keyboard key or shortcut."
---

::example{name="kbd/usage"}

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

## Code

:::frameworks

**React**

```tsx
import { Kbd, KbdGroup } from "@butterui/react";

export function Example() {
  return (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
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
```

**Solid**

```tsx
import { Kbd, KbdGroup } from "@butterui/solid";

export function Example() {
  return (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Kbd, KbdGroup } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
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
```

:::

## API reference

### Kbd

Angular selector: `<uf-kbd>`

### KbdGroup

Angular selector: `<uf-kbd-group>`
