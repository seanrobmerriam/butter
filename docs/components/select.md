---
title: Select
description: "A styled native `<select>` built from option data."
---

## Usage

`options` come first, then each of `groups` as an `<optgroup>`.

::example{name="select/usage"}

## Sizes

`size` matches Input's heights: `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="select/sizes"}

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

## Usage code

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
    <Select name="food" placeholder="Pick one" groups={groups} className="max-w-xs" />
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
  <Select name="food" placeholder="Pick one" :groups="groups" class="max-w-xs" />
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

<Select name="food" placeholder="Pick one" groups={groups} class="max-w-xs" />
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
    <Select name="food" placeholder="Pick one" groups={groups} class="max-w-xs" />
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
    <Select name="food" placeholder="Pick one" groups={groups} class="max-w-xs" />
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
    <uf-select name="food" placeholder="Pick one" [groups]="groups" class="max-w-xs" />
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

<Select name="food" placeholder="Pick one" groups={groups} class="max-w-xs" />
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Select } from "@butterui/react";

const options = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
];

export function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Select
        options={options}
        size="xs"
        placeholder="Extra small"
        aria-label="Extra small"
      />
      <Select options={options} placeholder="Default" aria-label="Default" />
      <Select
        options={options}
        size="xl"
        placeholder="Extra large"
        aria-label="Extra large"
      />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Select } from "@butterui/vue";

const options = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
];
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-3">
    <Select
      :options="options"
      size="xs"
      placeholder="Extra small"
      aria-label="Extra small"
    />
    <Select :options="options" placeholder="Default" aria-label="Default" />
    <Select
      :options="options"
      size="xl"
      placeholder="Extra large"
      aria-label="Extra large"
    />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Select } from "@butterui/svelte";

  const options = [
    { value: "s", label: "Small" },
    { value: "m", label: "Medium" },
    { value: "l", label: "Large" },
  ];
</script>

<div class="flex w-full max-w-xs flex-col gap-3">
  <Select
    options={options}
    size="xs"
    placeholder="Extra small"
    aria-label="Extra small"
  />
  <Select options={options} placeholder="Default" aria-label="Default" />
  <Select
    options={options}
    size="xl"
    placeholder="Extra large"
    aria-label="Extra large"
  />
</div>
```

**Solid**

```tsx
import { Select } from "@butterui/solid";

const options = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
];

export function Example() {
  return (
    <div class="flex w-full max-w-xs flex-col gap-3">
      <Select
        options={options}
        size="xs"
        placeholder="Extra small"
        aria-label="Extra small"
      />
      <Select options={options} placeholder="Default" aria-label="Default" />
      <Select
        options={options}
        size="xl"
        placeholder="Extra large"
        aria-label="Extra large"
      />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Select } from "@butterui/qwik";

const options = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
];

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-xs flex-col gap-3">
      <Select
        options={options}
        size="xs"
        placeholder="Extra small"
        aria-label="Extra small"
      />
      <Select options={options} placeholder="Default" aria-label="Default" />
      <Select
        options={options}
        size="xl"
        placeholder="Extra large"
        aria-label="Extra large"
      />
    </div>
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
    <div class="flex w-full max-w-xs flex-col gap-3">
      <uf-select
        [options]="options"
        size="xs"
        placeholder="Extra small"
        [ufAttributes]="{ 'aria-label': 'Extra small' }"
      />
      <uf-select
        [options]="options"
        placeholder="Default"
        [ufAttributes]="{ 'aria-label': 'Default' }"
      />
      <uf-select
        [options]="options"
        size="xl"
        placeholder="Extra large"
        [ufAttributes]="{ 'aria-label': 'Extra large' }"
      />
    </div>
  `,
})
export class Example {
  protected readonly options = [
    { value: "s", label: "Small" },
    { value: "m", label: "Medium" },
    { value: "l", label: "Large" },
  ];
}
```

**Astro**

```astro
---
import { Select } from "@butterui/astro";

const options = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
];
---

<div class="flex w-full max-w-xs flex-col gap-3">
  <Select
    options={options}
    size="xs"
    placeholder="Extra small"
    aria-label="Extra small"
  />
  <Select options={options} placeholder="Default" aria-label="Default" />
  <Select
    options={options}
    size="xl"
    placeholder="Extra large"
    aria-label="Extra large"
  />
</div>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="select"][data-size="sm"] {
  /* your styles */
}
```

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
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Height, padding and text size, matching Input's. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The chosen option's `value`; empty when none is chosen. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"select"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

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
