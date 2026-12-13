---
title: Command
description: "A searchable command menu, inline or as a dialog opened with a hotkey."
---

## Usage

::example{name="command/usage"}

## Dialog

`CommandDialog` opens on its trigger or on ⌘/Ctrl + `hotkey` (default `k`). Listen to the Command's `select` event to act on a choice.

::example{name="command/dialog"}

A searchable list of commands. Typing in its CommandInput filters the CommandItems; Up and Down move the highlight, Enter or a click picks the highlighted item, which emits the `select` event.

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
          <uf-command-item value="search-emoji" [keywords]="["smiley"]">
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
import { Button, Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/react";

export function Example() {
  return (
    <CommandDialog>
      <CommandDialogTrigger>
        <Button variant="outline">
          Search…
          <Kbd>⌘K</Kbd>
        </Button>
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
import { Button, Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/vue";
</script>

<template>
  <CommandDialog>
    <CommandDialogTrigger>
      <Button variant="outline">
        Search…
        <Kbd>⌘K</Kbd>
      </Button>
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
  import { Button, Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/svelte";
</script>

<CommandDialog>
  <CommandDialogTrigger>
    <Button variant="outline">
      Search…
      <Kbd>⌘K</Kbd>
    </Button>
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
import { Button, Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/solid";

export function Example() {
  return (
    <CommandDialog>
      <CommandDialogTrigger>
        <Button variant="outline">
          Search…
          <Kbd>⌘K</Kbd>
        </Button>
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
import { Button, Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <CommandDialog>
      <CommandDialogTrigger>
        <Button variant="outline">
          Search…
          <Kbd>⌘K</Kbd>
        </Button>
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
import { Button, Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd],
  template: `
    <uf-command-dialog>
      <uf-command-dialog-trigger>
        <uf-button variant="outline">
          Search…
          <uf-kbd>⌘K</uf-kbd>
        </uf-button>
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
import { Button, Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/astro";
---

<CommandDialog>
  <CommandDialogTrigger>
    <Button variant="outline">
      Search…
      <Kbd>⌘K</Kbd>
    </Button>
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

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Command

#### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `select` | `onSelect` | `string` | Fires with the `value` of the item chosen by click or Enter. |

In Angular, `select` is named `ufSelect`, so it doesn't clash with the native event: `(ufSelect)="…"`.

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

Angular selector: `<uf-command-dialog>`

### CommandDialogContent

Angular selector: `<uf-command-dialog-content>`

### CommandDialogOverlay

Takes no children.

Angular selector: `<uf-command-dialog-overlay>`

### CommandDialogTrigger

Angular selector: `<uf-command-dialog-trigger>`

### CommandEmpty

Angular selector: `<uf-command-empty>`

### CommandGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `heading` | `string` | — | A heading shown above the group's items. |

Angular selector: `<uf-command-group>`

### CommandInput

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | `"Search..."` | Text shown while the field is empty. |

Takes no children.

Angular selector: `<uf-command-input>`

### CommandItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | What the Command's `select` reports, and what the query matches. |
| `keywords` | `string[]` | `[]` | More words the query matches. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

Angular selector: `<uf-command-item>`

### CommandList

Angular selector: `<uf-command-list>`

### CommandSeparator

Takes no children.

Angular selector: `<uf-command-separator>`

### CommandShortcut

Angular selector: `<uf-command-shortcut>`
