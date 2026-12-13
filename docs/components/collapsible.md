---
title: Collapsible
description: "Shows and hides a single region of content."
---

::example{name="collapsible/usage"}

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

## Code

:::frameworks

**React**

```tsx
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/react";

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger>
        <Button variant="ghost">Show advanced settings</Button>
      </CollapsibleTrigger>
      <CollapsibleContent><p>These settings are for experienced users.</p></CollapsibleContent>
    </Collapsible>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/vue";
</script>

<template>
  <Collapsible>
    <CollapsibleTrigger>
      <Button variant="ghost">Show advanced settings</Button>
    </CollapsibleTrigger>
    <CollapsibleContent><p>These settings are for experienced users.</p></CollapsibleContent>
  </Collapsible>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/svelte";
</script>

<Collapsible>
  <CollapsibleTrigger>
    <Button variant="ghost">Show advanced settings</Button>
  </CollapsibleTrigger>
  <CollapsibleContent><p>These settings are for experienced users.</p></CollapsibleContent>
</Collapsible>
```

**Solid**

```tsx
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger>
        <Button variant="ghost">Show advanced settings</Button>
      </CollapsibleTrigger>
      <CollapsibleContent><p>These settings are for experienced users.</p></CollapsibleContent>
    </Collapsible>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Collapsible>
      <CollapsibleTrigger>
        <Button variant="ghost">Show advanced settings</Button>
      </CollapsibleTrigger>
      <CollapsibleContent><p>These settings are for experienced users.</p></CollapsibleContent>
    </Collapsible>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, Collapsible, CollapsibleContent, CollapsibleTrigger],
  template: `
    <uf-collapsible>
      <uf-collapsible-trigger>
        <uf-button variant="ghost">Show advanced settings</uf-button>
      </uf-collapsible-trigger>
      <uf-collapsible-content>
        <p>These settings are for experienced users.</p>
      </uf-collapsible-content>
    </uf-collapsible>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/astro";
---

<Collapsible>
  <CollapsibleTrigger>
    <Button variant="ghost">Show advanced settings</Button>
  </CollapsibleTrigger>
  <CollapsibleContent><p>These settings are for experienced users.</p></CollapsibleContent>
</Collapsible>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Collapsible

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `onOpenChange` | Whether it's open. |

Angular selector: `<uf-collapsible>`

### CollapsibleContent

Angular selector: `<uf-collapsible-content>`

### CollapsibleTrigger

Angular selector: `<uf-collapsible-trigger>`
