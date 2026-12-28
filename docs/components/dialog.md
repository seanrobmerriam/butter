---
title: Dialog
description: "A modal window over the page, for focused tasks like editing or confirming."
---

## Usage

DialogTrigger is a button styled like Button (`variant` defaults to `outline`; `size` takes Button's sizes), so put text or an icon in it rather than another Button. Opening the dialog moves focus to its first control and keeps Tab inside; Escape, the overlay, the X button or anything in a DialogClose closes it and returns focus to the trigger. DialogTitle names the dialog and DialogDescription describes it.

::example{name="dialog/usage"}

## Long content

The dialog never grows past the screen: longer content scrolls inside it. `showClose: false` hides the X button when the footer already has a way out, and `closeLabel` renames it for other languages.

::example{name="dialog/long-content"}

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

## Usage code

:::frameworks

**React**

```tsx
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Field, FieldLabel, Input } from "@butterui/react";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger>Edit profile</DialogTrigger>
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
          <DialogClose><Button>Save</Button></DialogClose>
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
    <DialogTrigger>Edit profile</DialogTrigger>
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
        <DialogClose><Button>Save</Button></DialogClose>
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
  <DialogTrigger>Edit profile</DialogTrigger>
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
      <DialogClose><Button>Save</Button></DialogClose>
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
      <DialogTrigger>Edit profile</DialogTrigger>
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
          <DialogClose><Button>Save</Button></DialogClose>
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
      <DialogTrigger>Edit profile</DialogTrigger>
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
          <DialogClose><Button>Save</Button></DialogClose>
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
      <uf-dialog-trigger>Edit profile</uf-dialog-trigger>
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
          <uf-dialog-close><uf-button>Save</uf-button></uf-dialog-close>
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
  <DialogTrigger>Edit profile</DialogTrigger>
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
      <DialogClose><Button>Save</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

:::

## Long content code

:::frameworks

**React**

```tsx
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/react";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger variant="ghost">Read the terms</DialogTrigger>
      <DialogOverlay />
      <DialogContent showClose={false}>
        <DialogHeader>
          <DialogTitle>Terms of service</DialogTitle>
          <DialogDescription>Please read these before you continue.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 text-sm">
          <p>
            These terms cover your use of the service, including any content you upload, share or create while using it. By creating an account you agree to them.
          </p>
          <p>
            You keep the rights to your content. You give us permission to store, copy and show it only as needed to run the service for you.
          </p>
          <p>
            We may change these terms. When we do, we will tell you before the change takes effect, and you can close your account if you don't agree.
          </p>
          <p>
            The service is provided as is. We work to keep it available and secure, but we can't promise it will always be free of errors or interruptions.
          </p>
          <p>
            Either of us can end this agreement at any time. When you close your account, we delete your content within 30 days, apart from what the law requires us to keep.
          </p>
        </div>
        <DialogFooter>
          <DialogClose><Button variant="outline">Decline</Button></DialogClose>
          <DialogClose><Button>Accept</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/vue";
</script>

<template>
  <Dialog>
    <DialogTrigger variant="ghost">Read the terms</DialogTrigger>
    <DialogOverlay />
    <DialogContent :showClose="false">
      <DialogHeader>
        <DialogTitle>Terms of service</DialogTitle>
        <DialogDescription>Please read these before you continue.</DialogDescription>
      </DialogHeader>
      <div class="space-y-3 text-sm">
        <p>
          These terms cover your use of the service, including any content you upload, share or create while using it. By creating an account you agree to them.
        </p>
        <p>
          You keep the rights to your content. You give us permission to store, copy and show it only as needed to run the service for you.
        </p>
        <p>
          We may change these terms. When we do, we will tell you before the change takes effect, and you can close your account if you don't agree.
        </p>
        <p>
          The service is provided as is. We work to keep it available and secure, but we can't promise it will always be free of errors or interruptions.
        </p>
        <p>
          Either of us can end this agreement at any time. When you close your account, we delete your content within 30 days, apart from what the law requires us to keep.
        </p>
      </div>
      <DialogFooter>
        <DialogClose><Button variant="outline">Decline</Button></DialogClose>
        <DialogClose><Button>Accept</Button></DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/svelte";
</script>

<Dialog>
  <DialogTrigger variant="ghost">Read the terms</DialogTrigger>
  <DialogOverlay />
  <DialogContent showClose={false}>
    <DialogHeader>
      <DialogTitle>Terms of service</DialogTitle>
      <DialogDescription>Please read these before you continue.</DialogDescription>
    </DialogHeader>
    <div class="space-y-3 text-sm">
      <p>
        These terms cover your use of the service, including any content you upload, share or create while using it. By creating an account you agree to them.
      </p>
      <p>
        You keep the rights to your content. You give us permission to store, copy and show it only as needed to run the service for you.
      </p>
      <p>
        We may change these terms. When we do, we will tell you before the change takes effect, and you can close your account if you don't agree.
      </p>
      <p>
        The service is provided as is. We work to keep it available and secure, but we can't promise it will always be free of errors or interruptions.
      </p>
      <p>
        Either of us can end this agreement at any time. When you close your account, we delete your content within 30 days, apart from what the law requires us to keep.
      </p>
    </div>
    <DialogFooter>
      <DialogClose><Button variant="outline">Decline</Button></DialogClose>
      <DialogClose><Button>Accept</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

**Solid**

```tsx
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger variant="ghost">Read the terms</DialogTrigger>
      <DialogOverlay />
      <DialogContent showClose={false}>
        <DialogHeader>
          <DialogTitle>Terms of service</DialogTitle>
          <DialogDescription>Please read these before you continue.</DialogDescription>
        </DialogHeader>
        <div class="space-y-3 text-sm">
          <p>
            These terms cover your use of the service, including any content you upload, share or create while using it. By creating an account you agree to them.
          </p>
          <p>
            You keep the rights to your content. You give us permission to store, copy and show it only as needed to run the service for you.
          </p>
          <p>
            We may change these terms. When we do, we will tell you before the change takes effect, and you can close your account if you don't agree.
          </p>
          <p>
            The service is provided as is. We work to keep it available and secure, but we can't promise it will always be free of errors or interruptions.
          </p>
          <p>
            Either of us can end this agreement at any time. When you close your account, we delete your content within 30 days, apart from what the law requires us to keep.
          </p>
        </div>
        <DialogFooter>
          <DialogClose><Button variant="outline">Decline</Button></DialogClose>
          <DialogClose><Button>Accept</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Dialog>
      <DialogTrigger variant="ghost">Read the terms</DialogTrigger>
      <DialogOverlay />
      <DialogContent showClose={false}>
        <DialogHeader>
          <DialogTitle>Terms of service</DialogTitle>
          <DialogDescription>Please read these before you continue.</DialogDescription>
        </DialogHeader>
        <div class="space-y-3 text-sm">
          <p>
            These terms cover your use of the service, including any content you upload, share or create while using it. By creating an account you agree to them.
          </p>
          <p>
            You keep the rights to your content. You give us permission to store, copy and show it only as needed to run the service for you.
          </p>
          <p>
            We may change these terms. When we do, we will tell you before the change takes effect, and you can close your account if you don't agree.
          </p>
          <p>
            The service is provided as is. We work to keep it available and secure, but we can't promise it will always be free of errors or interruptions.
          </p>
          <p>
            Either of us can end this agreement at any time. When you close your account, we delete your content within 30 days, apart from what the law requires us to keep.
          </p>
        </div>
        <DialogFooter>
          <DialogClose><Button variant="outline">Decline</Button></DialogClose>
          <DialogClose><Button>Accept</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger],
  template: `
    <uf-dialog>
      <uf-dialog-trigger variant="ghost">Read the terms</uf-dialog-trigger>
      <uf-dialog-overlay />
      <uf-dialog-content [showClose]="false">
        <uf-dialog-header>
          <uf-dialog-title>Terms of service</uf-dialog-title>
          <uf-dialog-description>Please read these before you continue.</uf-dialog-description>
        </uf-dialog-header>
        <div class="space-y-3 text-sm">
          <p>
            These terms cover your use of the service, including any content you upload, share or create while using it. By creating an account you agree to them.
          </p>
          <p>
            You keep the rights to your content. You give us permission to store, copy and show it only as needed to run the service for you.
          </p>
          <p>
            We may change these terms. When we do, we will tell you before the change takes effect, and you can close your account if you don't agree.
          </p>
          <p>
            The service is provided as is. We work to keep it available and secure, but we can't promise it will always be free of errors or interruptions.
          </p>
          <p>
            Either of us can end this agreement at any time. When you close your account, we delete your content within 30 days, apart from what the law requires us to keep.
          </p>
        </div>
        <uf-dialog-footer>
          <uf-dialog-close><uf-button variant="outline">Decline</uf-button></uf-dialog-close>
          <uf-dialog-close><uf-button>Accept</uf-button></uf-dialog-close>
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
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/astro";
---

<Dialog>
  <DialogTrigger variant="ghost">Read the terms</DialogTrigger>
  <DialogOverlay />
  <DialogContent showClose={false}>
    <DialogHeader>
      <DialogTitle>Terms of service</DialogTitle>
      <DialogDescription>Please read these before you continue.</DialogDescription>
    </DialogHeader>
    <div class="space-y-3 text-sm">
      <p>
        These terms cover your use of the service, including any content you upload, share or create while using it. By creating an account you agree to them.
      </p>
      <p>
        You keep the rights to your content. You give us permission to store, copy and show it only as needed to run the service for you.
      </p>
      <p>
        We may change these terms. When we do, we will tell you before the change takes effect, and you can close your account if you don't agree.
      </p>
      <p>
        The service is provided as is. We work to keep it available and secure, but we can't promise it will always be free of errors or interruptions.
      </p>
      <p>
        Either of us can end this agreement at any time. When you close your account, we delete your content within 30 days, apart from what the law requires us to keep.
      </p>
    </div>
    <DialogFooter>
      <DialogClose><Button variant="outline">Decline</Button></DialogClose>
      <DialogClose><Button>Accept</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

:::

`defaultOpen` opens the dialog on first render when `v-model:open` isn't bound. In Astro, the Dialog root dispatches an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-variant`, `data-size` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="dialog"][data-state="open"] {
  /* your styles */
}
```

## API reference

### Dialog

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
| `data-slot` | `"dialog"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the dialog is open. |

Angular selector: `<uf-dialog>`

### DialogClose

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dialog-close"` | Names the part, on its root element. |

Angular selector: `<uf-dialog-close>`

### DialogContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showClose` | `boolean` | `true` | Shows the X button in the top corner. |
| `closeLabel` | `string` | `"Close"` | The X button's accessible name. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dialog-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the Dialog is open. |

Inside it:

- `[data-slot="dialog-close-button"]`: The close button in the corner.

Angular selector: `<uf-dialog-content>`

### DialogDescription

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dialog-description"` | Names the part, on its root element. |

Angular selector: `<uf-dialog-description>`

### DialogFooter

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dialog-footer"` | Names the part, on its root element. |

Angular selector: `<uf-dialog-footer>`

### DialogHeader

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dialog-header"` | Names the part, on its root element. |

Angular selector: `<uf-dialog-header>`

### DialogOverlay

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dialog-overlay"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the Dialog is open. |

Angular selector: `<uf-dialog-overlay>`

### DialogTitle

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dialog-title"` | Names the part, on its root element. |

Angular selector: `<uf-dialog-title>`

### DialogTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"outline"` | Button's variants (default: outline). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Button's sizes: xs, sm, default, lg or xl. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dialog-trigger"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the Dialog is open. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-dialog-trigger>`
