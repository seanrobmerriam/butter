---
title: Combobox
description: "A searchable select: a button that opens a filterable list of options."
---

## Usage

Options come in `groups`, each with an optional `heading`.

::example{name="combobox/usage"}

## Labelled

In a Field, the FieldLabel names the Combobox's trigger. Outside one, give the Combobox an `id` for a label's `for`. `size` takes Input's sizes.

::example{name="combobox/labelled"}

A searchable select (the `value` model): a button that opens a filterable list of options in a popover. Typing filters (by value and label), Up and Down move, Enter or a click picks, and Escape closes.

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

## Usage code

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

## Labelled code

:::frameworks

**React**

```tsx
import { Combobox, Field, FieldLabel } from "@butterui/react";

const groups = [
  {
    options: [
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" },
      { value: "system", label: "System" },
    ],
  },
];

export function Example() {
  return (
    <Field className="w-56">
      <FieldLabel>Theme</FieldLabel>
      <Combobox groups={groups} defaultValue="system" size="sm" />
    </Field>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Combobox, Field, FieldLabel } from "@butterui/vue";

const groups = [
  {
    options: [
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" },
      { value: "system", label: "System" },
    ],
  },
];
</script>

<template>
  <Field class="w-56">
    <FieldLabel>Theme</FieldLabel>
    <Combobox :groups="groups" defaultValue="system" size="sm" />
  </Field>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Combobox, Field, FieldLabel } from "@butterui/svelte";

  const groups = [
    {
      options: [
        { value: "light", label: "Light" },
        { value: "dark", label: "Dark" },
        { value: "system", label: "System" },
      ],
    },
  ];
</script>

<Field class="w-56">
  <FieldLabel>Theme</FieldLabel>
  <Combobox groups={groups} defaultValue="system" size="sm" />
</Field>
```

**Solid**

```tsx
import { Combobox, Field, FieldLabel } from "@butterui/solid";

const groups = [
  {
    options: [
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" },
      { value: "system", label: "System" },
    ],
  },
];

export function Example() {
  return (
    <Field class="w-56">
      <FieldLabel>Theme</FieldLabel>
      <Combobox groups={groups} defaultValue="system" size="sm" />
    </Field>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Combobox, Field, FieldLabel } from "@butterui/qwik";

const groups = [
  {
    options: [
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" },
      { value: "system", label: "System" },
    ],
  },
];

export const Example = component$(() => {
  return (
    <Field class="w-56">
      <FieldLabel>Theme</FieldLabel>
      <Combobox groups={groups} defaultValue="system" size="sm" />
    </Field>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Combobox, Field, FieldLabel } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Combobox, Field, FieldLabel],
  template: `
    <uf-field class="w-56">
      <uf-field-label>Theme</uf-field-label>
      <uf-combobox [groups]="groups" defaultValue="system" size="sm" />
    </uf-field>
  `,
})
export class Example {
  protected readonly groups = [
    {
      options: [
        { value: "light", label: "Light" },
        { value: "dark", label: "Dark" },
        { value: "system", label: "System" },
      ],
    },
  ];
}
```

**Astro**

```astro
---
import { Combobox, Field, FieldLabel } from "@butterui/astro";

const groups = [
  {
    options: [
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" },
      { value: "system", label: "System" },
    ],
  },
];
---

<Field class="w-56">
  <FieldLabel>Theme</FieldLabel>
  <Combobox groups={groups} defaultValue="system" size="sm" />
</Field>
```

:::

The search matches each option's `value` and `label`. `ComboboxTrigger` and `ComboboxItem` are the trigger button and the option rows the Combobox renders; they're exported for building a custom combobox. In Astro, where there is no `v-model`, the Combobox root dispatches a `valuechange` DOM event with `{ value }` in its `detail`, and the hidden input named by `name` carries the value in a form.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island. Its events are DOM events on the component's root element, such as `addEventListener("valuechange", …)`.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size`, `data-disabled` and `data-selected`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="combobox"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Combobox

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `groups` * | `ComboboxGroup[]` | — | The options, in groups; one group without a heading for a flat list. |
| `defaultValue` | `string` | `""` | The value chosen at first, when the `value` model isn't bound. |
| `name` | `string` | — | The form field name the value is submitted under. |
| `id` | `string` | — | The trigger button's id, so a FieldLabel's `for` can name it. |
| `placeholder` | `string` | `"Select an option"` | Shown, muted, while no option is chosen. |
| `searchPlaceholder` | `string` | `"Search..."` | Placeholder for the search field. |
| `emptyMessage` | `string` | `"No results found."` | Shown when no option matches the search. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `clearable` | `boolean` | `false` | Shows a button that clears the choice. |
| `clearLabel` | `string` | `"Clear selection"` | The clear button's accessible name. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Height, padding and text size, matching Input's. |
| `inputGroupControl` | `boolean` | `false` | Styles it as a control inside an InputGroup. |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | `"bottom"` | The side of the button the list opens on. |

\* Required.

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The chosen option's `value`; empty when none is chosen. |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"combobox"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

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

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"combobox-item"` | Names the part, on its root element. |
| `data-selected` | `"true" \| "false"` | Whether the item is the combobox's value. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-combobox-item>`

### ComboboxTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Select an option"` | The chosen option's label, or the placeholder. |
| `empty` | `boolean` | `false` | No option is chosen: the label shows muted, and the clear button hides. |
| `open` | `boolean` | `false` | Whether its popover is open, for `aria-expanded`. |
| `id` | `string` | — | The button's id, so a FieldLabel's `for` can name it. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `clearable` | `boolean` | `false` | Shows a clear button, which emits the `clear` event. |
| `clearLabel` | `string` | `"Clear selection"` | The clear button's accessible name. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Height, padding and text size, matching Input's. |
| `inputGroupControl` | `boolean` | `false` | Styles it as a control inside an InputGroup. |

#### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `clear` | `onClear` | — | Fires when the clear button is clicked. |

#### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `rightIcon` | `rightIcon` | An icon shown after the content. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"combobox-trigger-wrapper"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Inside it:

- `[data-slot="combobox-trigger"]`: The button. It carries `data-state` (`open` or `closed`) and `data-empty` (`true` or `false`).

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
