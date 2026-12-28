---
title: Popover
description: "Rich content in a floating panel, opened by a trigger."
---

## Usage

PopoverTrigger is a button styled like Button (`variant` defaults to `outline`; `size` takes Button's sizes), so put text or an icon in it rather than another Button. Opening it moves focus into the panel. A click outside, Escape, or tabbing out closes it, and Escape returns focus to the trigger.

::example{name="popover/usage"}

## Placement

`side` puts the panel `top`, `right`, `bottom` or `left` of the trigger, and `align` lines it up with the trigger's `start`, `center` or `end` (start and end follow the text direction above and below). `sideOffset` sets the gap in pixels. The panel doesn't flip at the edge of the screen, so pick a side with room.

::example{name="popover/placement"}

## Open at first

`defaultOpen` opens it on first render when `v-model:open` isn't bound. Bind `v-model:open` (`open` and `onOpenChange` in React) to control it yourself.

::example{name="popover/open-at-first"}

A non-modal popover (the `open` model). Its PopoverTrigger toggles it. A click outside, Escape, or Tab moving focus out of it closes it; Escape gives focus back to the trigger.

## Import

:::frameworks

**React**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/react";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger>Dimensions</PopoverTrigger>
      <PopoverContent side="bottom" align="start" label="Dimensions">
        <Field>
          <FieldLabel htmlFor="width">Width</FieldLabel>
          <Input id="width" placeholder="100%" />
        </Field>
      </PopoverContent>
    </Popover>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/vue";
</script>

<template>
  <Popover>
    <PopoverTrigger>Dimensions</PopoverTrigger>
    <PopoverContent side="bottom" align="start" label="Dimensions">
      <Field>
        <FieldLabel for="width">Width</FieldLabel>
        <Input id="width" placeholder="100%" />
      </Field>
    </PopoverContent>
  </Popover>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/svelte";
</script>

<Popover>
  <PopoverTrigger>Dimensions</PopoverTrigger>
  <PopoverContent side="bottom" align="start" label="Dimensions">
    <Field>
      <FieldLabel for="width">Width</FieldLabel>
      <Input id="width" placeholder="100%" />
    </Field>
  </PopoverContent>
</Popover>
```

**Solid**

```tsx
import { Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger>Dimensions</PopoverTrigger>
      <PopoverContent side="bottom" align="start" label="Dimensions">
        <Field>
          <FieldLabel for="width">Width</FieldLabel>
          <Input id="width" placeholder="100%" />
        </Field>
      </PopoverContent>
    </Popover>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Popover>
      <PopoverTrigger>Dimensions</PopoverTrigger>
      <PopoverContent side="bottom" align="start" label="Dimensions">
        <Field>
          <FieldLabel for="width">Width</FieldLabel>
          <Input id="width" placeholder="100%" />
        </Field>
      </PopoverContent>
    </Popover>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger],
  template: `
    <uf-popover>
      <uf-popover-trigger>Dimensions</uf-popover-trigger>
      <uf-popover-content side="bottom" align="start" label="Dimensions">
        <uf-field>
          <uf-field-label [ufAttributes]="{ 'for': 'width' }">Width</uf-field-label>
          <uf-input placeholder="100%" [ufAttributes]="{ 'id': 'width' }" />
        </uf-field>
      </uf-popover-content>
    </uf-popover>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/astro";
---

<Popover>
  <PopoverTrigger>Dimensions</PopoverTrigger>
  <PopoverContent side="bottom" align="start" label="Dimensions">
    <Field>
      <FieldLabel for="width">Width</FieldLabel>
      <Input id="width" placeholder="100%" />
    </Field>
  </PopoverContent>
</Popover>
```

:::

## Placement code

:::frameworks

**React**

```tsx
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/react";

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3 py-24">
      <Popover>
        <PopoverTrigger size="sm">Top</PopoverTrigger>
        <PopoverContent side="top" className="w-48 text-sm">
          Above the trigger, centred.
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger size="sm">Right</PopoverTrigger>
        <PopoverContent side="right" className="w-48 text-sm">
          To the right of the trigger.
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger size="sm" variant="ghost">Bottom end</PopoverTrigger>
        <PopoverContent
          side="bottom"
          align="end"
          sideOffset={8}
          className="w-48 text-sm"
        >
          Below, lined up with the trigger's end.
        </PopoverContent>
      </Popover>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-wrap items-center gap-3 py-24">
    <Popover>
      <PopoverTrigger size="sm">Top</PopoverTrigger>
      <PopoverContent side="top" class="w-48 text-sm">
        Above the trigger, centred.
      </PopoverContent>
    </Popover>
    <Popover>
      <PopoverTrigger size="sm">Right</PopoverTrigger>
      <PopoverContent side="right" class="w-48 text-sm">
        To the right of the trigger.
      </PopoverContent>
    </Popover>
    <Popover>
      <PopoverTrigger size="sm" variant="ghost">Bottom end</PopoverTrigger>
      <PopoverContent side="bottom" align="end" :sideOffset="8" class="w-48 text-sm">
        Below, lined up with the trigger's end.
      </PopoverContent>
    </Popover>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Popover, PopoverContent, PopoverTrigger } from "@butterui/svelte";
</script>

<div class="flex flex-wrap items-center gap-3 py-24">
  <Popover>
    <PopoverTrigger size="sm">Top</PopoverTrigger>
    <PopoverContent side="top" class="w-48 text-sm">
      Above the trigger, centred.
    </PopoverContent>
  </Popover>
  <Popover>
    <PopoverTrigger size="sm">Right</PopoverTrigger>
    <PopoverContent side="right" class="w-48 text-sm">
      To the right of the trigger.
    </PopoverContent>
  </Popover>
  <Popover>
    <PopoverTrigger size="sm" variant="ghost">Bottom end</PopoverTrigger>
    <PopoverContent side="bottom" align="end" sideOffset={8} class="w-48 text-sm">
      Below, lined up with the trigger's end.
    </PopoverContent>
  </Popover>
</div>
```

**Solid**

```tsx
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex flex-wrap items-center gap-3 py-24">
      <Popover>
        <PopoverTrigger size="sm">Top</PopoverTrigger>
        <PopoverContent side="top" class="w-48 text-sm">
          Above the trigger, centred.
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger size="sm">Right</PopoverTrigger>
        <PopoverContent side="right" class="w-48 text-sm">
          To the right of the trigger.
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger size="sm" variant="ghost">Bottom end</PopoverTrigger>
        <PopoverContent side="bottom" align="end" sideOffset={8} class="w-48 text-sm">
          Below, lined up with the trigger's end.
        </PopoverContent>
      </Popover>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex flex-wrap items-center gap-3 py-24">
      <Popover>
        <PopoverTrigger size="sm">Top</PopoverTrigger>
        <PopoverContent side="top" class="w-48 text-sm">
          Above the trigger, centred.
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger size="sm">Right</PopoverTrigger>
        <PopoverContent side="right" class="w-48 text-sm">
          To the right of the trigger.
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger size="sm" variant="ghost">Bottom end</PopoverTrigger>
        <PopoverContent side="bottom" align="end" sideOffset={8} class="w-48 text-sm">
          Below, lined up with the trigger's end.
        </PopoverContent>
      </Popover>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Popover, PopoverContent, PopoverTrigger],
  template: `
    <div class="flex flex-wrap items-center gap-3 py-24">
      <uf-popover>
        <uf-popover-trigger size="sm">Top</uf-popover-trigger>
        <uf-popover-content side="top" class="w-48 text-sm">
          Above the trigger, centred.
        </uf-popover-content>
      </uf-popover>
      <uf-popover>
        <uf-popover-trigger size="sm">Right</uf-popover-trigger>
        <uf-popover-content side="right" class="w-48 text-sm">
          To the right of the trigger.
        </uf-popover-content>
      </uf-popover>
      <uf-popover>
        <uf-popover-trigger size="sm" variant="ghost">Bottom end</uf-popover-trigger>
        <uf-popover-content
          side="bottom"
          align="end"
          [sideOffset]="8"
          class="w-48 text-sm"
        >
          Below, lined up with the trigger's end.
        </uf-popover-content>
      </uf-popover>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/astro";
---

<div class="flex flex-wrap items-center gap-3 py-24">
  <Popover>
    <PopoverTrigger size="sm">Top</PopoverTrigger>
    <PopoverContent side="top" class="w-48 text-sm">
      Above the trigger, centred.
    </PopoverContent>
  </Popover>
  <Popover>
    <PopoverTrigger size="sm">Right</PopoverTrigger>
    <PopoverContent side="right" class="w-48 text-sm">
      To the right of the trigger.
    </PopoverContent>
  </Popover>
  <Popover>
    <PopoverTrigger size="sm" variant="ghost">Bottom end</PopoverTrigger>
    <PopoverContent side="bottom" align="end" sideOffset={8} class="w-48 text-sm">
      Below, lined up with the trigger's end.
    </PopoverContent>
  </Popover>
</div>
```

:::

## Open at first code

:::frameworks

**React**

```tsx
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/react";

export function Example() {
  return (
    <div className="pb-28">
      <Popover defaultOpen>
        <PopoverTrigger>Notes</PopoverTrigger>
        <PopoverContent align="start" label="Notes" className="text-sm">
          This popover starts open.
        </PopoverContent>
      </Popover>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/vue";
</script>

<template>
  <div class="pb-28">
    <Popover defaultOpen>
      <PopoverTrigger>Notes</PopoverTrigger>
      <PopoverContent align="start" label="Notes" class="text-sm">
        This popover starts open.
      </PopoverContent>
    </Popover>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Popover, PopoverContent, PopoverTrigger } from "@butterui/svelte";
</script>

<div class="pb-28">
  <Popover defaultOpen>
    <PopoverTrigger>Notes</PopoverTrigger>
    <PopoverContent align="start" label="Notes" class="text-sm">
      This popover starts open.
    </PopoverContent>
  </Popover>
</div>
```

**Solid**

```tsx
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/solid";

export function Example() {
  return (
    <div class="pb-28">
      <Popover defaultOpen>
        <PopoverTrigger>Notes</PopoverTrigger>
        <PopoverContent align="start" label="Notes" class="text-sm">
          This popover starts open.
        </PopoverContent>
      </Popover>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="pb-28">
      <Popover defaultOpen>
        <PopoverTrigger>Notes</PopoverTrigger>
        <PopoverContent align="start" label="Notes" class="text-sm">
          This popover starts open.
        </PopoverContent>
      </Popover>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Popover, PopoverContent, PopoverTrigger],
  template: `
    <div class="pb-28">
      <uf-popover [defaultOpen]="true">
        <uf-popover-trigger>Notes</uf-popover-trigger>
        <uf-popover-content align="start" label="Notes" class="text-sm">
          This popover starts open.
        </uf-popover-content>
      </uf-popover>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/astro";
---

<div class="pb-28">
  <Popover defaultOpen>
    <PopoverTrigger>Notes</PopoverTrigger>
    <PopoverContent align="start" label="Notes" class="text-sm">
      This popover starts open.
    </PopoverContent>
  </Popover>
</div>
```

:::

In Astro, where there is no `v-model`, the Popover root dispatches an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-side`, `data-align`, `data-variant`, `data-size` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="popover"][data-state="open"] {
  /* your styles */
}
```

## API reference

### Popover

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Open at first, when the `open` model isn't bound. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"popover"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the popover is open. |

Angular selector: `<uf-popover>`

### PopoverContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"center"` | How the panel lines up with its trigger. |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | `"bottom"` | The side of the trigger the panel opens on. |
| `sideOffset` | `number` | `4` | Pixels between the trigger and the content. |
| `label` | `string` | — | Names the panel. Without it, the panel takes its name from the trigger. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"popover-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the Popover is open. |
| `data-side` | `"top" \| "bottom" \| "right" \| "left"` | The `side` prop. |
| `data-align` | `"start" \| "center" \| "end"` | The `align` prop. |

Angular selector: `<uf-popover-content>`

### PopoverTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"outline"` | Button's variants (default: outline). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Button's sizes: xs, sm, default, lg or xl. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"popover-trigger"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the Popover is open. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-popover-trigger>`
