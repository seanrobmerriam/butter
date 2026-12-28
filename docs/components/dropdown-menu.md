---
title: Dropdown Menu
description: "A menu of actions or options that opens from a button."
---

## Usage

DropdownMenuTrigger is a button styled like Button (`variant` defaults to `outline`; `size` and `iconOnly` work as on Button), so put text or an icon in it rather than another Button. Opening the menu focuses its first item. Arrow keys, Home and End move between items, and typing a letter jumps to the next item that starts with it. Choosing an item, Escape, Tab or a click outside closes the menu.

::example{name="dropdown-menu/usage"}

## Checkbox and radio items

Checkbox and radio items keep the menu open. A DropdownMenuCheckboxItem toggles `v-model:checked` (`defaultChecked` sets it without a binding), and the DropdownMenuRadioItems in a DropdownMenuRadioGroup pick its `v-model:value`. Give the group a `label` when no DropdownMenuLabel names it.

::example{name="dropdown-menu/checkbox-and-radio-items"}

A menu that opens from its DropdownMenuTrigger (the `open` model). Its first item takes focus; arrows, Home and End move between items, and typing a letter jumps to the next item that starts with it; choosing an item, Escape, Tab or a click outside closes it.

A submenu: it opens while the pointer rests on it, or with its trigger's click, Enter or Right (Left right to left); Left (Right) or Escape in it closes it and gives focus back to its trigger.

## Import

:::frameworks

**React**

```ts
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/react";
```

**Vue**

```ts
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/react";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Options</DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem href="/profile">
          Profile
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          Settings
          <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Message</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/vue";
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger>Options</DropdownMenuTrigger>
    <DropdownMenuContent align="start">
      <DropdownMenuLabel>My account</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem href="/profile">
        Profile
        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        Settings
        <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem>Email</DropdownMenuItem>
          <DropdownMenuItem>Message</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuSeparator />
      <DropdownMenuItem destructive>Log out</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/svelte";
</script>

<DropdownMenu>
  <DropdownMenuTrigger>Options</DropdownMenuTrigger>
  <DropdownMenuContent align="start">
    <DropdownMenuLabel>My account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem href="/profile">
      Profile
      <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuItem>
      Settings
      <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem>Email</DropdownMenuItem>
        <DropdownMenuItem>Message</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
    <DropdownMenuSeparator />
    <DropdownMenuItem destructive>Log out</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

**Solid**

```tsx
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/solid";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Options</DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem href="/profile">
          Profile
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          Settings
          <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Message</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Options</DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem href="/profile">
          Profile
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          Settings
          <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Message</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger],
  template: `
    <uf-dropdown-menu>
      <uf-dropdown-menu-trigger>Options</uf-dropdown-menu-trigger>
      <uf-dropdown-menu-content align="start">
        <uf-dropdown-menu-label>My account</uf-dropdown-menu-label>
        <uf-dropdown-menu-separator />
        <uf-dropdown-menu-item href="/profile">
          Profile
          <uf-dropdown-menu-shortcut>⇧⌘P</uf-dropdown-menu-shortcut>
        </uf-dropdown-menu-item>
        <uf-dropdown-menu-item>
          Settings
          <uf-dropdown-menu-shortcut>⌘,</uf-dropdown-menu-shortcut>
        </uf-dropdown-menu-item>
        <uf-dropdown-menu-sub>
          <uf-dropdown-menu-sub-trigger>Invite users</uf-dropdown-menu-sub-trigger>
          <uf-dropdown-menu-sub-content>
            <uf-dropdown-menu-item>Email</uf-dropdown-menu-item>
            <uf-dropdown-menu-item>Message</uf-dropdown-menu-item>
          </uf-dropdown-menu-sub-content>
        </uf-dropdown-menu-sub>
        <uf-dropdown-menu-separator />
        <uf-dropdown-menu-item [destructive]="true">Log out</uf-dropdown-menu-item>
      </uf-dropdown-menu-content>
    </uf-dropdown-menu>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@butterui/astro";
---

<DropdownMenu>
  <DropdownMenuTrigger>Options</DropdownMenuTrigger>
  <DropdownMenuContent align="start">
    <DropdownMenuLabel>My account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem href="/profile">
      Profile
      <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuItem>
      Settings
      <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem>Email</DropdownMenuItem>
        <DropdownMenuItem>Message</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
    <DropdownMenuSeparator />
    <DropdownMenuItem destructive>Log out</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

:::

## Checkbox and radio items code

:::frameworks

**React**

```tsx
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, HugeIcon } from "@butterui/react";
import { MoreHorizontalIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger variant="ghost" iconOnly aria-label="View options">
        <HugeIcon icon={MoreHorizontalIcon} size="sm" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel inset>Show</DropdownMenuLabel>
        <DropdownMenuCheckboxItem defaultChecked>Status bar</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>Activity panel</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup defaultValue="comfortable" label="Density">
          <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, HugeIcon } from "@butterui/vue";
import { MoreHorizontalIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger variant="ghost" iconOnly aria-label="View options">
      <HugeIcon :icon="MoreHorizontalIcon" size="sm" />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start">
      <DropdownMenuLabel inset>Show</DropdownMenuLabel>
      <DropdownMenuCheckboxItem defaultChecked>Status bar</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem>Activity panel</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuRadioGroup defaultValue="comfortable" label="Density">
        <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, HugeIcon } from "@butterui/svelte";
  import { MoreHorizontalIcon } from "@hugeicons/core-free-icons";
</script>

<DropdownMenu>
  <DropdownMenuTrigger variant="ghost" iconOnly aria-label="View options">
    <HugeIcon icon={MoreHorizontalIcon} size="sm" />
  </DropdownMenuTrigger>
  <DropdownMenuContent align="start">
    <DropdownMenuLabel inset>Show</DropdownMenuLabel>
    <DropdownMenuCheckboxItem defaultChecked>Status bar</DropdownMenuCheckboxItem>
    <DropdownMenuCheckboxItem>Activity panel</DropdownMenuCheckboxItem>
    <DropdownMenuSeparator />
    <DropdownMenuRadioGroup defaultValue="comfortable" label="Density">
      <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>
```

**Solid**

```tsx
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, HugeIcon } from "@butterui/solid";
import { MoreHorizontalIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger variant="ghost" iconOnly aria-label="View options">
        <HugeIcon icon={MoreHorizontalIcon} size="sm" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel inset>Show</DropdownMenuLabel>
        <DropdownMenuCheckboxItem defaultChecked>Status bar</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>Activity panel</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup defaultValue="comfortable" label="Density">
          <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, HugeIcon } from "@butterui/qwik";
import { MoreHorizontalIcon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger variant="ghost" iconOnly aria-label="View options">
        <HugeIcon icon={MoreHorizontalIcon} size="sm" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel inset>Show</DropdownMenuLabel>
        <DropdownMenuCheckboxItem defaultChecked>Status bar</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>Activity panel</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup defaultValue="comfortable" label="Density">
          <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, HugeIcon } from "@butterui/angular";
import { MoreHorizontalIcon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, HugeIcon],
  template: `
    <uf-dropdown-menu>
      <uf-dropdown-menu-trigger
        variant="ghost"
        [iconOnly]="true"
        [ufAttributes]="{ 'aria-label': 'View options' }"
      >
        <uf-huge-icon [icon]="MoreHorizontalIcon" size="sm" />
      </uf-dropdown-menu-trigger>
      <uf-dropdown-menu-content align="start">
        <uf-dropdown-menu-label [inset]="true">Show</uf-dropdown-menu-label>
        <uf-dropdown-menu-checkbox-item [defaultChecked]="true">
          Status bar
        </uf-dropdown-menu-checkbox-item>
        <uf-dropdown-menu-checkbox-item>Activity panel</uf-dropdown-menu-checkbox-item>
        <uf-dropdown-menu-separator />
        <uf-dropdown-menu-radio-group defaultValue="comfortable" label="Density">
          <uf-dropdown-menu-radio-item value="compact">Compact</uf-dropdown-menu-radio-item>
          <uf-dropdown-menu-radio-item value="comfortable">Comfortable</uf-dropdown-menu-radio-item>
        </uf-dropdown-menu-radio-group>
      </uf-dropdown-menu-content>
    </uf-dropdown-menu>
  `,
})
export class Example {
  protected readonly MoreHorizontalIcon = MoreHorizontalIcon;
}
```

**Astro**

```astro
---
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, HugeIcon } from "@butterui/astro";
import { MoreHorizontalIcon } from "@hugeicons/core-free-icons";
---

<DropdownMenu>
  <DropdownMenuTrigger variant="ghost" iconOnly aria-label="View options">
    <HugeIcon icon={MoreHorizontalIcon} size="sm" />
  </DropdownMenuTrigger>
  <DropdownMenuContent align="start">
    <DropdownMenuLabel inset>Show</DropdownMenuLabel>
    <DropdownMenuCheckboxItem defaultChecked>Status bar</DropdownMenuCheckboxItem>
    <DropdownMenuCheckboxItem>Activity panel</DropdownMenuCheckboxItem>
    <DropdownMenuSeparator />
    <DropdownMenuRadioGroup defaultValue="comfortable" label="Density">
      <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>
```

:::

`keepOpen` on DropdownMenu keeps it open after any item is chosen, and `defaultOpen` opens it at first. DropdownMenuShortcut only shows a shortcut; handle the keys yourself. In Astro, the DropdownMenu root dispatches `openchange` (`{ open }`), checkbox items `checkedchange` (`{ checked }`) and radio groups `valuechange` (`{ value }`) as DOM events.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-checked`, `data-disabled`, `data-side`, `data-align`, `data-variant`, `data-size` and `data-icon-only`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="dropdown-menu"][data-state="open"] {
  /* your styles */
}
```

## API reference

### DropdownMenu

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `keepOpen` | `boolean` | `false` | When true, selecting an item does not close the menu (e.g. color pickers). |
| `defaultOpen` | `boolean` | `false` | Open at first, when the `open` model isn't bound. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the menu is open. |

Angular selector: `<uf-dropdown-menu>`

### DropdownMenuCheckboxItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultChecked` | `boolean` | `false` | Checked at first, when the `checked` model isn't bound. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `onCheckedChange` | Whether it's checked. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-checkbox-item"` | Names the part, on its root element. |
| `data-checked` | `"true" \| "false"` | Whether the item is checked. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-dropdown-menu-checkbox-item>`

### DropdownMenuContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"end"` | How the panel lines up with its trigger. |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | `"bottom"` | The side of the trigger the panel opens on. |
| `sideOffset` | `number` | `4` | Pixels between the trigger and the menu. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the menu is open. |
| `data-side` | `"top" \| "bottom" \| "right" \| "left"` | The `side` prop. |
| `data-align` | `"start" \| "center" \| "end"` | The `align` prop. |

Angular selector: `<uf-dropdown-menu-content>`

### DropdownMenuItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Renders the item as a link. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `destructive` | `boolean` | `false` | Styles the item as a dangerous action. |
| `inset` | `boolean` | `false` | Indents the item to line up with checkbox and radio items. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-item"` | Names the part, on its root element. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-dropdown-menu-item>`

### DropdownMenuLabel

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inset` | `boolean` | `false` | Indents the label to line up with checkbox and radio items. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-label"` | Names the part, on its root element. |

Angular selector: `<uf-dropdown-menu-label>`

### DropdownMenuRadioGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string` | `""` | The item selected at first, when the `value` model isn't bound. |
| `label` | `string` | — | Names the group for screen readers, when no DropdownMenuLabel above it does. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The checked item's `value`. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-radio-group"` | Names the part, on its root element. |

Angular selector: `<uf-dropdown-menu-radio-group>`

### DropdownMenuRadioItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | Identifies this item in its group's value. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-radio-item"` | Names the part, on its root element. |
| `data-checked` | `"true" \| "false"` | Whether the item is the group's selected value. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-dropdown-menu-radio-item>`

### DropdownMenuSeparator

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-separator"` | Names the part, on its root element. |

Angular selector: `<uf-dropdown-menu-separator>`

### DropdownMenuShortcut

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-shortcut"` | Names the part, on its root element. |

Angular selector: `<uf-dropdown-menu-shortcut>`

### DropdownMenuSub

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-sub"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the submenu is open. |

Angular selector: `<uf-dropdown-menu-sub>`

### DropdownMenuSubContent

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-sub-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the submenu is open. |

Angular selector: `<uf-dropdown-menu-sub-content>`

### DropdownMenuSubTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `inset` | `boolean` | `false` | Indents the item to line up with checkbox and radio items. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-sub-trigger"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether its submenu is open. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-dropdown-menu-sub-trigger>`

### DropdownMenuTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"outline"` | Button's variants (default: outline). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Button's sizes: xs, sm, default, lg or xl. |
| `iconOnly` | `boolean` | `false` | Makes the button square, for a single icon. Give it an `aria-label`. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"dropdown-menu-trigger"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the menu is open. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |
| `data-icon-only` | present or absent | Present when `iconOnly` is true. |

Angular selector: `<uf-dropdown-menu-trigger>`
