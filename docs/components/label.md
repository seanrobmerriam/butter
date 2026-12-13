---
title: Label
description: "An accessible label for a form control."
---

Set `required` to mark the field as required.

::example{name="label/usage"}

## Import

:::frameworks

**React**

```ts
import { Label } from "@butterui/react";
```

**Vue**

```ts
import { Label } from "@butterui/vue";
```

**Svelte**

```ts
import { Label } from "@butterui/svelte";
```

**Solid**

```ts
import { Label } from "@butterui/solid";
```

**Qwik**

```ts
import { Label } from "@butterui/qwik";
```

**Angular**

```ts
import { Label } from "@butterui/angular";
```

**Astro**

```ts
import { Label } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Input, Label } from "@butterui/react";

export function Example() {
  return (
    <>
      <Label htmlFor="company" required>Company</Label>
      <Input id="company" name="company" />
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Input, Label } from "@butterui/vue";
</script>

<template>
  <Label for="company" required>Company</Label>
  <Input id="company" name="company" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Input, Label } from "@butterui/svelte";
</script>

<Label for="company" required>Company</Label>
<Input id="company" name="company" />
```

**Solid**

```tsx
import { Input, Label } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Label for="company" required>Company</Label>
      <Input id="company" name="company" />
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Input, Label } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Label for="company" required>Company</Label>
      <Input id="company" name="company" />
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Input, Label } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Input, Label],
  template: `
    <uf-label [required]="true" [ufAttributes]="{ 'for': 'company' }">Company</uf-label>
    <uf-input name="company" [ufAttributes]="{ 'id': 'company' }" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Input, Label } from "@butterui/astro";
---

<Label for="company" required>Company</Label>
<Input id="company" name="company" />
```

:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `required` | `boolean` | `false` | Shows a required marker after the text. |

Angular selector: `<uf-label>`
