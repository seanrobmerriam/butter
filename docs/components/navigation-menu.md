---
title: Navigation Menu
description: "Site navigation whose items open panels of links."
---

An item without a panel holds a NavigationMenuLink with `variant: "trigger"`, styled like a trigger. `active` on a link marks the current page, and `label` names the landmark when the page has more than one navigation.

::example{name="navigation-menu/usage"}

Site navigation whose items open panels: on hover, on a trigger's click, or with Down from the trigger, which also focuses the panel's first link. Left and Right move between the top-level triggers and links (swapped right to left), Up and Down between a panel's links; Escape, a click outside, or focus or the pointer leaving closes it.

## Import

:::frameworks

**React**

```ts
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/react";
```

**Vue**

```ts
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/react";

export function Example() {
  return (
    <NavigationMenu label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/docs/">Introduction</NavigationMenuLink>
            <NavigationMenuLink href="/docs/installation/">Installation</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/components/accordion/" variant="trigger" active>
            Components
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/vue";
</script>

<template>
  <NavigationMenu label="Main">
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink href="/docs/">Introduction</NavigationMenuLink>
          <NavigationMenuLink href="/docs/installation/">Installation</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="/docs/components/accordion/" variant="trigger" active>
          Components
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/svelte";
</script>

<NavigationMenu label="Main">
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/docs/">Introduction</NavigationMenuLink>
        <NavigationMenuLink href="/docs/installation/">Installation</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/docs/components/accordion/" variant="trigger" active>
        Components
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

**Solid**

```tsx
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/solid";

export function Example() {
  return (
    <NavigationMenu label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/docs/">Introduction</NavigationMenuLink>
            <NavigationMenuLink href="/docs/installation/">Installation</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/components/accordion/" variant="trigger" active>
            Components
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <NavigationMenu label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/docs/">Introduction</NavigationMenuLink>
            <NavigationMenuLink href="/docs/installation/">Installation</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/components/accordion/" variant="trigger" active>
            Components
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger],
  template: `
    <uf-navigation-menu label="Main">
      <uf-navigation-menu-list>
        <uf-navigation-menu-item>
          <uf-navigation-menu-trigger>Getting started</uf-navigation-menu-trigger>
          <uf-navigation-menu-content>
            <uf-navigation-menu-link href="/docs/">Introduction</uf-navigation-menu-link>
            <uf-navigation-menu-link href="/docs/installation/">Installation</uf-navigation-menu-link>
          </uf-navigation-menu-content>
        </uf-navigation-menu-item>
        <uf-navigation-menu-item>
          <uf-navigation-menu-link
            href="/docs/components/accordion/"
            variant="trigger"
            [active]="true"
          >
            Components
          </uf-navigation-menu-link>
        </uf-navigation-menu-item>
      </uf-navigation-menu-list>
    </uf-navigation-menu>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@butterui/astro";
---

<NavigationMenu label="Main">
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/docs/">Introduction</NavigationMenuLink>
        <NavigationMenuLink href="/docs/installation/">Installation</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/docs/components/accordion/" variant="trigger" active>
        Components
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

:::

`align` on NavigationMenuContent lines a panel up with the start, center or end of its trigger. In Astro, the NavigationMenu root dispatches an `openchange` DOM event with `{ open, index }` in its `detail`, `index` being the open item's position, or -1 when every panel is closed.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-align`, `data-variant` and `data-active`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="navigation-menu-content"][data-align="center"] {
  /* your styles */
}
```

## API reference

### NavigationMenu

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Names the navigation landmark, when the page has more than one. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"navigation-menu"` | Names the part, on its root element. |

Angular selector: `<uf-navigation-menu>`

### NavigationMenuContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"start"` | How the panel lines up with its trigger. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"navigation-menu-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the content is open. |
| `data-align` | `"start" \| "center" \| "end"` | The `align` prop. |

Angular selector: `<uf-navigation-menu-content>`

### NavigationMenuItem

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"navigation-menu-item"` | Names the part, on its root element. |

Angular selector: `<uf-navigation-menu-item>`

### NavigationMenuLink

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` * | `string` | — | The URL the link points to. |
| `variant` | `"default" \| "trigger"` | `"default"` | Top-level style matching NavigationMenuTrigger, for items without a panel |
| `active` | `boolean` | `false` | Marks the link as the current page (`aria-current="page"`). |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"navigation-menu-link"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "trigger"` | The `variant` prop. |
| `data-active` | present or absent | Present when `active` is true: the link is the current page. |

Angular selector: `<uf-navigation-menu-link>`

### NavigationMenuList

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"navigation-menu-list"` | Names the part, on its root element. |

Angular selector: `<uf-navigation-menu-list>`

### NavigationMenuTrigger

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"navigation-menu-trigger"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether its content is open. |

Angular selector: `<uf-navigation-menu-trigger>`
