---
title: Card
description: "A container that groups related content and actions."
---

## Usage

Put `CardTitle`, `CardDescription` and an optional `CardAction` in a `CardHeader`, then a `CardContent` and a `CardFooter`. Every part is optional. Give `CardTitle` a `level` to make it a heading for screen readers.

::example{name="card/usage"}

## Sizes

`size` sets the padding and the gap between parts: `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="card/sizes"}

## Content only

The card spaces whatever parts it holds, so content alone gets the same padding on every side.

::example{name="card/content-only"}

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

## Usage code

:::frameworks

**React**

```tsx
import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@butterui/react";

export function Example() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle level={3}>Team plan</CardTitle>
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
  <Card class="w-full max-w-sm">
    <CardHeader>
      <CardTitle :level="3">Team plan</CardTitle>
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

<Card class="w-full max-w-sm">
  <CardHeader>
    <CardTitle level={3}>Team plan</CardTitle>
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
    <Card class="w-full max-w-sm">
      <CardHeader>
        <CardTitle level={3}>Team plan</CardTitle>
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
    <Card class="w-full max-w-sm">
      <CardHeader>
        <CardTitle level={3}>Team plan</CardTitle>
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
    <uf-card class="w-full max-w-sm">
      <uf-card-header>
        <uf-card-title [level]="3">Team plan</uf-card-title>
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

<Card class="w-full max-w-sm">
  <CardHeader>
    <CardTitle level={3}>Team plan</CardTitle>
    <CardDescription>For growing teams that need more seats.</CardDescription>
    <CardAction><Badge>Popular</Badge></CardAction>
  </CardHeader>
  <CardContent><p>$24 per seat, billed monthly.</p></CardContent>
  <CardFooter><Button class="w-full">Upgrade</Button></CardFooter>
</Card>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@butterui/react";

export function Example() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Card size="sm" className="w-56">
        <CardHeader>
          <CardTitle>Small</CardTitle>
          <CardDescription>Compact padding.</CardDescription>
        </CardHeader>
        <CardContent><p className="text-sm">For dense lists and sidebars.</p></CardContent>
      </Card>
      <Card size="lg" className="w-64">
        <CardHeader>
          <CardTitle>Large</CardTitle>
          <CardDescription>Roomier padding.</CardDescription>
        </CardHeader>
        <CardContent><p className="text-sm">For a feature or a hero card.</p></CardContent>
      </Card>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-wrap items-start gap-4">
    <Card size="sm" class="w-56">
      <CardHeader>
        <CardTitle>Small</CardTitle>
        <CardDescription>Compact padding.</CardDescription>
      </CardHeader>
      <CardContent><p class="text-sm">For dense lists and sidebars.</p></CardContent>
    </Card>
    <Card size="lg" class="w-64">
      <CardHeader>
        <CardTitle>Large</CardTitle>
        <CardDescription>Roomier padding.</CardDescription>
      </CardHeader>
      <CardContent><p class="text-sm">For a feature or a hero card.</p></CardContent>
    </Card>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@butterui/svelte";
</script>

<div class="flex flex-wrap items-start gap-4">
  <Card size="sm" class="w-56">
    <CardHeader>
      <CardTitle>Small</CardTitle>
      <CardDescription>Compact padding.</CardDescription>
    </CardHeader>
    <CardContent><p class="text-sm">For dense lists and sidebars.</p></CardContent>
  </Card>
  <Card size="lg" class="w-64">
    <CardHeader>
      <CardTitle>Large</CardTitle>
      <CardDescription>Roomier padding.</CardDescription>
    </CardHeader>
    <CardContent><p class="text-sm">For a feature or a hero card.</p></CardContent>
  </Card>
</div>
```

**Solid**

```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex flex-wrap items-start gap-4">
      <Card size="sm" class="w-56">
        <CardHeader>
          <CardTitle>Small</CardTitle>
          <CardDescription>Compact padding.</CardDescription>
        </CardHeader>
        <CardContent><p class="text-sm">For dense lists and sidebars.</p></CardContent>
      </Card>
      <Card size="lg" class="w-64">
        <CardHeader>
          <CardTitle>Large</CardTitle>
          <CardDescription>Roomier padding.</CardDescription>
        </CardHeader>
        <CardContent><p class="text-sm">For a feature or a hero card.</p></CardContent>
      </Card>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex flex-wrap items-start gap-4">
      <Card size="sm" class="w-56">
        <CardHeader>
          <CardTitle>Small</CardTitle>
          <CardDescription>Compact padding.</CardDescription>
        </CardHeader>
        <CardContent><p class="text-sm">For dense lists and sidebars.</p></CardContent>
      </Card>
      <Card size="lg" class="w-64">
        <CardHeader>
          <CardTitle>Large</CardTitle>
          <CardDescription>Roomier padding.</CardDescription>
        </CardHeader>
        <CardContent><p class="text-sm">For a feature or a hero card.</p></CardContent>
      </Card>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Card, CardContent, CardDescription, CardHeader, CardTitle],
  template: `
    <div class="flex flex-wrap items-start gap-4">
      <uf-card size="sm" class="w-56">
        <uf-card-header>
          <uf-card-title>Small</uf-card-title>
          <uf-card-description>Compact padding.</uf-card-description>
        </uf-card-header>
        <uf-card-content><p class="text-sm">For dense lists and sidebars.</p></uf-card-content>
      </uf-card>
      <uf-card size="lg" class="w-64">
        <uf-card-header>
          <uf-card-title>Large</uf-card-title>
          <uf-card-description>Roomier padding.</uf-card-description>
        </uf-card-header>
        <uf-card-content><p class="text-sm">For a feature or a hero card.</p></uf-card-content>
      </uf-card>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@butterui/astro";
---

<div class="flex flex-wrap items-start gap-4">
  <Card size="sm" class="w-56">
    <CardHeader>
      <CardTitle>Small</CardTitle>
      <CardDescription>Compact padding.</CardDescription>
    </CardHeader>
    <CardContent><p class="text-sm">For dense lists and sidebars.</p></CardContent>
  </Card>
  <Card size="lg" class="w-64">
    <CardHeader>
      <CardTitle>Large</CardTitle>
      <CardDescription>Roomier padding.</CardDescription>
    </CardHeader>
    <CardContent><p class="text-sm">For a feature or a hero card.</p></CardContent>
  </Card>
</div>
```

:::

## Content only code

:::frameworks

**React**

```tsx
import { Button, Card, CardContent, CardFooter } from "@butterui/react";

export function Example() {
  return (
    <Card className="w-full max-w-sm">
      <CardContent>
        <p className="text-sm">
          Your trial ends in 3 days. Add a payment method to keep your projects.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Add payment</Button>
        <Button size="sm" variant="ghost">Later</Button>
      </CardFooter>
    </Card>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Card, CardContent, CardFooter } from "@butterui/vue";
</script>

<template>
  <Card class="w-full max-w-sm">
    <CardContent>
      <p class="text-sm">
        Your trial ends in 3 days. Add a payment method to keep your projects.
      </p>
    </CardContent>
    <CardFooter class="gap-2">
      <Button size="sm">Add payment</Button>
      <Button size="sm" variant="ghost">Later</Button>
    </CardFooter>
  </Card>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Card, CardContent, CardFooter } from "@butterui/svelte";
</script>

<Card class="w-full max-w-sm">
  <CardContent>
    <p class="text-sm">
      Your trial ends in 3 days. Add a payment method to keep your projects.
    </p>
  </CardContent>
  <CardFooter class="gap-2">
    <Button size="sm">Add payment</Button>
    <Button size="sm" variant="ghost">Later</Button>
  </CardFooter>
</Card>
```

**Solid**

```tsx
import { Button, Card, CardContent, CardFooter } from "@butterui/solid";

export function Example() {
  return (
    <Card class="w-full max-w-sm">
      <CardContent>
        <p class="text-sm">
          Your trial ends in 3 days. Add a payment method to keep your projects.
        </p>
      </CardContent>
      <CardFooter class="gap-2">
        <Button size="sm">Add payment</Button>
        <Button size="sm" variant="ghost">Later</Button>
      </CardFooter>
    </Card>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Card, CardContent, CardFooter } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Card class="w-full max-w-sm">
      <CardContent>
        <p class="text-sm">
          Your trial ends in 3 days. Add a payment method to keep your projects.
        </p>
      </CardContent>
      <CardFooter class="gap-2">
        <Button size="sm">Add payment</Button>
        <Button size="sm" variant="ghost">Later</Button>
      </CardFooter>
    </Card>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Card, CardContent, CardFooter } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, Card, CardContent, CardFooter],
  template: `
    <uf-card class="w-full max-w-sm">
      <uf-card-content>
        <p class="text-sm">
          Your trial ends in 3 days. Add a payment method to keep your projects.
        </p>
      </uf-card-content>
      <uf-card-footer class="gap-2">
        <uf-button size="sm">Add payment</uf-button>
        <uf-button size="sm" variant="ghost">Later</uf-button>
      </uf-card-footer>
    </uf-card>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button, Card, CardContent, CardFooter } from "@butterui/astro";
---

<Card class="w-full max-w-sm">
  <CardContent>
    <p class="text-sm">
      Your trial ends in 3 days. Add a payment method to keep your projects.
    </p>
  </CardContent>
  <CardFooter class="gap-2">
    <Button size="sm">Add payment</Button>
    <Button size="sm" variant="ghost">Later</Button>
  </CardFooter>
</Card>
```

:::

## Parts

| Part | What it is |
| --- | --- |
| `Card` | The bordered container. Spaces its parts evenly. |
| `CardHeader` | Holds the title, description and action, at the top. |
| `CardTitle` | The card's title. Give it a `level` to make it a heading. |
| `CardDescription` | Muted supporting text below the title. |
| `CardAction` | A button, badge or menu at the top right of the header. |
| `CardContent` | The card's main content. |
| `CardFooter` | A row of actions at the bottom. Add `border-t` to divide it from the content. |

## Styling

Each part has a `data-slot`, and this component also sets `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="card"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Card

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Sets the card's padding and the gap between its parts. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"card"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-card>`

### CardAction

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"card-action"` | Names the part, on its root element. |

Angular selector: `<uf-card-action>`

### CardContent

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"card-content"` | Names the part, on its root element. |

Angular selector: `<uf-card-content>`

### CardDescription

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"card-description"` | Names the part, on its root element. |

Angular selector: `<uf-card-description>`

### CardFooter

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"card-footer"` | Names the part, on its root element. |

Angular selector: `<uf-card-footer>`

### CardHeader

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"card-header"` | Names the part, on its root element. |

Angular selector: `<uf-card-header>`

### CardTitle

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | — | Makes the title a heading of this level for screen readers. Without it, the title is plain text. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"card-title"` | Names the part, on its root element. |

Angular selector: `<uf-card-title>`
