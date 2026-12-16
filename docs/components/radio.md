---
title: Radio Group
description: "A set of native radio buttons where only one can be checked."
---

::example{name="radio/usage"}

Native radio buttons sharing a `name`, so the browser gives them arrow-key navigation. The checked value is the `value` model, updated from the radios' change events.

## Import

:::frameworks

**React**

```ts
import { RadioGroup, RadioGroupItem } from "@butterui/react";
```

**Vue**

```ts
import { RadioGroup, RadioGroupItem } from "@butterui/vue";
```

**Svelte**

```ts
import { RadioGroup, RadioGroupItem } from "@butterui/svelte";
```

**Solid**

```ts
import { RadioGroup, RadioGroupItem } from "@butterui/solid";
```

**Qwik**

```ts
import { RadioGroup, RadioGroupItem } from "@butterui/qwik";
```

**Angular**

```ts
import { RadioGroup, RadioGroupItem } from "@butterui/angular";
```

**Astro**

```ts
import { RadioGroup, RadioGroupItem } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Label, RadioGroup, RadioGroupItem } from "@butterui/react";

export function Example() {
  return (
    <RadioGroup name="plan" defaultValue="pro">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="free" id="plan-free" />
        <Label htmlFor="plan-free">Free</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="pro" id="plan-pro" />
        <Label htmlFor="plan-pro">Pro</Label>
      </div>
    </RadioGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Label, RadioGroup, RadioGroupItem } from "@butterui/vue";
</script>

<template>
  <RadioGroup name="plan" defaultValue="pro">
    <div class="flex items-center gap-2">
      <RadioGroupItem value="free" id="plan-free" />
      <Label for="plan-free">Free</Label>
    </div>
    <div class="flex items-center gap-2">
      <RadioGroupItem value="pro" id="plan-pro" />
      <Label for="plan-pro">Pro</Label>
    </div>
  </RadioGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Label, RadioGroup, RadioGroupItem } from "@butterui/svelte";
</script>

<RadioGroup name="plan" defaultValue="pro">
  <div class="flex items-center gap-2">
    <RadioGroupItem value="free" id="plan-free" />
    <Label for="plan-free">Free</Label>
  </div>
  <div class="flex items-center gap-2">
    <RadioGroupItem value="pro" id="plan-pro" />
    <Label for="plan-pro">Pro</Label>
  </div>
</RadioGroup>
```

**Solid**

```tsx
import { Label, RadioGroup, RadioGroupItem } from "@butterui/solid";

export function Example() {
  return (
    <RadioGroup name="plan" defaultValue="pro">
      <div class="flex items-center gap-2">
        <RadioGroupItem value="free" id="plan-free" />
        <Label for="plan-free">Free</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem value="pro" id="plan-pro" />
        <Label for="plan-pro">Pro</Label>
      </div>
    </RadioGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Label, RadioGroup, RadioGroupItem } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <RadioGroup name="plan" defaultValue="pro">
      <div class="flex items-center gap-2">
        <RadioGroupItem value="free" id="plan-free" />
        <Label for="plan-free">Free</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem value="pro" id="plan-pro" />
        <Label for="plan-pro">Pro</Label>
      </div>
    </RadioGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Label, RadioGroup, RadioGroupItem } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Label, RadioGroup, RadioGroupItem],
  template: `
    <uf-radio-group name="plan" defaultValue="pro">
      <div class="flex items-center gap-2">
        <uf-radio-group-item value="free" [ufAttributes]="{ 'id': 'plan-free' }" />
        <uf-label [ufAttributes]="{ 'for': 'plan-free' }">Free</uf-label>
      </div>
      <div class="flex items-center gap-2">
        <uf-radio-group-item value="pro" [ufAttributes]="{ 'id': 'plan-pro' }" />
        <uf-label [ufAttributes]="{ 'for': 'plan-pro' }">Pro</uf-label>
      </div>
    </uf-radio-group>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Label, RadioGroup, RadioGroupItem } from "@butterui/astro";
---

<RadioGroup name="plan" defaultValue="pro">
  <div class="flex items-center gap-2">
    <RadioGroupItem value="free" id="plan-free" />
    <Label for="plan-free">Free</Label>
  </div>
  <div class="flex items-center gap-2">
    <RadioGroupItem value="pro" id="plan-pro" />
    <Label for="plan-pro">Pro</Label>
  </div>
</RadioGroup>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### RadioGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` * | `string` | — | The form field name, shared by the group's radio buttons. |
| `defaultValue` | `string` | `""` | The option checked at first, when the `value` model isn't bound. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `required` | `boolean` | `false` | Marks the group as required for assistive technology. |
| `orientation` | `"horizontal" \| "vertical"` | `"vertical"` | The direction the component is laid out in. |

\* Required.

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The checked item's `value`. |

Angular selector: `<uf-radio-group>`

### RadioGroupItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | Identifies this item in its group's value. |
| `name` | `string` | — | Group name for standalone use outside a RadioGroup (which sets it automatically). |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

Takes no children.

Angular selector: `<uf-radio-group-item>`
