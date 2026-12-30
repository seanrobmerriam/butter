---
title: Command
description: "A searchable command menu, inline or as a dialog opened with a hotkey."
---

## Usage

::example{name="command/usage"}

## Dialog

`CommandDialog` opens on its trigger or on ⌘/Ctrl + `hotkey` (default `k`; `""` turns it off). The trigger is a button that takes Button's `variant` (default outline) and `size`. Listen to the Command's `select` event to act on a choice.

::example{name="command/dialog"}

A searchable list of commands. Typing in its CommandInput filters the CommandItems; Up and Down move the highlight, and Enter or a click picks the highlighted item, which emits the `select` event.

## Import

:::frameworks

**React**

```ts
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/react";
```

**Vue**

```ts
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/vue";
```

**Svelte**

```ts
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/svelte";
```

**Solid**

```ts
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/solid";
```

**Qwik**

```ts
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/qwik";
```

**Angular**

```ts
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/angular";
```

**Astro**

```ts
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/react";

export function Example() {
  return (
    <Command className="rounded-lg border">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem value="calendar">Calendar</CommandItem>
          <CommandItem value="search-emoji" keywords={["smiley"]}>Search emoji</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem value="profile">
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem value="billing" disabled>Billing</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/vue";
</script>

<template>
  <Command class="rounded-lg border">
    <CommandInput placeholder="Type a command or search…" />
    <CommandList>
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandGroup heading="Suggestions">
        <CommandItem value="calendar">Calendar</CommandItem>
        <CommandItem value="search-emoji" :keywords="['smiley']">Search emoji</CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Settings">
        <CommandItem value="profile">
          Profile
          <CommandShortcut>⌘P</CommandShortcut>
        </CommandItem>
        <CommandItem value="billing" disabled>Billing</CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/svelte";
</script>

<Command class="rounded-lg border">
  <CommandInput placeholder="Type a command or search…" />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem value="calendar">Calendar</CommandItem>
      <CommandItem value="search-emoji" keywords={["smiley"]}>Search emoji</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Settings">
      <CommandItem value="profile">
        Profile
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
      <CommandItem value="billing" disabled>Billing</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

**Solid**

```tsx
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/solid";

export function Example() {
  return (
    <Command class="rounded-lg border">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem value="calendar">Calendar</CommandItem>
          <CommandItem value="search-emoji" keywords={["smiley"]}>Search emoji</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem value="profile">
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem value="billing" disabled>Billing</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Command class="rounded-lg border">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem value="calendar">Calendar</CommandItem>
          <CommandItem value="search-emoji" keywords={["smiley"]}>Search emoji</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem value="profile">
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem value="billing" disabled>Billing</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut],
  template: `
    <uf-command class="rounded-lg border">
      <uf-command-input placeholder="Type a command or search…" />
      <uf-command-list>
        <uf-command-empty>No results found.</uf-command-empty>
        <uf-command-group heading="Suggestions">
          <uf-command-item value="calendar">Calendar</uf-command-item>
          <uf-command-item value="search-emoji" [keywords]="['smiley']">
            Search emoji
          </uf-command-item>
        </uf-command-group>
        <uf-command-separator />
        <uf-command-group heading="Settings">
          <uf-command-item value="profile">
            Profile
            <uf-command-shortcut>⌘P</uf-command-shortcut>
          </uf-command-item>
          <uf-command-item value="billing" [disabled]="true">Billing</uf-command-item>
        </uf-command-group>
      </uf-command-list>
    </uf-command>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@butterui/astro";
---

<Command class="rounded-lg border">
  <CommandInput placeholder="Type a command or search…" />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem value="calendar">Calendar</CommandItem>
      <CommandItem value="search-emoji" keywords={["smiley"]}>Search emoji</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Settings">
      <CommandItem value="profile">
        Profile
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
      <CommandItem value="billing" disabled>Billing</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

:::

## Dialog code

:::frameworks

**React**

```tsx
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/react";

export function Example() {
  return (
    <CommandDialog>
      <CommandDialogTrigger>
        Search…
        <Kbd>⌘K</Kbd>
      </CommandDialogTrigger>
      <CommandDialogOverlay />
      <CommandDialogContent>
        <Command>
          <CommandInput />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandItem value="docs">Documentation</CommandItem>
            <CommandItem value="changelog">Changelog</CommandItem>
          </CommandList>
        </Command>
      </CommandDialogContent>
    </CommandDialog>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/vue";
</script>

<template>
  <CommandDialog>
    <CommandDialogTrigger>
      Search…
      <Kbd>⌘K</Kbd>
    </CommandDialogTrigger>
    <CommandDialogOverlay />
    <CommandDialogContent>
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandItem value="docs">Documentation</CommandItem>
          <CommandItem value="changelog">Changelog</CommandItem>
        </CommandList>
      </Command>
    </CommandDialogContent>
  </CommandDialog>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/svelte";
</script>

<CommandDialog>
  <CommandDialogTrigger>
    Search…
    <Kbd>⌘K</Kbd>
  </CommandDialogTrigger>
  <CommandDialogOverlay />
  <CommandDialogContent>
    <Command>
      <CommandInput />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandItem value="docs">Documentation</CommandItem>
        <CommandItem value="changelog">Changelog</CommandItem>
      </CommandList>
    </Command>
  </CommandDialogContent>
</CommandDialog>
```

**Solid**

```tsx
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/solid";

export function Example() {
  return (
    <CommandDialog>
      <CommandDialogTrigger>
        Search…
        <Kbd>⌘K</Kbd>
      </CommandDialogTrigger>
      <CommandDialogOverlay />
      <CommandDialogContent>
        <Command>
          <CommandInput />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandItem value="docs">Documentation</CommandItem>
            <CommandItem value="changelog">Changelog</CommandItem>
          </CommandList>
        </Command>
      </CommandDialogContent>
    </CommandDialog>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <CommandDialog>
      <CommandDialogTrigger>
        Search…
        <Kbd>⌘K</Kbd>
      </CommandDialogTrigger>
      <CommandDialogOverlay />
      <CommandDialogContent>
        <Command>
          <CommandInput />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandItem value="docs">Documentation</CommandItem>
            <CommandItem value="changelog">Changelog</CommandItem>
          </CommandList>
        </Command>
      </CommandDialogContent>
    </CommandDialog>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd],
  template: `
    <uf-command-dialog>
      <uf-command-dialog-trigger>
        Search…
        <uf-kbd>⌘K</uf-kbd>
      </uf-command-dialog-trigger>
      <uf-command-dialog-overlay />
      <uf-command-dialog-content>
        <uf-command>
          <uf-command-input />
          <uf-command-list>
            <uf-command-empty>No results found.</uf-command-empty>
            <uf-command-item value="docs">Documentation</uf-command-item>
            <uf-command-item value="changelog">Changelog</uf-command-item>
          </uf-command-list>
        </uf-command>
      </uf-command-dialog-content>
    </uf-command-dialog>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/astro";
---

<CommandDialog>
  <CommandDialogTrigger>
    Search…
    <Kbd>⌘K</Kbd>
  </CommandDialogTrigger>
  <CommandDialogOverlay />
  <CommandDialogContent>
    <Command>
      <CommandInput />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandItem value="docs">Documentation</CommandItem>
        <CommandItem value="changelog">Changelog</CommandItem>
      </CommandList>
    </Command>
  </CommandDialogContent>
</CommandDialog>
```

:::

The query matches each item's `value` and `keywords`, ignoring case and reading hyphens and underscores as spaces, so "search emoji" finds `search-emoji`. Separators hide while there's a query. `label` names CommandInput (default: its placeholder), CommandList (default "Suggestions") and CommandDialogContent (default "Command palette") for screen readers. In Astro, the Command root dispatches an `itemselect` DOM event with `{ value }` in its `detail` when an item is picked, and the CommandDialog root an `openchange` event with `{ open }`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island. Its events are DOM events on the component's root element, such as `addEventListener("itemselect", …)`.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-variant`, `data-size`, `data-disabled` and `data-selected`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="command-dialog"][data-state="open"] {
  /* your styles */
}
```

## API reference

### Command

#### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `select` | `onSelect` | `string` | Fires with the `value` of the item chosen by click or Enter. |

In Angular, `select` is named `ufSelect`, so it doesn't clash with the native event: `(ufSelect)="…"`.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command"` | Names the part, on its root element. |

Angular selector: `<uf-command>`

### CommandDialog

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hotkey` | `string` | `"k"` | Cmd/Ctrl + this key toggles the dialog from anywhere in the page; "" turns it off. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-dialog"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the dialog is open. |

Angular selector: `<uf-command-dialog>`

### CommandDialogContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Command palette"` | The dialog's accessible name. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-dialog-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the dialog is open. |

Angular selector: `<uf-command-dialog-content>`

### CommandDialogOverlay

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-dialog-overlay"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the dialog is open. |

Angular selector: `<uf-command-dialog-overlay>`

### CommandDialogTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"outline"` | Button's variants (default: outline). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Button's sizes: xs, sm, default, lg or xl. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-dialog-trigger"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the dialog is open. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-command-dialog-trigger>`

### CommandEmpty

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-empty"` | Names the part, on its root element. |

Angular selector: `<uf-command-empty>`

### CommandGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `heading` | `string` | — | A heading shown above the group's items. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-group"` | Names the part, on its root element. |

Angular selector: `<uf-command-group>`

### CommandInput

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | `"Search..."` | Text shown while the field is empty. |
| `label` | `string` | — | The input's accessible name (default: the placeholder). |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-input-wrapper"` | Names the part, on its root element. |

Inside it:

- `[data-slot="command-input"]`: The search field.

Angular selector: `<uf-command-input>`

### CommandItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | What the Command's `select` reports, and what the query matches. |
| `keywords` | `string[]` | `[]` | More words the query matches. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-item"` | Names the part, on its root element. |
| `data-selected` | `"true" \| "false"` | Whether the item is the highlighted one. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-command-item>`

### CommandList

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Suggestions"` | The list's accessible name. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-list"` | Names the part, on its root element. |

Angular selector: `<uf-command-list>`

### CommandSeparator

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-separator"` | Names the part, on its root element. |

Angular selector: `<uf-command-separator>`

### CommandShortcut

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"command-shortcut"` | Names the part, on its root element. |

Angular selector: `<uf-command-shortcut>`
