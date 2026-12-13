---
title: Empty
description: "A placeholder for when there's nothing to show yet, with a hint about what to do next."
---

::example{name="empty/usage"}

## Import

:::frameworks

**React**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/react";
```

**Vue**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/vue";
```

**Svelte**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/svelte";
```

**Solid**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/solid";
```

**Qwik**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/qwik";
```

**Angular**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/angular";
```

**Astro**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/react";
import { InboxIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon icon={InboxIcon} /></EmptyMedia>
        <EmptyTitle>No messages</EmptyTitle>
        <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button>Compose</Button></EmptyContent>
    </Empty>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/vue";
import { InboxIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon"><HugeIcon :icon="InboxIcon" /></EmptyMedia>
      <EmptyTitle>No messages</EmptyTitle>
      <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent><Button>Compose</Button></EmptyContent>
  </Empty>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/svelte";
  import { InboxIcon } from "@hugeicons/core-free-icons";
</script>

<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><HugeIcon icon={InboxIcon} /></EmptyMedia>
    <EmptyTitle>No messages</EmptyTitle>
    <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button>Compose</Button></EmptyContent>
</Empty>
```

**Solid**

```tsx
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/solid";
import { InboxIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon icon={InboxIcon} /></EmptyMedia>
        <EmptyTitle>No messages</EmptyTitle>
        <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button>Compose</Button></EmptyContent>
    </Empty>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/qwik";
import { InboxIcon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon icon={InboxIcon} /></EmptyMedia>
        <EmptyTitle>No messages</EmptyTitle>
        <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button>Compose</Button></EmptyContent>
    </Empty>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/angular";
import { InboxIcon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon],
  template: `
    <uf-empty>
      <uf-empty-header>
        <uf-empty-media variant="icon"><uf-huge-icon [icon]="InboxIcon" /></uf-empty-media>
        <uf-empty-title>No messages</uf-empty-title>
        <uf-empty-description>When someone writes to you, it shows up here.</uf-empty-description>
      </uf-empty-header>
      <uf-empty-content><uf-button>Compose</uf-button></uf-empty-content>
    </uf-empty>
  `,
})
export class Example {
  protected readonly InboxIcon = InboxIcon;
}
```

**Astro**

```astro
---
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/astro";
import { InboxIcon } from "@hugeicons/core-free-icons";
---

<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><HugeIcon icon={InboxIcon} /></EmptyMedia>
    <EmptyTitle>No messages</EmptyTitle>
    <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button>Compose</Button></EmptyContent>
</Empty>
```

:::

## API reference

### Empty

Angular selector: `<uf-empty>`

### EmptyContent

Angular selector: `<uf-empty-content>`

### EmptyDescription

Angular selector: `<uf-empty-description>`

### EmptyHeader

Angular selector: `<uf-empty-header>`

### EmptyMedia

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "icon"` | `"default"` | The visual style. |

Angular selector: `<uf-empty-media>`

### EmptyTitle

Angular selector: `<uf-empty-title>`
