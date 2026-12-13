---
title: Switch
description: "A toggle between on and off, like a light switch."
---

::example{name="switch/usage"}

An on/off switch (the `checked` model).

## Import

:::frameworks

**React**

```ts
import { Switch } from "@butterui/react";
```

**Vue**

```ts
import { Switch } from "@butterui/vue";
```

**Svelte**

```ts
import { Switch } from "@butterui/svelte";
```

**Solid**

```ts
import { Switch } from "@butterui/solid";
```

**Qwik**

```ts
import { Switch } from "@butterui/qwik";
```

**Angular**

```ts
import { Switch } from "@butterui/angular";
```

**Astro**

```ts
import { Switch } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Label, Switch } from "@butterui/react";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="airplane" name="airplane" />
      <Label htmlFor="airplane">Airplane mode</Label>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Label, Switch } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-2">
    <Switch id="airplane" name="airplane" />
    <Label for="airplane">Airplane mode</Label>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Label, Switch } from "@butterui/svelte";
</script>

<div class="flex items-center gap-2">
  <Switch id="airplane" name="airplane" />
  <Label for="airplane">Airplane mode</Label>
</div>
```

**Solid**

```tsx
import { Label, Switch } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex items-center gap-2">
      <Switch id="airplane" name="airplane" />
      <Label for="airplane">Airplane mode</Label>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Label, Switch } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex items-center gap-2">
      <Switch id="airplane" name="airplane" />
      <Label for="airplane">Airplane mode</Label>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Label, Switch } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Label, Switch],
  template: `
    <div class="flex items-center gap-2">
      <uf-switch name="airplane" [ufAttributes]="{ 'id': 'airplane' }" />
      <uf-label [ufAttributes]="{ 'for': 'airplane' }">Airplane mode</uf-label>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Label, Switch } from "@butterui/astro";
---

<div class="flex items-center gap-2">
  <Switch id="airplane" name="airplane" />
  <Label for="airplane">Airplane mode</Label>
</div>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Submits "on" or "off" under this name with a form. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `onCheckedChange` | Whether it's checked. |

Takes no children.

Angular selector: `<uf-switch>`
