---
title: Context Menu
description: "A menu that opens where the user right-clicks inside an area."
---

Right-click inside ContextMenuTrigger to open the menu at the pointer; it moves back inside the window near an edge. `focusable` lets keyboard users reach the area itself and open the menu with the context-menu key or Shift+F10, below the area. Items, submenus, checkbox and radio items, shortcuts and typeahead work as in Dropdown Menu, and closing the menu returns focus to where it was.

::example{name="context-menu/usage"}

A menu that opens where its ContextMenuTrigger area is right-clicked, or below the focused element for the context-menu key or Shift+F10. It stays inside the window. Choosing an item, Escape, Tab or a click elsewhere closes it, and focus goes back to where it was.

A submenu: it opens while the pointer rests on it, or with its trigger's click, Enter or Right (Left right to left); Left (Right) or Escape in it closes it and gives focus back to its trigger.

## Import

:::frameworks

**React**

```ts
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/react";
```

**Vue**

```ts
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/react";

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        focusable
        className="flex h-36 w-72 items-center justify-center rounded-md border border-dashed"
      >
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Back
          <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem disabled>Forward</ContextMenuItem>
        <ContextMenuItem>Reload</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Save page as…</ContextMenuItem>
            <ContextMenuItem>Developer tools</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem>Show bookmarks bar</ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel inset>Theme</ContextMenuLabel>
        <ContextMenuRadioGroup defaultValue="system">
          <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
          <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
          <ContextMenuRadioItem value="system">System</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuItem destructive>Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/vue";
</script>

<template>
  <ContextMenu>
    <ContextMenuTrigger
      focusable
      class="flex h-36 w-72 items-center justify-center rounded-md border border-dashed"
    >
      Right-click here
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuItem>
        Back
        <ContextMenuShortcut>⌘[</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem disabled>Forward</ContextMenuItem>
      <ContextMenuItem>Reload</ContextMenuItem>
      <ContextMenuSub>
        <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
        <ContextMenuSubContent>
          <ContextMenuItem>Save page as…</ContextMenuItem>
          <ContextMenuItem>Developer tools</ContextMenuItem>
        </ContextMenuSubContent>
      </ContextMenuSub>
      <ContextMenuSeparator />
      <ContextMenuCheckboxItem>Show bookmarks bar</ContextMenuCheckboxItem>
      <ContextMenuSeparator />
      <ContextMenuLabel inset>Theme</ContextMenuLabel>
      <ContextMenuRadioGroup defaultValue="system">
        <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
        <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
        <ContextMenuRadioItem value="system">System</ContextMenuRadioItem>
      </ContextMenuRadioGroup>
      <ContextMenuSeparator />
      <ContextMenuItem destructive>Delete</ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/svelte";
</script>

<ContextMenu>
  <ContextMenuTrigger
    focusable
    class="flex h-36 w-72 items-center justify-center rounded-md border border-dashed"
  >
    Right-click here
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>
      Back
      <ContextMenuShortcut>⌘[</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem disabled>Forward</ContextMenuItem>
    <ContextMenuItem>Reload</ContextMenuItem>
    <ContextMenuSub>
      <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuItem>Save page as…</ContextMenuItem>
        <ContextMenuItem>Developer tools</ContextMenuItem>
      </ContextMenuSubContent>
    </ContextMenuSub>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem>Show bookmarks bar</ContextMenuCheckboxItem>
    <ContextMenuSeparator />
    <ContextMenuLabel inset>Theme</ContextMenuLabel>
    <ContextMenuRadioGroup defaultValue="system">
      <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
      <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
      <ContextMenuRadioItem value="system">System</ContextMenuRadioItem>
    </ContextMenuRadioGroup>
    <ContextMenuSeparator />
    <ContextMenuItem destructive>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

**Solid**

```tsx
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/solid";

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        focusable
        class="flex h-36 w-72 items-center justify-center rounded-md border border-dashed"
      >
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Back
          <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem disabled>Forward</ContextMenuItem>
        <ContextMenuItem>Reload</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Save page as…</ContextMenuItem>
            <ContextMenuItem>Developer tools</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem>Show bookmarks bar</ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel inset>Theme</ContextMenuLabel>
        <ContextMenuRadioGroup defaultValue="system">
          <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
          <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
          <ContextMenuRadioItem value="system">System</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuItem destructive>Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        focusable
        class="flex h-36 w-72 items-center justify-center rounded-md border border-dashed"
      >
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Back
          <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem disabled>Forward</ContextMenuItem>
        <ContextMenuItem>Reload</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Save page as…</ContextMenuItem>
            <ContextMenuItem>Developer tools</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem>Show bookmarks bar</ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel inset>Theme</ContextMenuLabel>
        <ContextMenuRadioGroup defaultValue="system">
          <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
          <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
          <ContextMenuRadioItem value="system">System</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuItem destructive>Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger],
  template: `
    <uf-context-menu>
      <uf-context-menu-trigger
        [focusable]="true"
        class="flex h-36 w-72 items-center justify-center rounded-md border border-dashed"
      >
        Right-click here
      </uf-context-menu-trigger>
      <uf-context-menu-content>
        <uf-context-menu-item>
          Back
          <uf-context-menu-shortcut>⌘[</uf-context-menu-shortcut>
        </uf-context-menu-item>
        <uf-context-menu-item [disabled]="true">Forward</uf-context-menu-item>
        <uf-context-menu-item>Reload</uf-context-menu-item>
        <uf-context-menu-sub>
          <uf-context-menu-sub-trigger>More tools</uf-context-menu-sub-trigger>
          <uf-context-menu-sub-content>
            <uf-context-menu-item>Save page as…</uf-context-menu-item>
            <uf-context-menu-item>Developer tools</uf-context-menu-item>
          </uf-context-menu-sub-content>
        </uf-context-menu-sub>
        <uf-context-menu-separator />
        <uf-context-menu-checkbox-item>Show bookmarks bar</uf-context-menu-checkbox-item>
        <uf-context-menu-separator />
        <uf-context-menu-label [inset]="true">Theme</uf-context-menu-label>
        <uf-context-menu-radio-group defaultValue="system">
          <uf-context-menu-radio-item value="light">Light</uf-context-menu-radio-item>
          <uf-context-menu-radio-item value="dark">Dark</uf-context-menu-radio-item>
          <uf-context-menu-radio-item value="system">System</uf-context-menu-radio-item>
        </uf-context-menu-radio-group>
        <uf-context-menu-separator />
        <uf-context-menu-item [destructive]="true">Delete</uf-context-menu-item>
      </uf-context-menu-content>
    </uf-context-menu>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/astro";
---

<ContextMenu>
  <ContextMenuTrigger
    focusable
    class="flex h-36 w-72 items-center justify-center rounded-md border border-dashed"
  >
    Right-click here
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>
      Back
      <ContextMenuShortcut>⌘[</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem disabled>Forward</ContextMenuItem>
    <ContextMenuItem>Reload</ContextMenuItem>
    <ContextMenuSub>
      <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuItem>Save page as…</ContextMenuItem>
        <ContextMenuItem>Developer tools</ContextMenuItem>
      </ContextMenuSubContent>
    </ContextMenuSub>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem>Show bookmarks bar</ContextMenuCheckboxItem>
    <ContextMenuSeparator />
    <ContextMenuLabel inset>Theme</ContextMenuLabel>
    <ContextMenuRadioGroup defaultValue="system">
      <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
      <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
      <ContextMenuRadioItem value="system">System</ContextMenuRadioItem>
    </ContextMenuRadioGroup>
    <ContextMenuSeparator />
    <ContextMenuItem destructive>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

:::

`defaultChecked` on ContextMenuCheckboxItem and `label` on ContextMenuRadioGroup work as in Dropdown Menu. In Astro, the ContextMenu root dispatches `openchange` (`{ open }`), checkbox items `checkedchange` (`{ checked }`) and radio groups `valuechange` (`{ value }`) as DOM events.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-checked` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="context-menu-checkbox-item"][data-checked="true"] {
  /* your styles */
}
```

## API reference

### ContextMenu

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the menu is open. |

Angular selector: `<uf-context-menu>`

### ContextMenuCheckboxItem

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
| `data-slot` | `"context-menu-checkbox-item"` | Names the part, on its root element. |
| `data-checked` | `"true" \| "false"` | Whether the item is checked. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-context-menu-checkbox-item>`

### ContextMenuContent

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the menu is open. |

Angular selector: `<uf-context-menu-content>`

### ContextMenuItem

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
| `data-slot` | `"context-menu-item"` | Names the part, on its root element. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-context-menu-item>`

### ContextMenuLabel

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inset` | `boolean` | `false` | Indents the label to line up with checkbox and radio items. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu-label"` | Names the part, on its root element. |

Angular selector: `<uf-context-menu-label>`

### ContextMenuRadioGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string` | `""` | The item selected at first, when the `value` model isn't bound. |
| `label` | `string` | — | Names the group for screen readers, when no ContextMenuLabel above it does. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The checked item's `value`. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu-radio-group"` | Names the part, on its root element. |

Angular selector: `<uf-context-menu-radio-group>`

### ContextMenuRadioItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | Identifies this item in its group's value. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu-radio-item"` | Names the part, on its root element. |
| `data-checked` | `"true" \| "false"` | Whether the item is the group's selected value. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-context-menu-radio-item>`

### ContextMenuSeparator

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu-separator"` | Names the part, on its root element. |

Angular selector: `<uf-context-menu-separator>`

### ContextMenuShortcut

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu-shortcut"` | Names the part, on its root element. |

Angular selector: `<uf-context-menu-shortcut>`

### ContextMenuSub

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu-sub"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the submenu is open. |

Angular selector: `<uf-context-menu-sub>`

### ContextMenuSubContent

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu-sub-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the submenu is open. |

Angular selector: `<uf-context-menu-sub-content>`

### ContextMenuSubTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `inset` | `boolean` | `false` | Indents the item to line up with checkbox and radio items. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu-sub-trigger"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether its submenu is open. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-context-menu-sub-trigger>`

### ContextMenuTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `focusable` | `boolean` | `false` | Lets the area itself take focus, so keyboard users can open the menu with the context-menu key or Shift+F10. Leave it off when the area holds controls that take focus themselves. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"context-menu-trigger"` | Names the part, on its root element. |

Angular selector: `<uf-context-menu-trigger>`
