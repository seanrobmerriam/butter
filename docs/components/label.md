---
title: Label
description: "An accessible label for a form control."
---

## Usage

Set `for` to the control's `id`, so clicking the label focuses the control and screen readers announce the label with it.

::example{name="label/usage"}

## Required

`required` adds a red star after the text, hidden from screen readers. It doesn't make the field required: set `required` on the control too, which screen readers announce.

::example{name="label/required"}

## Disabled

The label dims when the control it labels is disabled, whether that control comes right after the label or sits inside it.

::example{name="label/disabled"}

## Import

:::frameworks

**React**

```ts
import { Label } from "@butterui/react";
```

**Vue**

```ts
import { Label } from "@butterui/vue";
```

**Svelte**

```ts
import { Label } from "@butterui/svelte";
```

**Solid**

```ts
import { Label } from "@butterui/solid";
```

**Qwik**

```ts
import { Label } from "@butterui/qwik";
```

**Angular**

```ts
import { Label } from "@butterui/angular";
```

**Astro**

```ts
import { Label } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Input, Label } from "@butterui/react";

export function Example() {
  return (
    <>
      <Label htmlFor="company">Company</Label>
      <Input id="company" name="company" />
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Input, Label } from "@butterui/vue";
</script>

<template>
  <Label for="company">Company</Label>
  <Input id="company" name="company" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Input, Label } from "@butterui/svelte";
</script>

<Label for="company">Company</Label>
<Input id="company" name="company" />
```

**Solid**

```tsx
import { Input, Label } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Label for="company">Company</Label>
      <Input id="company" name="company" />
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Input, Label } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Label for="company">Company</Label>
      <Input id="company" name="company" />
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Input, Label } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Input, Label],
  template: `
    <uf-label [ufAttributes]="{ 'for': 'company' }">Company</uf-label>
    <uf-input name="company" [ufAttributes]="{ 'id': 'company' }" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Input, Label } from "@butterui/astro";
---

<Label for="company">Company</Label>
<Input id="company" name="company" />
```

:::

## Required code

:::frameworks

**React**

```tsx
import { Input, Label } from "@butterui/react";

export function Example() {
  return (
    <>
      <Label htmlFor="email" required>Email</Label>
      <Input id="email" name="email" type="email" required />
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Input, Label } from "@butterui/vue";
</script>

<template>
  <Label for="email" required>Email</Label>
  <Input id="email" name="email" type="email" required />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Input, Label } from "@butterui/svelte";
</script>

<Label for="email" required>Email</Label>
<Input id="email" name="email" type="email" required />
```

**Solid**

```tsx
import { Input, Label } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Label for="email" required>Email</Label>
      <Input id="email" name="email" type="email" required />
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Input, Label } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Label for="email" required>Email</Label>
      <Input id="email" name="email" type="email" required />
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Input, Label } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Input, Label],
  template: `
    <uf-label [required]="true" [ufAttributes]="{ 'for': 'email' }">Email</uf-label>
    <uf-input
      name="email"
      type="email"
      [required]="true"
      [ufAttributes]="{ 'id': 'email' }"
    />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Input, Label } from "@butterui/astro";
---

<Label for="email" required>Email</Label>
<Input id="email" name="email" type="email" required />
```

:::

## Disabled code

:::frameworks

**React**

```tsx
import { Input, Label } from "@butterui/react";

export function Example() {
  return (
    <>
      <Label htmlFor="username">Username</Label>
      <Input id="username" name="username" disabled />
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Input, Label } from "@butterui/vue";
</script>

<template>
  <Label for="username">Username</Label>
  <Input id="username" name="username" disabled />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Input, Label } from "@butterui/svelte";
</script>

<Label for="username">Username</Label>
<Input id="username" name="username" disabled />
```

**Solid**

```tsx
import { Input, Label } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Label for="username">Username</Label>
      <Input id="username" name="username" disabled />
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Input, Label } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Label for="username">Username</Label>
      <Input id="username" name="username" disabled />
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Input, Label } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Input, Label],
  template: `
    <uf-label [ufAttributes]="{ 'for': 'username' }">Username</uf-label>
    <uf-input
      name="username"
      [disabled]="true"
      [ufAttributes]="{ 'id': 'username' }"
    />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Input, Label } from "@butterui/astro";
---

<Label for="username">Username</Label>
<Input id="username" name="username" disabled />
```

:::

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="label"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `required` | `boolean` | `false` | Shows a required marker after the text. Mark the control itself `required` too. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"label"` | Names the part, on its root element. |

Angular selector: `<uf-label>`
