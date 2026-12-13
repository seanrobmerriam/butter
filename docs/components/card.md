---
title: Card
description: "A container that groups related content and actions."
---

::example{name="card/usage"}

## Import

:::frameworks

**React**

```ts
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/react";
```

**Vue**

```ts
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/vue";
```

**Svelte**

```ts
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/svelte";
```

**Solid**

```ts
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/solid";
```

**Qwik**

```ts
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/qwik";
```

**Angular**

```ts
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/angular";
```

**Astro**

```ts
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/react";

export function Example() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>For growing teams that need more seats.</CardDescription>
        <CardAction><Badge>Popular</Badge></CardAction>
      </CardHeader>
      <CardContent><p>$24 per seat, billed monthly.</p></CardContent>
      <CardFooter><Button className="w-full">Upgrade</Button></CardFooter>
    </Card>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/vue";
</script>

<template>
  <Card class="max-w-sm">
    <CardHeader>
      <CardTitle>Team plan</CardTitle>
      <CardDescription>For growing teams that need more seats.</CardDescription>
      <CardAction><Badge>Popular</Badge></CardAction>
    </CardHeader>
    <CardContent><p>$24 per seat, billed monthly.</p></CardContent>
    <CardFooter><Button class="w-full">Upgrade</Button></CardFooter>
  </Card>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/svelte";
</script>

<Card class="max-w-sm">
  <CardHeader>
    <CardTitle>Team plan</CardTitle>
    <CardDescription>For growing teams that need more seats.</CardDescription>
    <CardAction><Badge>Popular</Badge></CardAction>
  </CardHeader>
  <CardContent><p>$24 per seat, billed monthly.</p></CardContent>
  <CardFooter><Button class="w-full">Upgrade</Button></CardFooter>
</Card>
```

**Solid**

```tsx
import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/solid";

export function Example() {
  return (
    <Card class="max-w-sm">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>For growing teams that need more seats.</CardDescription>
        <CardAction><Badge>Popular</Badge></CardAction>
      </CardHeader>
      <CardContent><p>$24 per seat, billed monthly.</p></CardContent>
      <CardFooter><Button class="w-full">Upgrade</Button></CardFooter>
    </Card>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Card class="max-w-sm">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>For growing teams that need more seats.</CardDescription>
        <CardAction><Badge>Popular</Badge></CardAction>
      </CardHeader>
      <CardContent><p>$24 per seat, billed monthly.</p></CardContent>
      <CardFooter><Button class="w-full">Upgrade</Button></CardFooter>
    </Card>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle],
  template: `
    <uf-card class="max-w-sm">
      <uf-card-header>
        <uf-card-title>Team plan</uf-card-title>
        <uf-card-description>For growing teams that need more seats.</uf-card-description>
        <uf-card-action><uf-badge>Popular</uf-badge></uf-card-action>
      </uf-card-header>
      <uf-card-content><p>$24 per seat, billed monthly.</p></uf-card-content>
      <uf-card-footer><uf-button class="w-full">Upgrade</uf-button></uf-card-footer>
    </uf-card>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/astro";
---

<Card class="max-w-sm">
  <CardHeader>
    <CardTitle>Team plan</CardTitle>
    <CardDescription>For growing teams that need more seats.</CardDescription>
    <CardAction><Badge>Popular</Badge></CardAction>
  </CardHeader>
  <CardContent><p>$24 per seat, billed monthly.</p></CardContent>
  <CardFooter><Button class="w-full">Upgrade</Button></CardFooter>
</Card>
```

:::

## API reference

### Card

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "sm"` | `"default"` | The component's size. |

Angular selector: `<uf-card>`

### CardAction

Angular selector: `<uf-card-action>`

### CardContent

Angular selector: `<uf-card-content>`

### CardDescription

Angular selector: `<uf-card-description>`

### CardFooter

Angular selector: `<uf-card-footer>`

### CardHeader

Angular selector: `<uf-card-header>`

### CardTitle

Angular selector: `<uf-card-title>`
