---
title: Suggestion
description: "Prompts to try, as a row of buttons."
---

## Usage

Put `Suggestion`s in `Suggestions`. Each is a button: send its text, or fill it into the PromptInput, in its click handler.

::example{name="suggestion/usage"}

## One line

`scroll` keeps them on one line that scrolls sideways, for a narrow space.

::example{name="suggestion/one-line"}

A prompt to try, as a pill button. Send or fill in its text with the button's click handler.

A row of Suggestions.

## Import

:::frameworks

**React**

```ts
import { Suggestion, Suggestions } from "@butterui/react";
```

**Vue**

```ts
import { Suggestion, Suggestions } from "@butterui/vue";
```

**Svelte**

```ts
import { Suggestion, Suggestions } from "@butterui/svelte";
```

**Solid**

```ts
import { Suggestion, Suggestions } from "@butterui/solid";
```

**Qwik**

```ts
import { Suggestion, Suggestions } from "@butterui/qwik";
```

**Angular**

```ts
import { Suggestion, Suggestions } from "@butterui/angular";
```

**Astro**

```ts
import { Suggestion, Suggestions } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Suggestion, Suggestions } from "@butterui/react";

export function Example() {
  return (
    <Suggestions className="max-w-md">
      <Suggestion>Plan a weekend in Lisbon</Suggestion>
      <Suggestion>Explain this error</Suggestion>
      <Suggestion>Write a haiku about rain</Suggestion>
    </Suggestions>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Suggestion, Suggestions } from "@butterui/vue";
</script>

<template>
  <Suggestions class="max-w-md">
    <Suggestion>Plan a weekend in Lisbon</Suggestion>
    <Suggestion>Explain this error</Suggestion>
    <Suggestion>Write a haiku about rain</Suggestion>
  </Suggestions>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Suggestion, Suggestions } from "@butterui/svelte";
</script>

<Suggestions class="max-w-md">
  <Suggestion>Plan a weekend in Lisbon</Suggestion>
  <Suggestion>Explain this error</Suggestion>
  <Suggestion>Write a haiku about rain</Suggestion>
</Suggestions>
```

**Solid**

```tsx
import { Suggestion, Suggestions } from "@butterui/solid";

export function Example() {
  return (
    <Suggestions class="max-w-md">
      <Suggestion>Plan a weekend in Lisbon</Suggestion>
      <Suggestion>Explain this error</Suggestion>
      <Suggestion>Write a haiku about rain</Suggestion>
    </Suggestions>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Suggestion, Suggestions } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Suggestions class="max-w-md">
      <Suggestion>Plan a weekend in Lisbon</Suggestion>
      <Suggestion>Explain this error</Suggestion>
      <Suggestion>Write a haiku about rain</Suggestion>
    </Suggestions>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Suggestion, Suggestions } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Suggestion, Suggestions],
  template: `
    <uf-suggestions class="max-w-md">
      <uf-suggestion>Plan a weekend in Lisbon</uf-suggestion>
      <uf-suggestion>Explain this error</uf-suggestion>
      <uf-suggestion>Write a haiku about rain</uf-suggestion>
    </uf-suggestions>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Suggestion, Suggestions } from "@butterui/astro";
---

<Suggestions class="max-w-md">
  <Suggestion>Plan a weekend in Lisbon</Suggestion>
  <Suggestion>Explain this error</Suggestion>
  <Suggestion>Write a haiku about rain</Suggestion>
</Suggestions>
```

:::

## One line code

:::frameworks

**React**

```tsx
import { Suggestion, Suggestions } from "@butterui/react";

export function Example() {
  return (
    <div className="w-full max-w-xs">
      <Suggestions scroll>
        <Suggestion>Plan a weekend in Lisbon</Suggestion>
        <Suggestion>Explain this error</Suggestion>
        <Suggestion>Write a haiku about rain</Suggestion>
      </Suggestions>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Suggestion, Suggestions } from "@butterui/vue";
</script>

<template>
  <div class="w-full max-w-xs">
    <Suggestions scroll>
      <Suggestion>Plan a weekend in Lisbon</Suggestion>
      <Suggestion>Explain this error</Suggestion>
      <Suggestion>Write a haiku about rain</Suggestion>
    </Suggestions>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Suggestion, Suggestions } from "@butterui/svelte";
</script>

<div class="w-full max-w-xs">
  <Suggestions scroll>
    <Suggestion>Plan a weekend in Lisbon</Suggestion>
    <Suggestion>Explain this error</Suggestion>
    <Suggestion>Write a haiku about rain</Suggestion>
  </Suggestions>
</div>
```

**Solid**

```tsx
import { Suggestion, Suggestions } from "@butterui/solid";

export function Example() {
  return (
    <div class="w-full max-w-xs">
      <Suggestions scroll>
        <Suggestion>Plan a weekend in Lisbon</Suggestion>
        <Suggestion>Explain this error</Suggestion>
        <Suggestion>Write a haiku about rain</Suggestion>
      </Suggestions>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Suggestion, Suggestions } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="w-full max-w-xs">
      <Suggestions scroll>
        <Suggestion>Plan a weekend in Lisbon</Suggestion>
        <Suggestion>Explain this error</Suggestion>
        <Suggestion>Write a haiku about rain</Suggestion>
      </Suggestions>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Suggestion, Suggestions } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Suggestion, Suggestions],
  template: `
    <div class="w-full max-w-xs">
      <uf-suggestions [scroll]="true">
        <uf-suggestion>Plan a weekend in Lisbon</uf-suggestion>
        <uf-suggestion>Explain this error</uf-suggestion>
        <uf-suggestion>Write a haiku about rain</uf-suggestion>
      </uf-suggestions>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Suggestion, Suggestions } from "@butterui/astro";
---

<div class="w-full max-w-xs">
  <Suggestions scroll>
    <Suggestion>Plan a weekend in Lisbon</Suggestion>
    <Suggestion>Explain this error</Suggestion>
    <Suggestion>Write a haiku about rain</Suggestion>
  </Suggestions>
</div>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-variant`, `data-size`, `data-disabled` and `data-scroll`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="suggestion"][data-variant="ghost"] {
  /* your styles */
}
```

## API reference

### Suggestion

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"outline"` | Button's variants (default: outline). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"sm"` | Button's sizes (default: sm). |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"suggestion"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-suggestion>`

### Suggestions

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Suggestions"` | The group's accessible name. |
| `scroll` | `boolean` | `false` | Keeps the suggestions on one line that scrolls sideways, instead of wrapping. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"suggestions"` | Names the part, on its root element. |
| `data-scroll` | present or absent | Present when `scroll` is true: the suggestions scroll in one row. |

Angular selector: `<uf-suggestions>`
