---
title: Icon
description: "Renders a Hugeicons stroke icon from its icon data."
---

Without a `size`, an icon is 1em, the size of the text around it, and uses the text colour. Set `color` to any CSS colour.

::example{name="icon/usage"}

Icon data comes from [`@hugeicons/core-free-icons`](https://hugeicons.com), which every Butter UI package depends on. The icons inside components work without any setup. To use icons in your own code, add it to your app too (`pnpm add @hugeicons/core-free-icons`), then import any icon from it by its official Hugeicons name.

## Import

:::frameworks

**React**

```ts
import { HugeIcon } from "@butterui/react";
```

**Vue**

```ts
import { HugeIcon } from "@butterui/vue";
```

**Svelte**

```ts
import { HugeIcon } from "@butterui/svelte";
```

**Solid**

```ts
import { HugeIcon } from "@butterui/solid";
```

**Qwik**

```ts
import { HugeIcon } from "@butterui/qwik";
```

**Angular**

```ts
import { HugeIcon } from "@butterui/angular";
```

**Astro**

```ts
import { HugeIcon } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { HugeIcon } from "@butterui/react";
import { Rocket01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <>
      <p className="inline-flex items-center gap-2 text-2xl">
        <HugeIcon icon={Rocket01Icon} />
        Launch
      </p>
      <HugeIcon icon={Rocket01Icon} size="xl" color="tomato" />
      <HugeIcon icon={Rocket01Icon} size={40} />
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { HugeIcon } from "@butterui/vue";
import { Rocket01Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <p class="inline-flex items-center gap-2 text-2xl">
    <HugeIcon :icon="Rocket01Icon" />
    Launch
  </p>
  <HugeIcon :icon="Rocket01Icon" size="xl" color="tomato" />
  <HugeIcon :icon="Rocket01Icon" :size="40" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { HugeIcon } from "@butterui/svelte";
  import { Rocket01Icon } from "@hugeicons/core-free-icons";
</script>

<p class="inline-flex items-center gap-2 text-2xl">
  <HugeIcon icon={Rocket01Icon} />
  Launch
</p>
<HugeIcon icon={Rocket01Icon} size="xl" color="tomato" />
<HugeIcon icon={Rocket01Icon} size={40} />
```

**Solid**

```tsx
import { HugeIcon } from "@butterui/solid";
import { Rocket01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <>
      <p class="inline-flex items-center gap-2 text-2xl">
        <HugeIcon icon={Rocket01Icon} />
        Launch
      </p>
      <HugeIcon icon={Rocket01Icon} size="xl" color="tomato" />
      <HugeIcon icon={Rocket01Icon} size={40} />
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { HugeIcon } from "@butterui/qwik";
import { Rocket01Icon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <>
      <p class="inline-flex items-center gap-2 text-2xl">
        <HugeIcon icon={Rocket01Icon} />
        Launch
      </p>
      <HugeIcon icon={Rocket01Icon} size="xl" color="tomato" />
      <HugeIcon icon={Rocket01Icon} size={40} />
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { HugeIcon } from "@butterui/angular";
import { Rocket01Icon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [HugeIcon],
  template: `
    <p class="inline-flex items-center gap-2 text-2xl">
      <uf-huge-icon [icon]="Rocket01Icon" />
      Launch
    </p>
    <uf-huge-icon [icon]="Rocket01Icon" size="xl" color="tomato" />
    <uf-huge-icon [icon]="Rocket01Icon" [size]="40" />
  `,
})
export class Example {
  protected readonly Rocket01Icon = Rocket01Icon;
}
```

**Astro**

```astro
---
import { HugeIcon } from "@butterui/astro";
import { Rocket01Icon } from "@hugeicons/core-free-icons";
---

<p class="inline-flex items-center gap-2 text-2xl">
  <HugeIcon icon={Rocket01Icon} />
  Launch
</p>
<HugeIcon icon={Rocket01Icon} size="xl" color="tomato" />
<HugeIcon icon={Rocket01Icon} size={40} />
```

:::

## Sizes

`size` takes a name or a number of pixels. A size class you pass (such as `class="size-10"`) or the size a Button gives its icons also works.

| Size | Pixels |
| --- | --- |
| `xs` | 12 |
| `sm` | 16 |
| `md` | 20 |
| `lg` | 24 |
| `xl` | 28 |
| `2xl` | 32 |

## Accessibility

An icon is decorative by default: it's hidden from screen readers. Give an icon that stands on its own, with no text beside it, a `label`. An icon inside a labelled control, such as an `iconOnly` Button with an `aria-label`, doesn't need one.

## Styling

Each part has a `data-slot`, and this component also sets `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="icon"][data-size="lg"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` * | `HugeIconData` | — | The icon data to draw, such as an export of `@hugeicons/core-free-icons`. |
| `size` | `HugeIconSize \| number` | — | A named size, or a number of pixels. Without one, the icon is 1em, the size of the text around it. |
| `color` | `string` | — | A CSS colour for the icon's strokes. Without one, it uses the text colour (`currentColor`). |
| `label` | `string` | — | Names the icon for screen readers. Without one, the icon is decorative and hidden from them. |

\* Required.

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"icon"` | Names the part, on its root element. |
| `data-size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| "2xl"` | The `size` prop, when it is a named size. A size in pixels sets no attribute. |

Angular selector: `<uf-huge-icon>`

### Types

```ts
export type HugeIconSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export type HugeIconData = readonly (readonly (string | HugeIconAttributes)[])[];
```
