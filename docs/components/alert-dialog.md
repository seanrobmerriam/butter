---
title: Alert Dialog
description: "A modal dialog that interrupts the user with an important decision and waits for a response."
---

AlertDialogTrigger is a button styled like Button (`variant` and `size`), so put text in it rather than another Button. Opening the dialog focuses AlertDialogCancel, the safe choice, and keeps Tab inside. Only AlertDialogAction, AlertDialogCancel or Escape closes it; a click outside doesn't, so the choice is deliberate. Act on the choice with the action's click handler.

::example{name="alert-dialog/usage"}

A modal alert dialog. It owns the open state (the `open` model), and handles its parts' events here: an AlertDialogTrigger opens it, and an AlertDialogAction, AlertDialogCancel or Escape closes it. A click outside doesn't, so the choice is deliberate. Tab stays inside the content while it's open (its focus guards). Focus moves to AlertDialogCancel (the safe choice) on open, or the first control without one, and back to where it was on close. The page doesn't scroll under it.

## Import

:::frameworks

**React**

```ts
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/react";
```

**Vue**

```ts
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/react";

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger variant="destructive">Delete account</AlertDialogTrigger>
      <AlertDialogOverlay />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes your account and all of its data.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/vue";
</script>

<template>
  <AlertDialog>
    <AlertDialogTrigger variant="destructive">Delete account</AlertDialogTrigger>
    <AlertDialogOverlay />
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
        <AlertDialogDescription>
          This permanently deletes your account and all of its data.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/svelte";
</script>

<AlertDialog>
  <AlertDialogTrigger variant="destructive">Delete account</AlertDialogTrigger>
  <AlertDialogOverlay />
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This permanently deletes your account and all of its data.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

**Solid**

```tsx
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/solid";

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger variant="destructive">Delete account</AlertDialogTrigger>
      <AlertDialogOverlay />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes your account and all of its data.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <AlertDialog>
      <AlertDialogTrigger variant="destructive">Delete account</AlertDialogTrigger>
      <AlertDialogOverlay />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes your account and all of its data.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger],
  template: `
    <uf-alert-dialog>
      <uf-alert-dialog-trigger variant="destructive">Delete account</uf-alert-dialog-trigger>
      <uf-alert-dialog-overlay />
      <uf-alert-dialog-content>
        <uf-alert-dialog-header>
          <uf-alert-dialog-title>Are you absolutely sure?</uf-alert-dialog-title>
          <uf-alert-dialog-description>
            This permanently deletes your account and all of its data.
          </uf-alert-dialog-description>
        </uf-alert-dialog-header>
        <uf-alert-dialog-footer>
          <uf-alert-dialog-cancel>Cancel</uf-alert-dialog-cancel>
          <uf-alert-dialog-action variant="destructive">Delete</uf-alert-dialog-action>
        </uf-alert-dialog-footer>
      </uf-alert-dialog-content>
    </uf-alert-dialog>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogTitle, AlertDialogTrigger } from "@butterui/astro";
---

<AlertDialog>
  <AlertDialogTrigger variant="destructive">Delete account</AlertDialogTrigger>
  <AlertDialogOverlay />
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This permanently deletes your account and all of its data.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

:::

AlertDialogAction and AlertDialogCancel take Button's `variant` and `size` too (`default` and `outline` by default). `defaultOpen` opens the dialog on first render when `v-model:open` isn't bound. In Astro, the AlertDialog root dispatches an `openchange` DOM event with `{ open }` in its `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-variant`, `data-size` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="alert-dialog"][data-state="open"] {
  /* your styles */
}
```

## API reference

### AlertDialog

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
| `data-slot` | `"alert-dialog"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the dialog is open. |

Angular selector: `<uf-alert-dialog>`

### AlertDialogAction

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"default"` | Button's variants; `destructive` for a choice that deletes or can't be undone. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Button's sizes: xs, sm, default, lg or xl. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-dialog-action"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-alert-dialog-action>`

### AlertDialogCancel

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"outline"` | Button's variants (default: outline). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Button's sizes: xs, sm, default, lg or xl. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-dialog-cancel"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-alert-dialog-cancel>`

### AlertDialogContent

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-dialog-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the dialog is open. |

Angular selector: `<uf-alert-dialog-content>`

### AlertDialogDescription

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-dialog-description"` | Names the part, on its root element. |

Angular selector: `<uf-alert-dialog-description>`

### AlertDialogFooter

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-dialog-footer"` | Names the part, on its root element. |

Angular selector: `<uf-alert-dialog-footer>`

### AlertDialogHeader

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-dialog-header"` | Names the part, on its root element. |

Angular selector: `<uf-alert-dialog-header>`

### AlertDialogOverlay

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-dialog-overlay"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the dialog is open. |

Angular selector: `<uf-alert-dialog-overlay>`

### AlertDialogTitle

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-dialog-title"` | Names the part, on its root element. |

Angular selector: `<uf-alert-dialog-title>`

### AlertDialogTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"outline"` | Button's variants (default: outline). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Button's sizes: xs, sm, default, lg or xl. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-dialog-trigger"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the dialog is open. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-alert-dialog-trigger>`
