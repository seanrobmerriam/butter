---
title: Select
description: "A styled native `<select>` built from option data."
---

`options` come first, then each of `groups` as an `<optgroup>`.

::example{name="select/usage"}

A native `<select>`. Its options are data rather than child components, since a `<select>` can only hold the `<option>`s it renders itself.

## Import

:::frameworks

**React**

```ts
import { Select } from "@butterui/react";
```

**Vue**

```ts
import { Select } from "@butterui/vue";
```

**Svelte**

```ts
import { Select } from "@butterui/svelte";
```

**Solid**

```ts
import { Select } from "@butterui/solid";
```

**Qwik**

```ts
import { Select } from "@butterui/qwik";
```

**Angular**

```ts
import { Select } from "@butterui/angular";
```

**Astro**

```ts
import { Select } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Select } from "@butterui/react";

const groups = [
  {
    label: "Fruit",
    options: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
    ],
  },
  {
    label: "Vegetables",
    options: [{ value: "carrot", label: "Carrot" }],
  },
];

export function Example() {
  return (
    <Select name="food" placeholder="Pick one" groups={groups} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Select } from "@butterui/vue";

const groups = [
  {
    label: "Fruit",
    options: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
    ],
  },
  {
    label: "Vegetables",
    options: [{ value: "carrot", label: "Carrot" }],
  },
];
</script>

<template>
  <Select name="food" placeholder="Pick one" :groups="groups" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Select } from "@butterui/svelte";

  const groups = [
    {
      label: "Fruit",
      options: [
        { value: "apple", label: "Apple" },
        { value: "banana", label: "Banana" },
      ],
    },
    {
      label: "Vegetables",
      options: [{ value: "carrot", label: "Carrot" }],
    },
  ];
</script>

<Select name="food" placeholder="Pick one" groups={groups} />
```

**Solid**

```tsx
import { Select } from "@butterui/solid";

const groups = [
  {
    label: "Fruit",
    options: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
    ],
  },
  {
    label: "Vegetables",
    options: [{ value: "carrot", label: "Carrot" }],
  },
];

export function Example() {
  return (
    <Select name="food" placeholder="Pick one" groups={groups} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Select } from "@butterui/qwik";

const groups = [
  {
    label: "Fruit",
    options: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
    ],
  },
  {
    label: "Vegetables",
    options: [{ value: "carrot", label: "Carrot" }],
  },
];

export const Example = component$(() => {
  return (
    <Select name="food" placeholder="Pick one" groups={groups} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Select } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Select],
  template: `
    <uf-select name="food" placeholder="Pick one" [groups]="groups" />
  `,
})
export class Example {
  protected readonly groups = [
    {
      label: "Fruit",
      options: [
        { value: "apple", label: "Apple" },
        { value: "banana", label: "Banana" },
      ],
    },
    {
      label: "Vegetables",
      options: [{ value: "carrot", label: "Carrot" }],
    },
  ];
}
```

**Astro**

```astro
---
import { Select } from "@butterui/astro";

const groups = [
  {
    label: "Fruit",
    options: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
    ],
  },
  {
    label: "Vegetables",
    options: [{ value: "carrot", label: "Carrot" }],
  },
];
---

<Select name="food" placeholder="Pick one" groups={groups} />
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `SelectOptionData[]` | `[]` | Options outside any group. They come before the groups. |
| `groups` | `SelectGroupData[]` | `[]` | Options in an `<optgroup>` each. |
| `name` | `string` | — | The form field name the value is submitted under. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `required` | `boolean` | `false` | Requires a value before the form can be submitted. |
| `placeholder` | `string` | — | Shown, disabled, while no option is chosen. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The chosen option's `value`; empty when none is chosen. |

Takes no children.

Angular selector: `<uf-select>`

### Types

```ts
export interface SelectOptionData {
  value: string;
  label: string;
}

export interface SelectGroupData {
  label: string;
  options: SelectOptionData[];
}
```
