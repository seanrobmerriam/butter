---
title: Switch
description: "A toggle between on and off, like a light switch."
---

## Usage

::example{name="switch/usage"}

## Sizes

`size` is `xs`, `sm`, `default`, `lg` or `xl`. With a `name`, the switch submits "on" or "off" with a form.

::example{name="switch/sizes"}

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

## Usage code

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

## Sizes code

:::frameworks

**React**

```tsx
import { Switch } from "@butterui/react";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Switch size="xs" aria-label="Extra small" />
      <Switch size="sm" aria-label="Small" />
      <Switch aria-label="Default" />
      <Switch size="lg" aria-label="Large" />
      <Switch size="xl" aria-label="Extra large" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Switch } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-4">
    <Switch size="xs" aria-label="Extra small" />
    <Switch size="sm" aria-label="Small" />
    <Switch aria-label="Default" />
    <Switch size="lg" aria-label="Large" />
    <Switch size="xl" aria-label="Extra large" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Switch } from "@butterui/svelte";
</script>

<div class="flex items-center gap-4">
  <Switch size="xs" aria-label="Extra small" />
  <Switch size="sm" aria-label="Small" />
  <Switch aria-label="Default" />
  <Switch size="lg" aria-label="Large" />
  <Switch size="xl" aria-label="Extra large" />
</div>
```

**Solid**

```tsx
import { Switch } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex items-center gap-4">
      <Switch size="xs" aria-label="Extra small" />
      <Switch size="sm" aria-label="Small" />
      <Switch aria-label="Default" />
      <Switch size="lg" aria-label="Large" />
      <Switch size="xl" aria-label="Extra large" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Switch } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex items-center gap-4">
      <Switch size="xs" aria-label="Extra small" />
      <Switch size="sm" aria-label="Small" />
      <Switch aria-label="Default" />
      <Switch size="lg" aria-label="Large" />
      <Switch size="xl" aria-label="Extra large" />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Switch } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Switch],
  template: `
    <div class="flex items-center gap-4">
      <uf-switch size="xs" [ufAttributes]="{ 'aria-label': 'Extra small' }" />
      <uf-switch size="sm" [ufAttributes]="{ 'aria-label': 'Small' }" />
      <uf-switch [ufAttributes]="{ 'aria-label': 'Default' }" />
      <uf-switch size="lg" [ufAttributes]="{ 'aria-label': 'Large' }" />
      <uf-switch size="xl" [ufAttributes]="{ 'aria-label': 'Extra large' }" />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Switch } from "@butterui/astro";
---

<div class="flex items-center gap-4">
  <Switch size="xs" aria-label="Extra small" />
  <Switch size="sm" aria-label="Small" />
  <Switch aria-label="Default" />
  <Switch size="lg" aria-label="Large" />
  <Switch size="xl" aria-label="Extra large" />
</div>
```

:::

The Astro version's switch dispatches a `checkedchange` event with `{ checked }`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island. Its events are DOM events on the component's root element, such as `addEventListener("dismiss", …)`.
:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Submits "on" or "off" under this name with a form. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `size` | `"default" \| "sm" \| "lg" \| "xs" \| "xl"` | `"default"` | The component's size. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `onCheckedChange` | Whether it's checked. |

Takes no children.

Angular selector: `<uf-switch>`
