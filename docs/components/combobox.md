---
title: Combobox
description: "A searchable select: a button that opens a filterable list of options."
---

Options come in `groups`, each with an optional `heading`.

::example{name="combobox/usage"}

A searchable select (the `value` model): a button that opens a filterable list of options in a popover. Typing filters, Up/Down/Enter pick, Escape closes.

The combobox's button, which its Popover toggles. The clear button renders as a sibling, since nesting interactive elements inside a button is invalid.

## Import

:::frameworks

**React**

```ts
import { Combobox, ComboboxItem, ComboboxTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Combobox, ComboboxItem, ComboboxTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Combobox, ComboboxItem, ComboboxTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Combobox, ComboboxItem, ComboboxTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Combobox, ComboboxItem, ComboboxTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Combobox, ComboboxItem, ComboboxTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Combobox, ComboboxItem, ComboboxTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Combobox } from "@butterui/react";

const groups = [
  {
    heading: "Frameworks",
    options: [
      { value: "astro", label: "Astro" },
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte", description: "Compiled, no virtual DOM" },
    ],
  },
];

export function Example() {
  return (
    <Combobox
      groups={groups}
      name="framework"
      placeholder="Pick a framework"
      clearable
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Combobox } from "@butterui/vue";

const groups = [
  {
    heading: "Frameworks",
    options: [
      { value: "astro", label: "Astro" },
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte", description: "Compiled, no virtual DOM" },
    ],
  },
];
</script>

<template>
  <Combobox
    :groups="groups"
    name="framework"
    placeholder="Pick a framework"
    clearable
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Combobox } from "@butterui/svelte";

  const groups = [
    {
      heading: "Frameworks",
      options: [
        { value: "astro", label: "Astro" },
        { value: "react", label: "React" },
        { value: "vue", label: "Vue" },
        { value: "svelte", label: "Svelte", description: "Compiled, no virtual DOM" },
      ],
    },
  ];
</script>

<Combobox
  groups={groups}
  name="framework"
  placeholder="Pick a framework"
  clearable
/>
```

**Solid**

```tsx
import { Combobox } from "@butterui/solid";

const groups = [
  {
    heading: "Frameworks",
    options: [
      { value: "astro", label: "Astro" },
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte", description: "Compiled, no virtual DOM" },
    ],
  },
];

export function Example() {
  return (
    <Combobox
      groups={groups}
      name="framework"
      placeholder="Pick a framework"
      clearable
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Combobox } from "@butterui/qwik";

const groups = [
  {
    heading: "Frameworks",
    options: [
      { value: "astro", label: "Astro" },
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte", description: "Compiled, no virtual DOM" },
    ],
  },
];

export const Example = component$(() => {
  return (
    <Combobox
      groups={groups}
      name="framework"
      placeholder="Pick a framework"
      clearable
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Combobox } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Combobox],
  template: `
    <uf-combobox
      [groups]="groups"
      name="framework"
      placeholder="Pick a framework"
      [clearable]="true"
    />
  `,
})
export class Example {
  protected readonly groups = [
    {
      heading: "Frameworks",
      options: [
        { value: "astro", label: "Astro" },
        { value: "react", label: "React" },
        { value: "vue", label: "Vue" },
        { value: "svelte", label: "Svelte", description: "Compiled, no virtual DOM" },
      ],
    },
  ];
}
```

**Astro**

```astro
---
import { Combobox } from "@butterui/astro";

const groups = [
  {
    heading: "Frameworks",
    options: [
      { value: "astro", label: "Astro" },
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte", description: "Compiled, no virtual DOM" },
    ],
  },
];
---

<Combobox
  groups={groups}
  name="framework"
  placeholder="Pick a framework"
  clearable
/>
```

:::

`ComboboxTrigger` and `ComboboxItem` are the trigger button and the option rows the Combobox renders; they're exported for building a custom combobox.

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Combobox

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `groups` * | `ComboboxGroup[]` | — | The options, in groups; one group without a heading for a flat list. |
| `defaultValue` | `string` | `""` | The value chosen at first, when the `value` model isn't bound. |
| `name` | `string` | — | The form field name the value is submitted under. |
| `placeholder` | `string` | `"Select an option"` | Shown on the button while no option is chosen. |
| `searchPlaceholder` | `string` | `"Search..."` | Placeholder for the search field. |
| `emptyMessage` | `string` | `"No results found."` | Shown when no option matches the search. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `clearable` | `boolean` | `false` | Shows a button that clears the chosen value. |
| `inputGroupControl` | `boolean` | `false` | Styles it as a control inside an InputGroup. |

\* Required.

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The chosen option's `value`; empty when none is chosen. |

Takes no children.

Angular selector: `<uf-combobox>`

### ComboboxItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | What choosing the option reports. |
| `label` | `string` | — | The text shown for the option. |
| `description` | `string` | — | Supporting text shown below the main text. |
| `meta` | `string` | — | Secondary text shown in the option's row. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `checked` | `boolean` | `false` | Marks the chosen option with a check. |

\* Required.

#### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `default` | `children` | The component's content. |
| `leftIcon` | `leftIcon` | An icon shown before the content. |
| `rightIcon` | `rightIcon` | An icon shown after the content. |

Angular selector: `<uf-combobox-item>`

### ComboboxTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Select an option"` | The chosen option's label, or the placeholder. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `clearable` | `boolean` | `false` | Shows a clear button, which emits the `clear` event. |
| `inputGroupControl` | `boolean` | `false` | Styles it as a control inside an InputGroup. |

#### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `clear` | `onClear` | — | Fires when the clear button is clicked. |

#### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `rightIcon` | `rightIcon` | An icon shown after the content. |

Angular selector: `<uf-combobox-trigger>`

### Types

```ts
export interface ComboboxGroup {
  heading?: string;
  options: ComboboxOption[];
}

export interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
  meta?: string;
  disabled?: boolean;
}
```
