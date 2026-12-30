---
title: Tags Input
description: "A text field that turns entries into removable tags."
---

## Usage

Enter, a comma or leaving the field adds a tag, and a pasted comma-separated list adds several; Backspace in the empty field removes the last one. `max` caps the number of tags. An `id` or `aria-label` goes to the text field.

::example{name="tags-input/usage"}

## Sizes

`size` matches Input's heights: `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="tags-input/sizes"}

Text that turns into tags on Enter, a comma or leaving the field (the `value` model); a pasted comma-separated list becomes several. Backspace in the empty field removes the last tag; duplicates (ignoring case) are skipped. Attributes such as `id` and `aria-label` go to the text field, so a label names it.

## Import

:::frameworks

**React**

```ts
import { TagsInput } from "@butterui/react";
```

**Vue**

```ts
import { TagsInput } from "@butterui/vue";
```

**Svelte**

```ts
import { TagsInput } from "@butterui/svelte";
```

**Solid**

```ts
import { TagsInput } from "@butterui/solid";
```

**Qwik**

```ts
import { TagsInput } from "@butterui/qwik";
```

**Angular**

```ts
import { TagsInput } from "@butterui/angular";
```

**Astro**

```ts
import { TagsInput } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { TagsInput } from "@butterui/react";

export function Example() {
  return (
    <TagsInput name="tags" defaultValue={["design", "ui"]} max={5} aria-label="Tags" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { TagsInput } from "@butterui/vue";
</script>

<template>
  <TagsInput
    name="tags"
    :defaultValue="['design', 'ui']"
    :max="5"
    aria-label="Tags"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { TagsInput } from "@butterui/svelte";
</script>

<TagsInput name="tags" defaultValue={["design", "ui"]} max={5} aria-label="Tags" />
```

**Solid**

```tsx
import { TagsInput } from "@butterui/solid";

export function Example() {
  return (
    <TagsInput name="tags" defaultValue={["design", "ui"]} max={5} aria-label="Tags" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { TagsInput } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <TagsInput name="tags" defaultValue={["design", "ui"]} max={5} aria-label="Tags" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { TagsInput } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [TagsInput],
  template: `
    <uf-tags-input
      name="tags"
      [defaultValue]="['design', 'ui']"
      [max]="5"
      [ufAttributes]="{ 'aria-label': 'Tags' }"
    />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { TagsInput } from "@butterui/astro";
---

<TagsInput name="tags" defaultValue={["design", "ui"]} max={5} aria-label="Tags" />
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { TagsInput } from "@butterui/react";

export function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <TagsInput size="xs" defaultValue={["small"]} aria-label="Extra small" />
      <TagsInput defaultValue={["default"]} aria-label="Default" />
      <TagsInput size="xl" defaultValue={["large"]} aria-label="Extra large" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { TagsInput } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <TagsInput size="xs" :defaultValue="['small']" aria-label="Extra small" />
    <TagsInput :defaultValue="['default']" aria-label="Default" />
    <TagsInput size="xl" :defaultValue="['large']" aria-label="Extra large" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { TagsInput } from "@butterui/svelte";
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <TagsInput size="xs" defaultValue={["small"]} aria-label="Extra small" />
  <TagsInput defaultValue={["default"]} aria-label="Default" />
  <TagsInput size="xl" defaultValue={["large"]} aria-label="Extra large" />
</div>
```

**Solid**

```tsx
import { TagsInput } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full max-w-sm flex-col gap-3">
      <TagsInput size="xs" defaultValue={["small"]} aria-label="Extra small" />
      <TagsInput defaultValue={["default"]} aria-label="Default" />
      <TagsInput size="xl" defaultValue={["large"]} aria-label="Extra large" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { TagsInput } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-sm flex-col gap-3">
      <TagsInput size="xs" defaultValue={["small"]} aria-label="Extra small" />
      <TagsInput defaultValue={["default"]} aria-label="Default" />
      <TagsInput size="xl" defaultValue={["large"]} aria-label="Extra large" />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { TagsInput } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [TagsInput],
  template: `
    <div class="flex w-full max-w-sm flex-col gap-3">
      <uf-tags-input
        size="xs"
        [defaultValue]="['small']"
        [ufAttributes]="{ 'aria-label': 'Extra small' }"
      />
      <uf-tags-input
        [defaultValue]="['default']"
        [ufAttributes]="{ 'aria-label': 'Default' }"
      />
      <uf-tags-input
        size="xl"
        [defaultValue]="['large']"
        [ufAttributes]="{ 'aria-label': 'Extra large' }"
      />
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { TagsInput } from "@butterui/astro";
---

<div class="flex w-full max-w-sm flex-col gap-3">
  <TagsInput size="xs" defaultValue={["small"]} aria-label="Extra small" />
  <TagsInput defaultValue={["default"]} aria-label="Default" />
  <TagsInput size="xl" defaultValue={["large"]} aria-label="Extra large" />
</div>
```

:::

The Astro version works in the browser too, and dispatches a `valuechange` event with `{ value }`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="tags-input"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Form field name — a hidden input carries each tag. |
| `defaultValue` | `string[]` | `[]` | Initial tags, when the `value` model isn't bound. |
| `placeholder` | `string` | `"Add tag…"` | Text shown while the field is empty. |
| `max` | `number` | — | Maximum number of tags |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Height, padding and text size, matching Input's. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | `onValueChange` | The tags entered. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"tags-input"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-tags-input>`
