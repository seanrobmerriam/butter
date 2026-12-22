---
title: Sidebar
description: "A collapsible side panel for app navigation."
---

Give the Sidebar an `id` and point a `SidebarTrigger`'s `target` at it. `persist` remembers the open state under that key. Below 768px the sidebar overlays the page.

::example{name="sidebar/usage"}

A side panel (the `open` model). A SidebarTrigger anywhere toggles it. Below 768px it overlays the page with a backdrop that closes it, and starts closed.

## Import

:::frameworks

**React**

```ts
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { HugeIcon, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/react";
import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <>
      <Sidebar id="app-sidebar" collapsible="icon" persist="app-sidebar">
        <SidebarHeader>Acme Inc.</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/" isActive>
                  <HugeIcon icon={Home01Icon} size="sm" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/settings">
                  <HugeIcon icon={Settings01Icon} size="sm" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>v1.0</SidebarFooter>
      </Sidebar>
      <SidebarTrigger target="app-sidebar" />
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { HugeIcon, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/vue";
import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Sidebar id="app-sidebar" collapsible="icon" persist="app-sidebar">
    <SidebarHeader>Acme Inc.</SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Application</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/" isActive>
              <HugeIcon :icon="Home01Icon" size="sm" />
              <span>Home</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/settings">
              <HugeIcon :icon="Settings01Icon" size="sm" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
    <SidebarSeparator />
    <SidebarFooter>v1.0</SidebarFooter>
  </Sidebar>
  <SidebarTrigger target="app-sidebar" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { HugeIcon, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/svelte";
  import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
</script>

<Sidebar id="app-sidebar" collapsible="icon" persist="app-sidebar">
  <SidebarHeader>Acme Inc.</SidebarHeader>
  <SidebarContent>
    <SidebarGroup>
      <SidebarGroupLabel>Application</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton href="/" isActive>
            <HugeIcon icon={Home01Icon} size="sm" />
            <span>Home</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton href="/settings">
            <HugeIcon icon={Settings01Icon} size="sm" />
            <span>Settings</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  </SidebarContent>
  <SidebarSeparator />
  <SidebarFooter>v1.0</SidebarFooter>
</Sidebar>
<SidebarTrigger target="app-sidebar" />
```

**Solid**

```tsx
import { HugeIcon, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/solid";
import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <>
      <Sidebar id="app-sidebar" collapsible="icon" persist="app-sidebar">
        <SidebarHeader>Acme Inc.</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/" isActive>
                  <HugeIcon icon={Home01Icon} size="sm" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/settings">
                  <HugeIcon icon={Settings01Icon} size="sm" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>v1.0</SidebarFooter>
      </Sidebar>
      <SidebarTrigger target="app-sidebar" />
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { HugeIcon, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/qwik";
import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <>
      <Sidebar id="app-sidebar" collapsible="icon" persist="app-sidebar">
        <SidebarHeader>Acme Inc.</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/" isActive>
                  <HugeIcon icon={Home01Icon} size="sm" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/settings">
                  <HugeIcon icon={Settings01Icon} size="sm" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>v1.0</SidebarFooter>
      </Sidebar>
      <SidebarTrigger target="app-sidebar" />
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { HugeIcon, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/angular";
import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [HugeIcon, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger],
  template: `
    <uf-sidebar
      collapsible="icon"
      persist="app-sidebar"
      [ufAttributes]="{ 'id': 'app-sidebar' }"
    >
      <uf-sidebar-header>Acme Inc.</uf-sidebar-header>
      <uf-sidebar-content>
        <uf-sidebar-group>
          <uf-sidebar-group-label>Application</uf-sidebar-group-label>
          <uf-sidebar-menu>
            <uf-sidebar-menu-item>
              <uf-sidebar-menu-button href="/" [isActive]="true">
                <uf-huge-icon [icon]="Home01Icon" size="sm" />
                <span>Home</span>
              </uf-sidebar-menu-button>
            </uf-sidebar-menu-item>
            <uf-sidebar-menu-item>
              <uf-sidebar-menu-button href="/settings">
                <uf-huge-icon [icon]="Settings01Icon" size="sm" />
                <span>Settings</span>
              </uf-sidebar-menu-button>
            </uf-sidebar-menu-item>
          </uf-sidebar-menu>
        </uf-sidebar-group>
      </uf-sidebar-content>
      <uf-sidebar-separator />
      <uf-sidebar-footer>v1.0</uf-sidebar-footer>
    </uf-sidebar>
    <uf-sidebar-trigger target="app-sidebar" />
  `,
})
export class Example {
  protected readonly Home01Icon = Home01Icon;
  protected readonly Settings01Icon = Settings01Icon;
}
```

**Astro**

```astro
---
import { HugeIcon, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/astro";
import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
---

<Sidebar id="app-sidebar" collapsible="icon" persist="app-sidebar">
  <SidebarHeader>Acme Inc.</SidebarHeader>
  <SidebarContent>
    <SidebarGroup>
      <SidebarGroupLabel>Application</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton href="/" isActive>
            <HugeIcon icon={Home01Icon} size="sm" />
            <span>Home</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton href="/settings">
            <HugeIcon icon={Settings01Icon} size="sm" />
            <span>Settings</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  </SidebarContent>
  <SidebarSeparator />
  <SidebarFooter>v1.0</SidebarFooter>
</Sidebar>
<SidebarTrigger target="app-sidebar" />
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Sidebar

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"right" \| "left"` | `"left"` | The side of the page the sidebar sits on. |
| `collapsible` | `false \| true \| "icon"` | `true` | true: collapses off-canvas (width 0). "icon": collapses to a 3rem icon rail on desktop (labels hidden). false: cannot collapse. |
| `defaultOpen` | `boolean` | `true` | Open at first, when the `open` model isn't bound. |
| `persist` | `string` | — | localStorage key. When set, the open/collapsed state survives page loads (desktop only; mobile always starts closed). |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

Angular selector: `<uf-sidebar>`

### SidebarContent

Angular selector: `<uf-sidebar-content>`

### SidebarFooter

Angular selector: `<uf-sidebar-footer>`

### SidebarGroup

Angular selector: `<uf-sidebar-group>`

### SidebarGroupLabel

Angular selector: `<uf-sidebar-group-label>`

### SidebarHeader

Angular selector: `<uf-sidebar-header>`

### SidebarMenu

Angular selector: `<uf-sidebar-menu>`

### SidebarMenuButton

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Renders the button as a link. |
| `isActive` | `boolean` | `false` | Marks the current page. |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | The button's `type` attribute. |

Angular selector: `<uf-sidebar-menu-button>`

### SidebarMenuItem

Angular selector: `<uf-sidebar-menu-item>`

### SidebarSeparator

Takes no children.

Angular selector: `<uf-sidebar-separator>`

### SidebarTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `target` | `string` | — | The id of the sidebar it toggles; without it, the nearest one. |

Angular selector: `<uf-sidebar-trigger>`
