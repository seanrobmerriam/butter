---
title: Tags Input
description: "A text field that turns entries into removable tags."
---

Enter, a comma or leaving the field adds a tag; Backspace in the empty field removes the last one. `max` caps the number of tags.

::example{name="tags-input/usage"}

Text that turns into tags on Enter, a comma or leaving the field (the `value` model). Backspace in the empty field removes the last tag; duplicates (ignoring case) are skipped.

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

## Code

:::frameworks

**React**

```tsx
import { TagsInput } from "@butterui/react";

export function Example() {
  return (
    <TagsInput name="tags" defaultValue={["design", "ui"]} max={5} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { TagsInput } from "@butterui/vue";
</script>

<template>
  <TagsInput name="tags" :defaultValue="['design', 'ui']" :max="5" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { TagsInput } from "@butterui/svelte";
</script>

<TagsInput name="tags" defaultValue={["design", "ui"]} max={5} />
```

**Solid**

```tsx
import { TagsInput } from "@butterui/solid";

export function Example() {
  return (
    <TagsInput name="tags" defaultValue={["design", "ui"]} max={5} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { TagsInput } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <TagsInput name="tags" defaultValue={["design", "ui"]} max={5} />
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
    <uf-tags-input name="tags" [defaultValue]="["design", "ui"]" [max]="5" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { TagsInput } from "@butterui/astro";
---

<TagsInput name="tags" defaultValue={["design", "ui"]} max={5} />
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Form field name — a hidden input carries each tag. |
| `defaultValue` | `string[]` | `[]` | Initial tags, when the `value` model isn't bound. |
| `placeholder` | `string` | `"Add tag…"` | Text shown while the field is empty. |
| `max` | `number` | — | Maximum number of tags |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | `onValueChange` | The tags entered. |

Takes no children.

Angular selector: `<uf-tags-input>`
