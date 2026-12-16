---
title: Tooltip
description: "A short label that appears while the pointer or focus is on an element."
---

::example{name="tooltip/usage"}

A tooltip that shows while the pointer or focus is on its TooltipTrigger, which it describes. The content sits inside this root, so moving the pointer from the trigger onto the content keeps it open. Escape closes it at once.

## Import

:::frameworks

**React**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/react";
import { PlusSignIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline" iconOnly aria-label="Add to library">
          <HugeIcon icon={PlusSignIcon} size="sm" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">Add to library</TooltipContent>
    </Tooltip>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/vue";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Tooltip>
    <TooltipTrigger>
      <Button variant="outline" iconOnly aria-label="Add to library">
        <HugeIcon :icon="PlusSignIcon" size="sm" />
      </Button>
    </TooltipTrigger>
    <TooltipContent side="top">Add to library</TooltipContent>
  </Tooltip>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/svelte";
  import { PlusSignIcon } from "@hugeicons/core-free-icons";
</script>

<Tooltip>
  <TooltipTrigger>
    <Button variant="outline" iconOnly aria-label="Add to library">
      <HugeIcon icon={PlusSignIcon} size="sm" />
    </Button>
  </TooltipTrigger>
  <TooltipContent side="top">Add to library</TooltipContent>
</Tooltip>
```

**Solid**

```tsx
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/solid";
import { PlusSignIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline" iconOnly aria-label="Add to library">
          <HugeIcon icon={PlusSignIcon} size="sm" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">Add to library</TooltipContent>
    </Tooltip>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/qwik";
import { PlusSignIcon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline" iconOnly aria-label="Add to library">
          <HugeIcon icon={PlusSignIcon} size="sm" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">Add to library</TooltipContent>
    </Tooltip>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/angular";
import { PlusSignIcon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger],
  template: `
    <uf-tooltip>
      <uf-tooltip-trigger>
        <uf-button
          variant="outline"
          [iconOnly]="true"
          [ufAttributes]="{ 'aria-label': 'Add to library' }"
        >
          <uf-huge-icon [icon]="PlusSignIcon" size="sm" />
        </uf-button>
      </uf-tooltip-trigger>
      <uf-tooltip-content side="top">Add to library</uf-tooltip-content>
    </uf-tooltip>
  `,
})
export class Example {
  protected readonly PlusSignIcon = PlusSignIcon;
}
```

**Astro**

```astro
---
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/astro";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
---

<Tooltip>
  <TooltipTrigger>
    <Button variant="outline" iconOnly aria-label="Add to library">
      <HugeIcon icon={PlusSignIcon} size="sm" />
    </Button>
  </TooltipTrigger>
  <TooltipContent side="top">Add to library</TooltipContent>
</Tooltip>
```

:::

## API reference

### Tooltip

Angular selector: `<uf-tooltip>`

### TooltipContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | The side of the trigger the panel opens on. |

Angular selector: `<uf-tooltip-content>`

### TooltipTrigger

Angular selector: `<uf-tooltip-trigger>`
