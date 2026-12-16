---
title: Navigation Menu
description: "Site navigation whose items open panels of links."
---

::example{name="navigation-menu/usage"}

Site navigation whose items open panels: on hover, on a trigger's click, or with Down from the trigger, which also focuses the panel's first link. Up and Down move between a panel's links; Escape, a click outside, or focus or the pointer leaving closes it.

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
    <NavigationMenu>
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
  <NavigationMenu>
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

<NavigationMenu>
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
    <NavigationMenu>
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
    <NavigationMenu>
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
    <uf-navigation-menu>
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

<NavigationMenu>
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

## API reference

### NavigationMenu

Angular selector: `<uf-navigation-menu>`

### NavigationMenuContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"start"` | How the panel lines up with its trigger. |

Angular selector: `<uf-navigation-menu-content>`

### NavigationMenuItem

Angular selector: `<uf-navigation-menu-item>`

### NavigationMenuLink

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` * | `string` | — | The URL the link points to. |
| `variant` | `"default" \| "trigger"` | `"default"` | Top-level style matching NavigationMenuTrigger, for items without a panel |
| `active` | `boolean` | `false` | Marks the link to the current page. |

\* Required.

Angular selector: `<uf-navigation-menu-link>`

### NavigationMenuList

Angular selector: `<uf-navigation-menu-list>`

### NavigationMenuTrigger

Angular selector: `<uf-navigation-menu-trigger>`
