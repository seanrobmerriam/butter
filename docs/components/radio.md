---
title: Radio Group
description: "A set of native radio buttons where only one can be checked."
---

## Usage

::example{name="radio/usage"}

## Horizontal

`orientation="horizontal"` lays the items out in a row. `size` on each item is `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="radio/horizontal"}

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

## Usage code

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

## Horizontal code

:::frameworks

**React**

```tsx
import { Label, RadioGroup, RadioGroupItem } from "@butterui/react";

export function Example() {
  return (
    <RadioGroup
      name="density"
      defaultValue="comfortable"
      orientation="horizontal"
      className="gap-6"
    >
      <div className="flex items-center gap-2">
        <RadioGroupItem value="compact" id="density-compact" size="lg" />
        <Label htmlFor="density-compact">Compact</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="comfortable" id="density-comfortable" size="lg" />
        <Label htmlFor="density-comfortable">Comfortable</Label>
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
  <RadioGroup
    name="density"
    defaultValue="comfortable"
    orientation="horizontal"
    class="gap-6"
  >
    <div class="flex items-center gap-2">
      <RadioGroupItem value="compact" id="density-compact" size="lg" />
      <Label for="density-compact">Compact</Label>
    </div>
    <div class="flex items-center gap-2">
      <RadioGroupItem value="comfortable" id="density-comfortable" size="lg" />
      <Label for="density-comfortable">Comfortable</Label>
    </div>
  </RadioGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Label, RadioGroup, RadioGroupItem } from "@butterui/svelte";
</script>

<RadioGroup
  name="density"
  defaultValue="comfortable"
  orientation="horizontal"
  class="gap-6"
>
  <div class="flex items-center gap-2">
    <RadioGroupItem value="compact" id="density-compact" size="lg" />
    <Label for="density-compact">Compact</Label>
  </div>
  <div class="flex items-center gap-2">
    <RadioGroupItem value="comfortable" id="density-comfortable" size="lg" />
    <Label for="density-comfortable">Comfortable</Label>
  </div>
</RadioGroup>
```

**Solid**

```tsx
import { Label, RadioGroup, RadioGroupItem } from "@butterui/solid";

export function Example() {
  return (
    <RadioGroup
      name="density"
      defaultValue="comfortable"
      orientation="horizontal"
      class="gap-6"
    >
      <div class="flex items-center gap-2">
        <RadioGroupItem value="compact" id="density-compact" size="lg" />
        <Label for="density-compact">Compact</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem value="comfortable" id="density-comfortable" size="lg" />
        <Label for="density-comfortable">Comfortable</Label>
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
    <RadioGroup
      name="density"
      defaultValue="comfortable"
      orientation="horizontal"
      class="gap-6"
    >
      <div class="flex items-center gap-2">
        <RadioGroupItem value="compact" id="density-compact" size="lg" />
        <Label for="density-compact">Compact</Label>
      </div>
      <div class="flex items-center gap-2">
        <RadioGroupItem value="comfortable" id="density-comfortable" size="lg" />
        <Label for="density-comfortable">Comfortable</Label>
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
    <uf-radio-group
      name="density"
      defaultValue="comfortable"
      orientation="horizontal"
      class="gap-6"
    >
      <div class="flex items-center gap-2">
        <uf-radio-group-item
          value="compact"
          size="lg"
          [ufAttributes]="{ 'id': 'density-compact' }"
        />
        <uf-label [ufAttributes]="{ 'for': 'density-compact' }">Compact</uf-label>
      </div>
      <div class="flex items-center gap-2">
        <uf-radio-group-item
          value="comfortable"
          size="lg"
          [ufAttributes]="{ 'id': 'density-comfortable' }"
        />
        <uf-label [ufAttributes]="{ 'for': 'density-comfortable' }">Comfortable</uf-label>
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

<RadioGroup
  name="density"
  defaultValue="comfortable"
  orientation="horizontal"
  class="gap-6"
>
  <div class="flex items-center gap-2">
    <RadioGroupItem value="compact" id="density-compact" size="lg" />
    <Label for="density-compact">Compact</Label>
  </div>
  <div class="flex items-center gap-2">
    <RadioGroupItem value="comfortable" id="density-comfortable" size="lg" />
    <Label for="density-comfortable">Comfortable</Label>
  </div>
</RadioGroup>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island. Its events are DOM events on the component's root element, such as `addEventListener("dismiss", …)`.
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
| `size` | `"default" \| "sm" \| "lg" \| "xs" \| "xl"` | `"default"` | The component's size. |

\* Required.

Takes no children.

Angular selector: `<uf-radio-group-item>`
