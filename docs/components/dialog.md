---
title: Dialog
description: "A modal window over the page, for focused tasks like editing or confirming."
---

::example{name="dialog/usage"}

A modal dialog. It owns the open state (the `open` model), and handles its parts' events here: a DialogTrigger opens it, a DialogClose and the overlay close it, Escape closes it, and Tab stays inside the content while it's open (its focus guards). Focus moves into the content on open and back to where it was on close, and the page doesn't scroll under it.

## Import

:::frameworks

**React**

```ts
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Field, FieldLabel, Input } from "@butterui/react";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger><Button variant="outline">Edit profile</Button></DialogTrigger>
      <DialogOverlay />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile, then save.</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input id="name" name="name" />
        </Field>
        <DialogFooter>
          <DialogClose><Button variant="outline">Cancel</Button></DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Field, FieldLabel, Input } from "@butterui/vue";
</script>

<template>
  <Dialog>
    <DialogTrigger><Button variant="outline">Edit profile</Button></DialogTrigger>
    <DialogOverlay />
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>Make changes to your profile, then save.</DialogDescription>
      </DialogHeader>
      <Field>
        <FieldLabel for="name">Name</FieldLabel>
        <Input id="name" name="name" />
      </Field>
      <DialogFooter>
        <DialogClose><Button variant="outline">Cancel</Button></DialogClose>
        <Button>Save</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Field, FieldLabel, Input } from "@butterui/svelte";
</script>

<Dialog>
  <DialogTrigger><Button variant="outline">Edit profile</Button></DialogTrigger>
  <DialogOverlay />
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>Make changes to your profile, then save.</DialogDescription>
    </DialogHeader>
    <Field>
      <FieldLabel for="name">Name</FieldLabel>
      <Input id="name" name="name" />
    </Field>
    <DialogFooter>
      <DialogClose><Button variant="outline">Cancel</Button></DialogClose>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

**Solid**

```tsx
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Field, FieldLabel, Input } from "@butterui/solid";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger><Button variant="outline">Edit profile</Button></DialogTrigger>
      <DialogOverlay />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile, then save.</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel for="name">Name</FieldLabel>
          <Input id="name" name="name" />
        </Field>
        <DialogFooter>
          <DialogClose><Button variant="outline">Cancel</Button></DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Field, FieldLabel, Input } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Dialog>
      <DialogTrigger><Button variant="outline">Edit profile</Button></DialogTrigger>
      <DialogOverlay />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile, then save.</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel for="name">Name</FieldLabel>
          <Input id="name" name="name" />
        </Field>
        <DialogFooter>
          <DialogClose><Button variant="outline">Cancel</Button></DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Field, FieldLabel, Input } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Field, FieldLabel, Input],
  template: `
    <uf-dialog>
      <uf-dialog-trigger>
        <uf-button variant="outline">Edit profile</uf-button>
      </uf-dialog-trigger>
      <uf-dialog-overlay />
      <uf-dialog-content>
        <uf-dialog-header>
          <uf-dialog-title>Edit profile</uf-dialog-title>
          <uf-dialog-description>Make changes to your profile, then save.</uf-dialog-description>
        </uf-dialog-header>
        <uf-field>
          <uf-field-label [ufAttributes]="{ 'for': 'name' }">Name</uf-field-label>
          <uf-input name="name" [ufAttributes]="{ 'id': 'name' }" />
        </uf-field>
        <uf-dialog-footer>
          <uf-dialog-close><uf-button variant="outline">Cancel</uf-button></uf-dialog-close>
          <uf-button>Save</uf-button>
        </uf-dialog-footer>
      </uf-dialog-content>
    </uf-dialog>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Field, FieldLabel, Input } from "@butterui/astro";
---

<Dialog>
  <DialogTrigger><Button variant="outline">Edit profile</Button></DialogTrigger>
  <DialogOverlay />
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>Make changes to your profile, then save.</DialogDescription>
    </DialogHeader>
    <Field>
      <FieldLabel for="name">Name</FieldLabel>
      <Input id="name" name="name" />
    </Field>
    <DialogFooter>
      <DialogClose><Button variant="outline">Cancel</Button></DialogClose>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Dialog

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

Angular selector: `<uf-dialog>`

### DialogClose

Angular selector: `<uf-dialog-close>`

### DialogContent

Angular selector: `<uf-dialog-content>`

### DialogDescription

Angular selector: `<uf-dialog-description>`

### DialogFooter

Angular selector: `<uf-dialog-footer>`

### DialogHeader

Angular selector: `<uf-dialog-header>`

### DialogOverlay

Takes no children.

Angular selector: `<uf-dialog-overlay>`

### DialogTitle

Angular selector: `<uf-dialog-title>`

### DialogTrigger

Angular selector: `<uf-dialog-trigger>`
