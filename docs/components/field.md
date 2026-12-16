---
title: Field
description: "Lays out a form control with its label, description and error message."
---

Set `invalid` on a Field to show its `FieldError` and mark the control invalid.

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
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="email" required>Email</FieldLabel>
        <Input id="email" type="email" name="email" />
        <FieldDescription>We never share your email.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel htmlFor="username">Username</FieldLabel>
        <Input id="username" name="username" />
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
  <FieldGroup>
    <Field>
      <FieldLabel for="email" required>Email</FieldLabel>
      <Input id="email" type="email" name="email" />
      <FieldDescription>We never share your email.</FieldDescription>
    </Field>
    <Field invalid>
      <FieldLabel for="username">Username</FieldLabel>
      <Input id="username" name="username" />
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

<FieldGroup>
  <Field>
    <FieldLabel for="email" required>Email</FieldLabel>
    <Input id="email" type="email" name="email" />
    <FieldDescription>We never share your email.</FieldDescription>
  </Field>
  <Field invalid>
    <FieldLabel for="username">Username</FieldLabel>
    <Input id="username" name="username" />
    <FieldError>That username is taken.</FieldError>
  </Field>
</FieldGroup>
```

**Solid**

```tsx
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@butterui/solid";

export function Example() {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel for="email" required>Email</FieldLabel>
        <Input id="email" type="email" name="email" />
        <FieldDescription>We never share your email.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel for="username">Username</FieldLabel>
        <Input id="username" name="username" />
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
    <FieldGroup>
      <Field>
        <FieldLabel for="email" required>Email</FieldLabel>
        <Input id="email" type="email" name="email" />
        <FieldDescription>We never share your email.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel for="username">Username</FieldLabel>
        <Input id="username" name="username" />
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
    <uf-field-group>
      <uf-field>
        <uf-field-label [required]="true" [ufAttributes]="{ 'for': 'email' }">
          Email
        </uf-field-label>
        <uf-input type="email" name="email" [ufAttributes]="{ 'id': 'email' }" />
        <uf-field-description>We never share your email.</uf-field-description>
      </uf-field>
      <uf-field [invalid]="true">
        <uf-field-label [ufAttributes]="{ 'for': 'username' }">Username</uf-field-label>
        <uf-input name="username" [ufAttributes]="{ 'id': 'username' }" />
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

<FieldGroup>
  <Field>
    <FieldLabel for="email" required>Email</FieldLabel>
    <Input id="email" type="email" name="email" />
    <FieldDescription>We never share your email.</FieldDescription>
  </Field>
  <Field invalid>
    <FieldLabel for="username">Username</FieldLabel>
    <Input id="username" name="username" />
    <FieldError>That username is taken.</FieldError>
  </Field>
</FieldGroup>
```

:::

## API reference

### Field

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `invalid` | `boolean` | `false` | Marks the field invalid: sets aria-invalid on the control and shows FieldError. |

Angular selector: `<uf-field>`

### FieldDescription

Angular selector: `<uf-field-description>`

### FieldError

Angular selector: `<uf-field-error>`

### FieldGroup

Angular selector: `<uf-field-group>`

### FieldLabel

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `required` | `boolean` | `false` | Shows a required marker after the text. |

Angular selector: `<uf-field-label>`
