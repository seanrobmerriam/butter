---
title: Popover
description: "Rich content in a floating panel, opened by a trigger."
---

::example{name="popover/usage"}

A non-modal popover (the `open` model). Its PopoverTrigger toggles it; a click outside or Escape closes it, and Escape gives focus back to the trigger.

## Import

:::frameworks

**React**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Button, Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/react";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger><Button variant="outline">Dimensions</Button></PopoverTrigger>
      <PopoverContent side="bottom" align="start">
        <Field>
          <FieldLabel htmlFor="width">Width</FieldLabel>
          <Input id="width" placeholder="100%" />
        </Field>
      </PopoverContent>
    </Popover>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/vue";
</script>

<template>
  <Popover>
    <PopoverTrigger><Button variant="outline">Dimensions</Button></PopoverTrigger>
    <PopoverContent side="bottom" align="start">
      <Field>
        <FieldLabel for="width">Width</FieldLabel>
        <Input id="width" placeholder="100%" />
      </Field>
    </PopoverContent>
  </Popover>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/svelte";
</script>

<Popover>
  <PopoverTrigger><Button variant="outline">Dimensions</Button></PopoverTrigger>
  <PopoverContent side="bottom" align="start">
    <Field>
      <FieldLabel for="width">Width</FieldLabel>
      <Input id="width" placeholder="100%" />
    </Field>
  </PopoverContent>
</Popover>
```

**Solid**

```tsx
import { Button, Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger><Button variant="outline">Dimensions</Button></PopoverTrigger>
      <PopoverContent side="bottom" align="start">
        <Field>
          <FieldLabel for="width">Width</FieldLabel>
          <Input id="width" placeholder="100%" />
        </Field>
      </PopoverContent>
    </Popover>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Popover>
      <PopoverTrigger><Button variant="outline">Dimensions</Button></PopoverTrigger>
      <PopoverContent side="bottom" align="start">
        <Field>
          <FieldLabel for="width">Width</FieldLabel>
          <Input id="width" placeholder="100%" />
        </Field>
      </PopoverContent>
    </Popover>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger],
  template: `
    <uf-popover>
      <uf-popover-trigger>
        <uf-button variant="outline">Dimensions</uf-button>
      </uf-popover-trigger>
      <uf-popover-content side="bottom" align="start">
        <uf-field>
          <uf-field-label [ufAttributes]="{ 'for': 'width' }">Width</uf-field-label>
          <uf-input placeholder="100%" [ufAttributes]="{ 'id': 'width' }" />
        </uf-field>
      </uf-popover-content>
    </uf-popover>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button, Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/astro";
---

<Popover>
  <PopoverTrigger><Button variant="outline">Dimensions</Button></PopoverTrigger>
  <PopoverContent side="bottom" align="start">
    <Field>
      <FieldLabel for="width">Width</FieldLabel>
      <Input id="width" placeholder="100%" />
    </Field>
  </PopoverContent>
</Popover>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Popover

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

Angular selector: `<uf-popover>`

### PopoverContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"center"` | How the panel lines up with its trigger. |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | The side of the trigger the panel opens on. |
| `sideOffset` | `number` | `4` | Pixels between the trigger and the content. |

Angular selector: `<uf-popover-content>`

### PopoverTrigger

Angular selector: `<uf-popover-trigger>`
