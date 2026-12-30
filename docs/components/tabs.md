---
title: Tabs
description: "Switches between panels of content, one visible at a time."
---

## Usage

Pair each `TabsTrigger` with a `TabsContent` of the same `value`. Left and Right move between tabs and select them, Home and End jump to the ends. Set `syncKey` to keep the selected tab in a URL search parameter, so it survives reloads and can be shared.

::example{name="tabs/usage"}

## Line

`variant="line"` on `TabsList` underlines the selected tab instead of raising it.

::example{name="tabs/line"}

## Vertical

With `orientation="vertical"` the list sits beside the panels, and Up and Down move between tabs.

::example{name="tabs/vertical"}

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

## Usage code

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

## Line code

:::frameworks

**React**

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/react";

export function Example() {
  return (
    <Tabs defaultValue="overview">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">A summary of the project.</TabsContent>
      <TabsContent value="activity">Recent changes and comments.</TabsContent>
      <TabsContent value="settings">Names, members and permissions.</TabsContent>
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
  <Tabs defaultValue="overview">
    <TabsList variant="line">
      <TabsTrigger value="overview">Overview</TabsTrigger>
      <TabsTrigger value="activity">Activity</TabsTrigger>
      <TabsTrigger value="settings">Settings</TabsTrigger>
    </TabsList>
    <TabsContent value="overview">A summary of the project.</TabsContent>
    <TabsContent value="activity">Recent changes and comments.</TabsContent>
    <TabsContent value="settings">Names, members and permissions.</TabsContent>
  </Tabs>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/svelte";
</script>

<Tabs defaultValue="overview">
  <TabsList variant="line">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">A summary of the project.</TabsContent>
  <TabsContent value="activity">Recent changes and comments.</TabsContent>
  <TabsContent value="settings">Names, members and permissions.</TabsContent>
</Tabs>
```

**Solid**

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Tabs defaultValue="overview">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">A summary of the project.</TabsContent>
      <TabsContent value="activity">Recent changes and comments.</TabsContent>
      <TabsContent value="settings">Names, members and permissions.</TabsContent>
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
    <Tabs defaultValue="overview">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">A summary of the project.</TabsContent>
      <TabsContent value="activity">Recent changes and comments.</TabsContent>
      <TabsContent value="settings">Names, members and permissions.</TabsContent>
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
    <uf-tabs defaultValue="overview">
      <uf-tabs-list variant="line">
        <uf-tabs-trigger value="overview">Overview</uf-tabs-trigger>
        <uf-tabs-trigger value="activity">Activity</uf-tabs-trigger>
        <uf-tabs-trigger value="settings">Settings</uf-tabs-trigger>
      </uf-tabs-list>
      <uf-tabs-content value="overview">A summary of the project.</uf-tabs-content>
      <uf-tabs-content value="activity">Recent changes and comments.</uf-tabs-content>
      <uf-tabs-content value="settings">Names, members and permissions.</uf-tabs-content>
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

<Tabs defaultValue="overview">
  <TabsList variant="line">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">A summary of the project.</TabsContent>
  <TabsContent value="activity">Recent changes and comments.</TabsContent>
  <TabsContent value="settings">Names, members and permissions.</TabsContent>
</Tabs>
```

:::

## Vertical code

:::frameworks

**React**

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/react";

export function Example() {
  return (
    <Tabs defaultValue="general" orientation="vertical">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="general">Language, time zone and theme.</TabsContent>
      <TabsContent value="security">Password and two-step sign-in.</TabsContent>
      <TabsContent value="notifications">Email and push alerts.</TabsContent>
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
  <Tabs defaultValue="general" orientation="vertical">
    <TabsList>
      <TabsTrigger value="general">General</TabsTrigger>
      <TabsTrigger value="security">Security</TabsTrigger>
      <TabsTrigger value="notifications">Notifications</TabsTrigger>
    </TabsList>
    <TabsContent value="general">Language, time zone and theme.</TabsContent>
    <TabsContent value="security">Password and two-step sign-in.</TabsContent>
    <TabsContent value="notifications">Email and push alerts.</TabsContent>
  </Tabs>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/svelte";
</script>

<Tabs defaultValue="general" orientation="vertical">
  <TabsList>
    <TabsTrigger value="general">General</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
    <TabsTrigger value="notifications">Notifications</TabsTrigger>
  </TabsList>
  <TabsContent value="general">Language, time zone and theme.</TabsContent>
  <TabsContent value="security">Password and two-step sign-in.</TabsContent>
  <TabsContent value="notifications">Email and push alerts.</TabsContent>
</Tabs>
```

**Solid**

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Tabs defaultValue="general" orientation="vertical">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="general">Language, time zone and theme.</TabsContent>
      <TabsContent value="security">Password and two-step sign-in.</TabsContent>
      <TabsContent value="notifications">Email and push alerts.</TabsContent>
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
    <Tabs defaultValue="general" orientation="vertical">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="general">Language, time zone and theme.</TabsContent>
      <TabsContent value="security">Password and two-step sign-in.</TabsContent>
      <TabsContent value="notifications">Email and push alerts.</TabsContent>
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
    <uf-tabs defaultValue="general" orientation="vertical">
      <uf-tabs-list>
        <uf-tabs-trigger value="general">General</uf-tabs-trigger>
        <uf-tabs-trigger value="security">Security</uf-tabs-trigger>
        <uf-tabs-trigger value="notifications">Notifications</uf-tabs-trigger>
      </uf-tabs-list>
      <uf-tabs-content value="general">Language, time zone and theme.</uf-tabs-content>
      <uf-tabs-content value="security">Password and two-step sign-in.</uf-tabs-content>
      <uf-tabs-content value="notifications">Email and push alerts.</uf-tabs-content>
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

<Tabs defaultValue="general" orientation="vertical">
  <TabsList>
    <TabsTrigger value="general">General</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
    <TabsTrigger value="notifications">Notifications</TabsTrigger>
  </TabsList>
  <TabsContent value="general">Language, time zone and theme.</TabsContent>
  <TabsContent value="security">Password and two-step sign-in.</TabsContent>
  <TabsContent value="notifications">Email and push alerts.</TabsContent>
</Tabs>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-orientation`, `data-state`, `data-variant` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="tabs"][data-orientation="vertical"] {
  /* your styles */
}
```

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

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"tabs"` | Names the part, on its root element. |
| `data-orientation` | `"horizontal" \| "vertical"` | The `orientation` prop. |

Angular selector: `<uf-tabs>`

### TabsContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | The `value` of the tab that shows this panel. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"tabs-content"` | Names the part, on its root element. |
| `data-state` | `"active" \| "inactive"` | Whether its tab is selected. |

Angular selector: `<uf-tabs-content>`

### TabsList

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "line"` | `"default"` | `default` sets the tabs in a muted pill; `line` underlines the selected tab. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"tabs-list"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "line"` | The `variant` prop. |
| `data-orientation` | `"horizontal" \| "vertical"` | Its tabs' orientation. |

Angular selector: `<uf-tabs-list>`

### TabsTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | Identifies this tab in the Tabs' value. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"tabs-trigger"` | Names the part, on its root element. |
| `data-state` | `"active" \| "inactive"` | Whether the tab is selected. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-tabs-trigger>`
