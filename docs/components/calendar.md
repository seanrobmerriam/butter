---
title: Calendar
description: "A keyboard-accessible month grid for picking a date or a date range."
---

## Usage

Dates are ISO strings (`YYYY-MM-DD`). Bind the `value` model to read the picked date, and give a `name` to submit it with a form. The arrow keys move by day and week, PageUp and PageDown by month, and Home and End to the ends of the week. Today is marked for screen readers.

::example{name="calendar/usage"}

## Range

In `range` mode, the `from` and `to` models hold the range's ends. Show several months with `months`.

::example{name="calendar/range"}

## Limits and locale

`min` and `max` disable the days outside them, and the month buttons stop there. `locale` sets the month and weekday names, and `weekStartsOn` picks Sunday (`0`) or Monday (`1`, the default).

::example{name="calendar/limits-and-locale"}

A date picker grid. Dates are ISO strings. Arrows move by day and week, PageUp/PageDown by month, Home/End to the week's ends, Enter or Space picks; picking the selected day again in single mode clears it. In range mode the first pick starts a range and the second ends it. Today is marked with `aria-current="date"`. Left and right arrows follow right-to-left text.

## Import

:::frameworks

**React**

```ts
import { Calendar } from "@butterui/react";
```

**Vue**

```ts
import { Calendar } from "@butterui/vue";
```

**Svelte**

```ts
import { Calendar } from "@butterui/svelte";
```

**Solid**

```ts
import { Calendar } from "@butterui/solid";
```

**Qwik**

```ts
import { Calendar } from "@butterui/qwik";
```

**Angular**

```ts
import { Calendar } from "@butterui/angular";
```

**Astro**

```ts
import { Calendar } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Calendar } from "@butterui/react";

export function Example() {
  return (
    <Calendar min="2026-01-01" name="date" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Calendar } from "@butterui/vue";
</script>

<template>
  <Calendar min="2026-01-01" name="date" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Calendar } from "@butterui/svelte";
</script>

<Calendar min="2026-01-01" name="date" />
```

**Solid**

```tsx
import { Calendar } from "@butterui/solid";

export function Example() {
  return (
    <Calendar min="2026-01-01" name="date" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Calendar } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Calendar min="2026-01-01" name="date" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Calendar } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Calendar],
  template: `
    <uf-calendar min="2026-01-01" name="date" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Calendar } from "@butterui/astro";
---

<Calendar min="2026-01-01" name="date" />
```

:::

## Range code

:::frameworks

**React**

```tsx
import { Calendar } from "@butterui/react";

export function Example() {
  return (
    <Calendar mode="range" months={2} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Calendar } from "@butterui/vue";
</script>

<template>
  <Calendar mode="range" :months="2" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Calendar } from "@butterui/svelte";
</script>

<Calendar mode="range" months={2} />
```

**Solid**

```tsx
import { Calendar } from "@butterui/solid";

export function Example() {
  return (
    <Calendar mode="range" months={2} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Calendar } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Calendar mode="range" months={2} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Calendar } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Calendar],
  template: `
    <uf-calendar mode="range" [months]="2" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Calendar } from "@butterui/astro";
---

<Calendar mode="range" months={2} />
```

:::

## Limits and locale code

:::frameworks

**React**

```tsx
import { Calendar } from "@butterui/react";

export function Example() {
  return (
    <Calendar min="2026-12-05" max="2027-01-20" locale="fr-FR" weekStartsOn={1} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Calendar } from "@butterui/vue";
</script>

<template>
  <Calendar min="2026-12-05" max="2027-01-20" locale="fr-FR" :weekStartsOn="1" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Calendar } from "@butterui/svelte";
</script>

<Calendar min="2026-12-05" max="2027-01-20" locale="fr-FR" weekStartsOn={1} />
```

**Solid**

```tsx
import { Calendar } from "@butterui/solid";

export function Example() {
  return (
    <Calendar min="2026-12-05" max="2027-01-20" locale="fr-FR" weekStartsOn={1} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Calendar } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Calendar min="2026-12-05" max="2027-01-20" locale="fr-FR" weekStartsOn={1} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Calendar } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Calendar],
  template: `
    <uf-calendar min="2026-12-05" max="2027-01-20" locale="fr-FR" [weekStartsOn]="1" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Calendar } from "@butterui/astro";
---

<Calendar min="2026-12-05" max="2027-01-20" locale="fr-FR" weekStartsOn={1} />
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-mode`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="calendar"][data-mode="range"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `"single" \| "range"` | `"single"` | "single" selects one date (the `value` model), "range" a pair (the `from` model, the `to` model). |
| `months` | `number` | `1` | Number of months shown side by side (stacked on small screens) |
| `min` | `string` | — | Earliest/latest selectable date, ISO format YYYY-MM-DD |
| `max` | `string` | — | Latest selectable date, ISO format YYYY-MM-DD |
| `weekStartsOn` | `0 \| 1` | `1` | First day of the week: 0 = Sunday, 1 = Monday |
| `locale` | `string` | `"en-US"` | Locale for month and day names. |
| `name` | `string` | — | Form field name. Single mode renders one hidden input; range mode renders `<name>-from` and `<name>-to`. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The picked date in `single` mode, as `YYYY-MM-DD`; empty when unset. |
| `from` | `string` | `onFromChange` | The first day of the range, as `YYYY-MM-DD`; empty when unset. |
| `to` | `string` | `onToChange` | The last day of the range, as `YYYY-MM-DD`; empty when unset. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"calendar"` | Names the part, on its root element. |
| `data-mode` | `"single" \| "range"` | The `mode` prop. |

Angular selector: `<uf-calendar>`
