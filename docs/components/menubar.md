---
title: Menubar
description: "A horizontal bar of menus, like a desktop application's menu bar."
---

## Usage

::example{name="menubar/usage"}

## Mega menu

A `MenubarContent` with `variant="mega"` lays out `MenubarGroup`s of `MenubarMegaItem`s, each with a title, description and optional icon.

::example{name="menubar/mega-menu"}

A row of menus. A trigger's click opens its menu; while one is open, pointing at or focusing another trigger switches to it. Left and Right move between menus, Up and Down between items, and choosing an item, Escape or a click outside closes the menu.

A submenu: it opens while the pointer rests on it, or with its trigger's click, Enter or Right; Left or Escape in it closes it and gives focus back to its trigger.

## Import

:::frameworks

**React**

```ts
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMegaItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMegaItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMegaItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMegaItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMegaItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMegaItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMegaItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/react";

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New tab
            <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>New window</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Share</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Email link</MenubarItem>
              <MenubarItem>Messages</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem>Show full URLs</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarLabel>Zoom</MenubarLabel>
          <MenubarRadioGroup defaultValue="100">
            <MenubarRadioItem value="75">75%</MenubarRadioItem>
            <MenubarRadioItem value="100">100%</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/vue";
</script>

<template>
  <Menubar>
    <MenubarMenu>
      <MenubarTrigger>File</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>
          New tab
          <MenubarShortcut>⌘T</MenubarShortcut>
        </MenubarItem>
        <MenubarItem>New window</MenubarItem>
        <MenubarSeparator />
        <MenubarSub>
          <MenubarSubTrigger>Share</MenubarSubTrigger>
          <MenubarSubContent>
            <MenubarItem>Email link</MenubarItem>
            <MenubarItem>Messages</MenubarItem>
          </MenubarSubContent>
        </MenubarSub>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>View</MenubarTrigger>
      <MenubarContent>
        <MenubarCheckboxItem>Show full URLs</MenubarCheckboxItem>
        <MenubarSeparator />
        <MenubarLabel>Zoom</MenubarLabel>
        <MenubarRadioGroup defaultValue="100">
          <MenubarRadioItem value="75">75%</MenubarRadioItem>
          <MenubarRadioItem value="100">100%</MenubarRadioItem>
        </MenubarRadioGroup>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/svelte";
</script>

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        New tab
        <MenubarShortcut>⌘T</MenubarShortcut>
      </MenubarItem>
      <MenubarItem>New window</MenubarItem>
      <MenubarSeparator />
      <MenubarSub>
        <MenubarSubTrigger>Share</MenubarSubTrigger>
        <MenubarSubContent>
          <MenubarItem>Email link</MenubarItem>
          <MenubarItem>Messages</MenubarItem>
        </MenubarSubContent>
      </MenubarSub>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>View</MenubarTrigger>
    <MenubarContent>
      <MenubarCheckboxItem>Show full URLs</MenubarCheckboxItem>
      <MenubarSeparator />
      <MenubarLabel>Zoom</MenubarLabel>
      <MenubarRadioGroup defaultValue="100">
        <MenubarRadioItem value="75">75%</MenubarRadioItem>
        <MenubarRadioItem value="100">100%</MenubarRadioItem>
      </MenubarRadioGroup>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

**Solid**

```tsx
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New tab
            <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>New window</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Share</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Email link</MenubarItem>
              <MenubarItem>Messages</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem>Show full URLs</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarLabel>Zoom</MenubarLabel>
          <MenubarRadioGroup defaultValue="100">
            <MenubarRadioItem value="75">75%</MenubarRadioItem>
            <MenubarRadioItem value="100">100%</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New tab
            <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>New window</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Share</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Email link</MenubarItem>
              <MenubarItem>Messages</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem>Show full URLs</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarLabel>Zoom</MenubarLabel>
          <MenubarRadioGroup defaultValue="100">
            <MenubarRadioItem value="75">75%</MenubarRadioItem>
            <MenubarRadioItem value="100">100%</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger],
  template: `
    <uf-menubar>
      <uf-menubar-menu>
        <uf-menubar-trigger>File</uf-menubar-trigger>
        <uf-menubar-content>
          <uf-menubar-item>
            New tab
            <uf-menubar-shortcut>⌘T</uf-menubar-shortcut>
          </uf-menubar-item>
          <uf-menubar-item>New window</uf-menubar-item>
          <uf-menubar-separator />
          <uf-menubar-sub>
            <uf-menubar-sub-trigger>Share</uf-menubar-sub-trigger>
            <uf-menubar-sub-content>
              <uf-menubar-item>Email link</uf-menubar-item>
              <uf-menubar-item>Messages</uf-menubar-item>
            </uf-menubar-sub-content>
          </uf-menubar-sub>
        </uf-menubar-content>
      </uf-menubar-menu>
      <uf-menubar-menu>
        <uf-menubar-trigger>View</uf-menubar-trigger>
        <uf-menubar-content>
          <uf-menubar-checkbox-item>Show full URLs</uf-menubar-checkbox-item>
          <uf-menubar-separator />
          <uf-menubar-label>Zoom</uf-menubar-label>
          <uf-menubar-radio-group defaultValue="100">
            <uf-menubar-radio-item value="75">75%</uf-menubar-radio-item>
            <uf-menubar-radio-item value="100">100%</uf-menubar-radio-item>
          </uf-menubar-radio-group>
        </uf-menubar-content>
      </uf-menubar-menu>
    </uf-menubar>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@butterui/astro";
---

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        New tab
        <MenubarShortcut>⌘T</MenubarShortcut>
      </MenubarItem>
      <MenubarItem>New window</MenubarItem>
      <MenubarSeparator />
      <MenubarSub>
        <MenubarSubTrigger>Share</MenubarSubTrigger>
        <MenubarSubContent>
          <MenubarItem>Email link</MenubarItem>
          <MenubarItem>Messages</MenubarItem>
        </MenubarSubContent>
      </MenubarSub>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>View</MenubarTrigger>
    <MenubarContent>
      <MenubarCheckboxItem>Show full URLs</MenubarCheckboxItem>
      <MenubarSeparator />
      <MenubarLabel>Zoom</MenubarLabel>
      <MenubarRadioGroup defaultValue="100">
        <MenubarRadioItem value="75">75%</MenubarRadioItem>
        <MenubarRadioItem value="100">100%</MenubarRadioItem>
      </MenubarRadioGroup>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

:::

## Mega menu code

:::frameworks

**React**

```tsx
import { HugeIcon, Menubar, MenubarContent, MenubarGroup, MenubarMegaItem, MenubarMenu, MenubarTrigger } from "@butterui/react";
import { ZapIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Products</MenubarTrigger>
        <MenubarContent variant="mega">
          <MenubarGroup>
            <MenubarMegaItem
              title="Analytics"
              description="Understand your traffic"
              href="/analytics"
              leftIcon={<HugeIcon icon={ZapIcon} />}
            />
            <MenubarMegaItem
              title="Automations"
              description="Workflows without code"
              href="/automations"
            />
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { HugeIcon, Menubar, MenubarContent, MenubarGroup, MenubarMegaItem, MenubarMenu, MenubarTrigger } from "@butterui/vue";
import { ZapIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Menubar>
    <MenubarMenu>
      <MenubarTrigger>Products</MenubarTrigger>
      <MenubarContent variant="mega">
        <MenubarGroup>
          <MenubarMegaItem
            title="Analytics"
            description="Understand your traffic"
            href="/analytics"
          >
            <template #leftIcon>
              <HugeIcon :icon="ZapIcon" />
            </template>
          </MenubarMegaItem>
          <MenubarMegaItem
            title="Automations"
            description="Workflows without code"
            href="/automations"
          />
        </MenubarGroup>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { HugeIcon, Menubar, MenubarContent, MenubarGroup, MenubarMegaItem, MenubarMenu, MenubarTrigger } from "@butterui/svelte";
  import { ZapIcon } from "@hugeicons/core-free-icons";
</script>

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>Products</MenubarTrigger>
    <MenubarContent variant="mega">
      <MenubarGroup>
        <MenubarMegaItem
          title="Analytics"
          description="Understand your traffic"
          href="/analytics"
        >
          {#snippet leftIcon()}
            <HugeIcon icon={ZapIcon} />
          {/snippet}
        </MenubarMegaItem>
        <MenubarMegaItem
          title="Automations"
          description="Workflows without code"
          href="/automations"
        />
      </MenubarGroup>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

**Solid**

```tsx
import { HugeIcon, Menubar, MenubarContent, MenubarGroup, MenubarMegaItem, MenubarMenu, MenubarTrigger } from "@butterui/solid";
import { ZapIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Products</MenubarTrigger>
        <MenubarContent variant="mega">
          <MenubarGroup>
            <MenubarMegaItem
              title="Analytics"
              description="Understand your traffic"
              href="/analytics"
              leftIcon={<HugeIcon icon={ZapIcon} />}
            />
            <MenubarMegaItem
              title="Automations"
              description="Workflows without code"
              href="/automations"
            />
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { HugeIcon, Menubar, MenubarContent, MenubarGroup, MenubarMegaItem, MenubarMenu, MenubarTrigger } from "@butterui/qwik";
import { ZapIcon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Products</MenubarTrigger>
        <MenubarContent variant="mega">
          <MenubarGroup>
            <MenubarMegaItem
              title="Analytics"
              description="Understand your traffic"
              href="/analytics"
              leftIcon$={() => <HugeIcon icon={ZapIcon} />}
            />
            <MenubarMegaItem
              title="Automations"
              description="Workflows without code"
              href="/automations"
            />
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { HugeIcon, Menubar, MenubarContent, MenubarGroup, MenubarMegaItem, MenubarMegaItemLeftIcon, MenubarMenu, MenubarTrigger } from "@butterui/angular";
import { ZapIcon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [HugeIcon, Menubar, MenubarContent, MenubarGroup, MenubarMegaItem, MenubarMenu, MenubarTrigger, MenubarMegaItemLeftIcon],
  template: `
    <uf-menubar>
      <uf-menubar-menu>
        <uf-menubar-trigger>Products</uf-menubar-trigger>
        <uf-menubar-content variant="mega">
          <uf-menubar-group>
            <uf-menubar-mega-item
              title="Analytics"
              description="Understand your traffic"
              href="/analytics"
            >
              <ng-template ufMenubarMegaItemLeftIcon>
                <uf-huge-icon [icon]="ZapIcon" />
              </ng-template>
            </uf-menubar-mega-item>
            <uf-menubar-mega-item
              title="Automations"
              description="Workflows without code"
              href="/automations"
            />
          </uf-menubar-group>
        </uf-menubar-content>
      </uf-menubar-menu>
    </uf-menubar>
  `,
})
export class Example {
  protected readonly ZapIcon = ZapIcon;
}
```

**Astro**

```astro
---
import { HugeIcon, Menubar, MenubarContent, MenubarGroup, MenubarMegaItem, MenubarMenu, MenubarTrigger } from "@butterui/astro";
import { ZapIcon } from "@hugeicons/core-free-icons";
---

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>Products</MenubarTrigger>
    <MenubarContent variant="mega">
      <MenubarGroup>
        <MenubarMegaItem
          title="Analytics"
          description="Understand your traffic"
          href="/analytics"
        >
          <HugeIcon slot="leftIcon" icon={ZapIcon} />
        </MenubarMegaItem>
        <MenubarMegaItem
          title="Automations"
          description="Workflows without code"
          href="/automations"
        />
      </MenubarGroup>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Menubar

Angular selector: `<uf-menubar>`

### MenubarCheckboxItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `onCheckedChange` | Whether it's checked. |

Angular selector: `<uf-menubar-checkbox-item>`

### MenubarContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"start"` | How the panel lines up with its trigger. |
| `sideOffset` | `number` | `4` | Pixels between the trigger and the menu. |
| `variant` | `"default" \| "mega"` | `"default"` | `mega` is a wide panel of MenubarMegaItems. |

Angular selector: `<uf-menubar-content>`

### MenubarGroup

Angular selector: `<uf-menubar-group>`

### MenubarItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Renders the item as a link. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `destructive` | `boolean` | `false` | Styles the item as a dangerous action. |
| `inset` | `boolean` | `false` | Indents the item to line up with checkbox and radio items. |

Angular selector: `<uf-menubar-item>`

### MenubarLabel

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inset` | `boolean` | `false` | Indents the label to line up with checkbox and radio items. |

Angular selector: `<uf-menubar-label>`

### MenubarMegaItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` * | `string` | — | The item's main text. |
| `description` | `string` | — | Supporting text shown below the main text. |
| `href` | `string` | — | Links the item, unless it's disabled. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `variant` | `"default" \| "simple"` | `"default"` | The visual style. |

\* Required.

#### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `default` | `children` | The component's content. |
| `leftIcon` | `leftIcon` | An icon shown before the content. |

Angular selector: `<uf-menubar-mega-item>`

### MenubarMenu

Angular selector: `<uf-menubar-menu>`

### MenubarRadioGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string` | `""` | The item selected at first, when the `value` model isn't bound. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The checked item's `value`. |

Angular selector: `<uf-menubar-radio-group>`

### MenubarRadioItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | Identifies this item in its group's value. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

Angular selector: `<uf-menubar-radio-item>`

### MenubarSeparator

Takes no children.

Angular selector: `<uf-menubar-separator>`

### MenubarShortcut

Angular selector: `<uf-menubar-shortcut>`

### MenubarSub

Angular selector: `<uf-menubar-sub>`

### MenubarSubContent

Angular selector: `<uf-menubar-sub-content>`

### MenubarSubTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `inset` | `boolean` | `false` | Indents the item to line up with checkbox and radio items. |

Angular selector: `<uf-menubar-sub-trigger>`

### MenubarTrigger

Angular selector: `<uf-menubar-trigger>`
