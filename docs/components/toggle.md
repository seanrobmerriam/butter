---
title: Toggle
description: "A button that switches between pressed and unpressed, alone or in a group."
---

## Usage

::example{name="toggle/usage"}

## Group

A `ToggleGroup` of `type="single"` allows one pressed item; `"multiple"` allows any. Its `value` model is an array of pressed values.

::example{name="toggle/group"}

## Sizes

`size` matches Button's heights: `xs`, `sm`, `default`, `lg` or `xl`. `default` has no border; `outline` adds one.

::example{name="toggle/sizes"}

A two-state button (the `pressed` model).

## Import

:::frameworks

**React**

```ts
import { Toggle, ToggleGroup, ToggleGroupItem } from "@butterui/react";
```

**Vue**

```ts
import { Toggle, ToggleGroup, ToggleGroupItem } from "@butterui/vue";
```

**Svelte**

```ts
import { Toggle, ToggleGroup, ToggleGroupItem } from "@butterui/svelte";
```

**Solid**

```ts
import { Toggle, ToggleGroup, ToggleGroupItem } from "@butterui/solid";
```

**Qwik**

```ts
import { Toggle, ToggleGroup, ToggleGroupItem } from "@butterui/qwik";
```

**Angular**

```ts
import { Toggle, ToggleGroup, ToggleGroupItem } from "@butterui/angular";
```

**Astro**

```ts
import { Toggle, ToggleGroup, ToggleGroupItem } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { HugeIcon, Toggle } from "@butterui/react";
import { TextBoldIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Toggle aria-label="Bold"><HugeIcon icon={TextBoldIcon} size="sm" /></Toggle>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { HugeIcon, Toggle } from "@butterui/vue";
import { TextBoldIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Toggle aria-label="Bold"><HugeIcon :icon="TextBoldIcon" size="sm" /></Toggle>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { HugeIcon, Toggle } from "@butterui/svelte";
  import { TextBoldIcon } from "@hugeicons/core-free-icons";
</script>

<Toggle aria-label="Bold"><HugeIcon icon={TextBoldIcon} size="sm" /></Toggle>
```

**Solid**

```tsx
import { HugeIcon, Toggle } from "@butterui/solid";
import { TextBoldIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Toggle aria-label="Bold"><HugeIcon icon={TextBoldIcon} size="sm" /></Toggle>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { HugeIcon, Toggle } from "@butterui/qwik";
import { TextBoldIcon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <Toggle aria-label="Bold"><HugeIcon icon={TextBoldIcon} size="sm" /></Toggle>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { HugeIcon, Toggle } from "@butterui/angular";
import { TextBoldIcon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [HugeIcon, Toggle],
  template: `
    <uf-toggle [ufAttributes]="{ 'aria-label': 'Bold' }">
      <uf-huge-icon [icon]="TextBoldIcon" size="sm" />
    </uf-toggle>
  `,
})
export class Example {
  protected readonly TextBoldIcon = TextBoldIcon;
}
```

**Astro**

```astro
---
import { HugeIcon, Toggle } from "@butterui/astro";
import { TextBoldIcon } from "@hugeicons/core-free-icons";
---

<Toggle aria-label="Bold"><HugeIcon icon={TextBoldIcon} size="sm" /></Toggle>
```

:::

## Group code

:::frameworks

**React**

```tsx
import { HugeIcon, ToggleGroup, ToggleGroupItem } from "@butterui/react";
import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <HugeIcon icon={TextBoldIcon} size="sm" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <HugeIcon icon={TextItalicIcon} size="sm" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <HugeIcon icon={TextUnderlineIcon} size="sm" />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { HugeIcon, ToggleGroup, ToggleGroupItem } from "@butterui/vue";
import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <ToggleGroup type="multiple" variant="outline" :defaultValue="['bold']">
    <ToggleGroupItem value="bold" aria-label="Bold">
      <HugeIcon :icon="TextBoldIcon" size="sm" />
    </ToggleGroupItem>
    <ToggleGroupItem value="italic" aria-label="Italic">
      <HugeIcon :icon="TextItalicIcon" size="sm" />
    </ToggleGroupItem>
    <ToggleGroupItem value="underline" aria-label="Underline">
      <HugeIcon :icon="TextUnderlineIcon" size="sm" />
    </ToggleGroupItem>
  </ToggleGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { HugeIcon, ToggleGroup, ToggleGroupItem } from "@butterui/svelte";
  import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from "@hugeicons/core-free-icons";
</script>

<ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
  <ToggleGroupItem value="bold" aria-label="Bold">
    <HugeIcon icon={TextBoldIcon} size="sm" />
  </ToggleGroupItem>
  <ToggleGroupItem value="italic" aria-label="Italic">
    <HugeIcon icon={TextItalicIcon} size="sm" />
  </ToggleGroupItem>
  <ToggleGroupItem value="underline" aria-label="Underline">
    <HugeIcon icon={TextUnderlineIcon} size="sm" />
  </ToggleGroupItem>
</ToggleGroup>
```

**Solid**

```tsx
import { HugeIcon, ToggleGroup, ToggleGroupItem } from "@butterui/solid";
import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <HugeIcon icon={TextBoldIcon} size="sm" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <HugeIcon icon={TextItalicIcon} size="sm" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <HugeIcon icon={TextUnderlineIcon} size="sm" />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { HugeIcon, ToggleGroup, ToggleGroupItem } from "@butterui/qwik";
import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <HugeIcon icon={TextBoldIcon} size="sm" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <HugeIcon icon={TextItalicIcon} size="sm" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <HugeIcon icon={TextUnderlineIcon} size="sm" />
      </ToggleGroupItem>
    </ToggleGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { HugeIcon, ToggleGroup, ToggleGroupItem } from "@butterui/angular";
import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [HugeIcon, ToggleGroup, ToggleGroupItem],
  template: `
    <uf-toggle-group type="multiple" variant="outline" [defaultValue]="['bold']">
      <uf-toggle-group-item value="bold" [ufAttributes]="{ 'aria-label': 'Bold' }">
        <uf-huge-icon [icon]="TextBoldIcon" size="sm" />
      </uf-toggle-group-item>
      <uf-toggle-group-item value="italic" [ufAttributes]="{ 'aria-label': 'Italic' }">
        <uf-huge-icon [icon]="TextItalicIcon" size="sm" />
      </uf-toggle-group-item>
      <uf-toggle-group-item
        value="underline"
        [ufAttributes]="{ 'aria-label': 'Underline' }"
      >
        <uf-huge-icon [icon]="TextUnderlineIcon" size="sm" />
      </uf-toggle-group-item>
    </uf-toggle-group>
  `,
})
export class Example {
  protected readonly TextBoldIcon = TextBoldIcon;
  protected readonly TextItalicIcon = TextItalicIcon;
  protected readonly TextUnderlineIcon = TextUnderlineIcon;
}
```

**Astro**

```astro
---
import { HugeIcon, ToggleGroup, ToggleGroupItem } from "@butterui/astro";
import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from "@hugeicons/core-free-icons";
---

<ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
  <ToggleGroupItem value="bold" aria-label="Bold">
    <HugeIcon icon={TextBoldIcon} size="sm" />
  </ToggleGroupItem>
  <ToggleGroupItem value="italic" aria-label="Italic">
    <HugeIcon icon={TextItalicIcon} size="sm" />
  </ToggleGroupItem>
  <ToggleGroupItem value="underline" aria-label="Underline">
    <HugeIcon icon={TextUnderlineIcon} size="sm" />
  </ToggleGroupItem>
</ToggleGroup>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Toggle } from "@butterui/react";

export function Example() {
  return (
    <>
      <Toggle size="xs" variant="outline">Extra small</Toggle>
      <Toggle variant="outline">Default</Toggle>
      <Toggle size="xl" variant="outline">Extra large</Toggle>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Toggle } from "@butterui/vue";
</script>

<template>
  <Toggle size="xs" variant="outline">Extra small</Toggle>
  <Toggle variant="outline">Default</Toggle>
  <Toggle size="xl" variant="outline">Extra large</Toggle>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Toggle } from "@butterui/svelte";
</script>

<Toggle size="xs" variant="outline">Extra small</Toggle>
<Toggle variant="outline">Default</Toggle>
<Toggle size="xl" variant="outline">Extra large</Toggle>
```

**Solid**

```tsx
import { Toggle } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Toggle size="xs" variant="outline">Extra small</Toggle>
      <Toggle variant="outline">Default</Toggle>
      <Toggle size="xl" variant="outline">Extra large</Toggle>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Toggle } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Toggle size="xs" variant="outline">Extra small</Toggle>
      <Toggle variant="outline">Default</Toggle>
      <Toggle size="xl" variant="outline">Extra large</Toggle>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Toggle } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Toggle],
  template: `
    <uf-toggle size="xs" variant="outline">Extra small</uf-toggle>
    <uf-toggle variant="outline">Default</uf-toggle>
    <uf-toggle size="xl" variant="outline">Extra large</uf-toggle>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Toggle } from "@butterui/astro";
---

<Toggle size="xs" variant="outline">Extra small</Toggle>
<Toggle variant="outline">Default</Toggle>
<Toggle size="xl" variant="outline">Extra large</Toggle>
```

:::

The Astro versions work in the browser too: a Toggle dispatches a `pressedchange` event with `{ pressed }`, and a ToggleGroup a `valuechange` event with `{ value }`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-variant`, `data-size`, `data-disabled`, `data-type` and `data-orientation`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="toggle"][data-state="on"] {
  /* your styles */
}
```

## API reference

### Toggle

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline"` | `"default"` | The visual style. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `pressed` | `boolean` | `onPressedChange` | Whether it's pressed. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"toggle"` | Names the part, on its root element. |
| `data-state` | `"on" \| "off"` | Whether the toggle is pressed. |
| `data-variant` | `"default" \| "outline"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-toggle>`

### ToggleGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"single" \| "multiple"` | `"single"` | `single` presses at most one item; `multiple` any number. |
| `variant` | `"default" \| "outline"` | `"default"` | The visual style. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the component is laid out in. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `defaultValue` | `string[]` | `[]` | The items pressed at first, when the `value` model isn't bound. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | `onValueChange` | The `value` of each pressed item. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"toggle-group"` | Names the part. The group sits inside a `display: contents` wrapper, which takes the attributes you pass. |
| `data-type` | `"single" \| "multiple"` | The `type` prop. |
| `data-orientation` | `"horizontal" \| "vertical"` | The `orientation` prop. |
| `data-variant` | `"default" \| "outline"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the whole group is disabled. |

Angular selector: `<uf-toggle-group>`

### ToggleGroupItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | Identifies this item in its group's value. |
| `variant` | `"default" \| "outline"` | — | Defaults to the group's. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | — | Defaults to the group's. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"toggle-group-item"` | Names the part, on its root element. |
| `data-state` | `"on" \| "off"` | Whether the item is pressed. |
| `data-variant` | `"default" \| "outline"` | The `variant` prop, or its group's. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop, or its group's. |
| `data-disabled` | present or absent | Present when the item, or its whole group, is disabled. |

Angular selector: `<uf-toggle-group-item>`
