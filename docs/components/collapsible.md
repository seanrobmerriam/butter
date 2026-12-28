---
title: Collapsible
description: "Shows and hides a single region of content."
---

## Usage

`CollapsibleTrigger` is a button that takes Button's `variant` (default `ghost`) and `size`, and tells screen readers whether the content is open. Bind the `open` model, or set `defaultOpen` to start open.

::example{name="collapsible/usage"}

## Open at first

`defaultOpen` starts the content open, and `disabled` locks it as it is.

::example{name="collapsible/open-at-first"}

Shows and hides its CollapsibleContent when its CollapsibleTrigger is clicked (the `open` model).

## Import

:::frameworks

**React**

```ts
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/react";

export function Example() {
  return (
    <Collapsible className="max-w-sm">
      <CollapsibleTrigger variant="outline">Show advanced settings</CollapsibleTrigger>
      <CollapsibleContent>
        <p className="pt-3 text-sm">These settings are for experienced users.</p>
      </CollapsibleContent>
    </Collapsible>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/vue";
</script>

<template>
  <Collapsible class="max-w-sm">
    <CollapsibleTrigger variant="outline">Show advanced settings</CollapsibleTrigger>
    <CollapsibleContent>
      <p class="pt-3 text-sm">These settings are for experienced users.</p>
    </CollapsibleContent>
  </Collapsible>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/svelte";
</script>

<Collapsible class="max-w-sm">
  <CollapsibleTrigger variant="outline">Show advanced settings</CollapsibleTrigger>
  <CollapsibleContent>
    <p class="pt-3 text-sm">These settings are for experienced users.</p>
  </CollapsibleContent>
</Collapsible>
```

**Solid**

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Collapsible class="max-w-sm">
      <CollapsibleTrigger variant="outline">Show advanced settings</CollapsibleTrigger>
      <CollapsibleContent>
        <p class="pt-3 text-sm">These settings are for experienced users.</p>
      </CollapsibleContent>
    </Collapsible>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Collapsible class="max-w-sm">
      <CollapsibleTrigger variant="outline">Show advanced settings</CollapsibleTrigger>
      <CollapsibleContent>
        <p class="pt-3 text-sm">These settings are for experienced users.</p>
      </CollapsibleContent>
    </Collapsible>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Collapsible, CollapsibleContent, CollapsibleTrigger],
  template: `
    <uf-collapsible class="max-w-sm">
      <uf-collapsible-trigger variant="outline">Show advanced settings</uf-collapsible-trigger>
      <uf-collapsible-content>
        <p class="pt-3 text-sm">These settings are for experienced users.</p>
      </uf-collapsible-content>
    </uf-collapsible>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/astro";
---

<Collapsible class="max-w-sm">
  <CollapsibleTrigger variant="outline">Show advanced settings</CollapsibleTrigger>
  <CollapsibleContent>
    <p class="pt-3 text-sm">These settings are for experienced users.</p>
  </CollapsibleContent>
</Collapsible>
```

:::

## Open at first code

:::frameworks

**React**

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/react";

export function Example() {
  return (
    <Collapsible defaultOpen className="max-w-sm">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">3 people starred this</span>
        <CollapsibleTrigger size="sm">Toggle</CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          <li>Ada</li>
          <li>Grace</li>
          <li>Linus</li>
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/vue";
</script>

<template>
  <Collapsible defaultOpen class="max-w-sm">
    <div class="flex items-center justify-between gap-4">
      <span class="text-sm font-medium">3 people starred this</span>
      <CollapsibleTrigger size="sm">Toggle</CollapsibleTrigger>
    </div>
    <CollapsibleContent>
      <ul class="mt-2 space-y-1 text-sm text-muted-foreground">
        <li>Ada</li>
        <li>Grace</li>
        <li>Linus</li>
      </ul>
    </CollapsibleContent>
  </Collapsible>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/svelte";
</script>

<Collapsible defaultOpen class="max-w-sm">
  <div class="flex items-center justify-between gap-4">
    <span class="text-sm font-medium">3 people starred this</span>
    <CollapsibleTrigger size="sm">Toggle</CollapsibleTrigger>
  </div>
  <CollapsibleContent>
    <ul class="mt-2 space-y-1 text-sm text-muted-foreground">
      <li>Ada</li>
      <li>Grace</li>
      <li>Linus</li>
    </ul>
  </CollapsibleContent>
</Collapsible>
```

**Solid**

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Collapsible defaultOpen class="max-w-sm">
      <div class="flex items-center justify-between gap-4">
        <span class="text-sm font-medium">3 people starred this</span>
        <CollapsibleTrigger size="sm">Toggle</CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <ul class="mt-2 space-y-1 text-sm text-muted-foreground">
          <li>Ada</li>
          <li>Grace</li>
          <li>Linus</li>
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Collapsible defaultOpen class="max-w-sm">
      <div class="flex items-center justify-between gap-4">
        <span class="text-sm font-medium">3 people starred this</span>
        <CollapsibleTrigger size="sm">Toggle</CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <ul class="mt-2 space-y-1 text-sm text-muted-foreground">
          <li>Ada</li>
          <li>Grace</li>
          <li>Linus</li>
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Collapsible, CollapsibleContent, CollapsibleTrigger],
  template: `
    <uf-collapsible [defaultOpen]="true" class="max-w-sm">
      <div class="flex items-center justify-between gap-4">
        <span class="text-sm font-medium">3 people starred this</span>
        <uf-collapsible-trigger size="sm">Toggle</uf-collapsible-trigger>
      </div>
      <uf-collapsible-content>
        <ul class="mt-2 space-y-1 text-sm text-muted-foreground">
          <li>Ada</li>
          <li>Grace</li>
          <li>Linus</li>
        </ul>
      </uf-collapsible-content>
    </uf-collapsible>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/astro";
---

<Collapsible defaultOpen class="max-w-sm">
  <div class="flex items-center justify-between gap-4">
    <span class="text-sm font-medium">3 people starred this</span>
    <CollapsibleTrigger size="sm">Toggle</CollapsibleTrigger>
  </div>
  <CollapsibleContent>
    <ul class="mt-2 space-y-1 text-sm text-muted-foreground">
      <li>Ada</li>
      <li>Grace</li>
      <li>Linus</li>
    </ul>
  </CollapsibleContent>
</Collapsible>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-state`, `data-disabled`, `data-variant` and `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="collapsible"][data-state="open"] {
  /* your styles */
}
```

## API reference

### Collapsible

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Open at first, when the `open` model isn't bound. |
| `disabled` | `boolean` | `false` | Stops the trigger from opening or closing it. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"collapsible"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the part is open. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-collapsible>`

### CollapsibleContent

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"collapsible-content"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the collapsible is open. |

Angular selector: `<uf-collapsible-content>`

### CollapsibleTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"ghost"` | Button's variants (default: ghost). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Button's sizes: xs, sm, default, lg or xl. |
| `unstyled` | `boolean` | `false` | Leaves out Button's styles, for a trigger you style yourself, such as a whole header row. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"collapsible-trigger"` | Names the part, on its root element. |
| `data-state` | `"open" \| "closed"` | Whether the collapsible is open. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-collapsible-trigger>`
