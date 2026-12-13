---
title: Tabs
description: "Switches between panels of content, one visible at a time."
---

::example{name="tabs/usage"}

## Import

:::frameworks

**React**

```ts
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/react";

export function Example() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Change your account details here.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
      <TabsContent value="billing">Billing is coming soon.</TabsContent>
    </Tabs>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/vue";
</script>

<template>
  <Tabs defaultValue="account">
    <TabsList>
      <TabsTrigger value="account">Account</TabsTrigger>
      <TabsTrigger value="password">Password</TabsTrigger>
      <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
    </TabsList>
    <TabsContent value="account">Change your account details here.</TabsContent>
    <TabsContent value="password">Change your password here.</TabsContent>
    <TabsContent value="billing">Billing is coming soon.</TabsContent>
  </Tabs>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/svelte";
</script>

<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
    <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Change your account details here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
  <TabsContent value="billing">Billing is coming soon.</TabsContent>
</Tabs>
```

**Solid**

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Change your account details here.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
      <TabsContent value="billing">Billing is coming soon.</TabsContent>
    </Tabs>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Change your account details here.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
      <TabsContent value="billing">Billing is coming soon.</TabsContent>
    </Tabs>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Tabs, TabsContent, TabsList, TabsTrigger],
  template: `
    <uf-tabs defaultValue="account">
      <uf-tabs-list>
        <uf-tabs-trigger value="account">Account</uf-tabs-trigger>
        <uf-tabs-trigger value="password">Password</uf-tabs-trigger>
        <uf-tabs-trigger value="billing" [disabled]="true">Billing</uf-tabs-trigger>
      </uf-tabs-list>
      <uf-tabs-content value="account">Change your account details here.</uf-tabs-content>
      <uf-tabs-content value="password">Change your password here.</uf-tabs-content>
      <uf-tabs-content value="billing">Billing is coming soon.</uf-tabs-content>
    </uf-tabs>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/astro";
---

<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
    <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Change your account details here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
  <TabsContent value="billing">Billing is coming soon.</TabsContent>
</Tabs>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Tabs

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `string` | `""` | The tab selected at first, when the `value` model isn't bound. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the component is laid out in. |
| `syncKey` | `string` | — | Sync the active tab with a URL search param of this name, so the selected tab survives reloads and can be shared as a link. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The selected tab's `value`. |

Angular selector: `<uf-tabs>`

### TabsContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | The `value` of the tab that shows this panel. |

\* Required.

Angular selector: `<uf-tabs-content>`

### TabsList

Angular selector: `<uf-tabs-list>`

### TabsTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | Identifies this tab in the Tabs' value. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

Angular selector: `<uf-tabs-trigger>`
