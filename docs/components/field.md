---
title: Field
description: "Lays out a form control with its label, description and error message."
---

A Field links its control to its label, description and error, so there are no ids to write. Set `invalid` on it to show its `FieldError`, colour the label, and mark the control `aria-invalid`.

::example{name="field/usage"}

## Import

:::frameworks

**React**

```ts
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@butterui/react";
```

**Vue**

```ts
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@butterui/vue";
```

**Svelte**

```ts
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@butterui/svelte";
```

**Solid**

```ts
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@butterui/solid";
```

**Qwik**

```ts
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@butterui/qwik";
```

**Angular**

```ts
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@butterui/angular";
```

**Astro**

```ts
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@butterui/react";

export function Example() {
  return (
    <FieldGroup className="w-full max-w-sm">
      <Field>
        <FieldLabel required>Email</FieldLabel>
        <Input type="email" name="email" required />
        <FieldDescription>We never share your email.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>Username</FieldLabel>
        <Input name="username" />
        <FieldError>That username is taken.</FieldError>
      </Field>
    </FieldGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@butterui/vue";
</script>

<template>
  <FieldGroup class="w-full max-w-sm">
    <Field>
      <FieldLabel required>Email</FieldLabel>
      <Input type="email" name="email" required />
      <FieldDescription>We never share your email.</FieldDescription>
    </Field>
    <Field invalid>
      <FieldLabel>Username</FieldLabel>
      <Input name="username" />
      <FieldError>That username is taken.</FieldError>
    </Field>
  </FieldGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@butterui/svelte";
</script>

<FieldGroup class="w-full max-w-sm">
  <Field>
    <FieldLabel required>Email</FieldLabel>
    <Input type="email" name="email" required />
    <FieldDescription>We never share your email.</FieldDescription>
  </Field>
  <Field invalid>
    <FieldLabel>Username</FieldLabel>
    <Input name="username" />
    <FieldError>That username is taken.</FieldError>
  </Field>
</FieldGroup>
```

**Solid**

```tsx
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@butterui/solid";

export function Example() {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <FieldLabel required>Email</FieldLabel>
        <Input type="email" name="email" required />
        <FieldDescription>We never share your email.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>Username</FieldLabel>
        <Input name="username" />
        <FieldError>That username is taken.</FieldError>
      </Field>
    </FieldGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <FieldGroup class="w-full max-w-sm">
      <Field>
        <FieldLabel required>Email</FieldLabel>
        <Input type="email" name="email" required />
        <FieldDescription>We never share your email.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>Username</FieldLabel>
        <Input name="username" />
        <FieldError>That username is taken.</FieldError>
      </Field>
    </FieldGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input],
  template: `
    <uf-field-group class="w-full max-w-sm">
      <uf-field>
        <uf-field-label [required]="true">Email</uf-field-label>
        <uf-input type="email" name="email" [required]="true" />
        <uf-field-description>We never share your email.</uf-field-description>
      </uf-field>
      <uf-field [invalid]="true">
        <uf-field-label>Username</uf-field-label>
        <uf-input name="username" />
        <uf-field-error>That username is taken.</uf-field-error>
      </uf-field>
    </uf-field-group>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@butterui/astro";
---

<FieldGroup class="w-full max-w-sm">
  <Field>
    <FieldLabel required>Email</FieldLabel>
    <Input type="email" name="email" required />
    <FieldDescription>We never share your email.</FieldDescription>
  </Field>
  <Field invalid>
    <FieldLabel>Username</FieldLabel>
    <Input name="username" />
    <FieldError>That username is taken.</FieldError>
  </Field>
</FieldGroup>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-invalid`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="field"][data-invalid] {
  /* your styles */
}
```

## API reference

### Field

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `invalid` | `boolean` | `false` | Marks the field invalid: sets aria-invalid on the control, colours the label and shows FieldError. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"field"` | Names the part, on its root element. |
| `data-invalid` | present or absent | Present when `invalid` is true. |

Angular selector: `<uf-field>`

### FieldDescription

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"field-description"` | Names the part, on its root element. |

Angular selector: `<uf-field-description>`

### FieldError

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"field-error"` | Names the part, on its root element. |

Angular selector: `<uf-field-error>`

### FieldGroup

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"field-group"` | Names the part, on its root element. |

Angular selector: `<uf-field-group>`

### FieldLabel

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `required` | `boolean` | `false` | Shows a required marker after the text. It is hidden from screen readers: mark the control itself `required`. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"field-label"` | Names the part, on its root element. |

Angular selector: `<uf-field-label>`
