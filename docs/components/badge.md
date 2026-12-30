---
title: Badge
description: "A small label for a status, count or category."
---

## Usage

Pass `href` to render the badge as a link; only a link changes colour on hover.

::example{name="badge/usage"}

## Variants

`destructive`, `success`, `warning` and `info` are soft tints; add `-solid` for a filled version, as on Button.

::example{name="badge/variants"}

## Sizes

`size` takes the same names as Button. Set `pill` to round the ends fully.

::example{name="badge/sizes"}

## With an icon

The badge sizes icons to match. An icon goes where you put it; give it `data-icon="inline-start"` or `data-icon="inline-end"` to pin it to either end.

::example{name="badge/with-an-icon"}

## Import

:::frameworks

**React**

```ts
import { Badge } from "@butterui/react";
```

**Vue**

```ts
import { Badge } from "@butterui/vue";
```

**Svelte**

```ts
import { Badge } from "@butterui/svelte";
```

**Solid**

```ts
import { Badge } from "@butterui/solid";
```

**Qwik**

```ts
import { Badge } from "@butterui/qwik";
```

**Angular**

```ts
import { Badge } from "@butterui/angular";
```

**Astro**

```ts
import { Badge } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Badge } from "@butterui/react";

export function Example() {
  return (
    <>
      <Badge>New</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="outline" href="/changelog">v2.0</Badge>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Badge } from "@butterui/vue";
</script>

<template>
  <Badge>New</Badge>
  <Badge variant="success">Paid</Badge>
  <Badge variant="outline" href="/changelog">v2.0</Badge>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Badge } from "@butterui/svelte";
</script>

<Badge>New</Badge>
<Badge variant="success">Paid</Badge>
<Badge variant="outline" href="/changelog">v2.0</Badge>
```

**Solid**

```tsx
import { Badge } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Badge>New</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="outline" href="/changelog">v2.0</Badge>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Badge } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Badge>New</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="outline" href="/changelog">v2.0</Badge>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Badge } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Badge],
  template: `
    <uf-badge>New</uf-badge>
    <uf-badge variant="success">Paid</uf-badge>
    <uf-badge variant="outline" href="/changelog">v2.0</uf-badge>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Badge } from "@butterui/astro";
---

<Badge>New</Badge>
<Badge variant="success">Paid</Badge>
<Badge variant="outline" href="/changelog">v2.0</Badge>
```

:::

## Variants code

:::frameworks

**React**

```tsx
import { Badge } from "@butterui/react";

export function Example() {
  return (
    <>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="destructive-solid">Destructive solid</Badge>
      <Badge variant="success-solid">Success solid</Badge>
      <Badge variant="warning-solid">Warning solid</Badge>
      <Badge variant="info-solid">Info solid</Badge>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Badge } from "@butterui/vue";
</script>

<template>
  <Badge>Default</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="outline">Outline</Badge>
  <Badge variant="destructive">Destructive</Badge>
  <Badge variant="success">Success</Badge>
  <Badge variant="warning">Warning</Badge>
  <Badge variant="info">Info</Badge>
  <Badge variant="destructive-solid">Destructive solid</Badge>
  <Badge variant="success-solid">Success solid</Badge>
  <Badge variant="warning-solid">Warning solid</Badge>
  <Badge variant="info-solid">Info solid</Badge>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Badge } from "@butterui/svelte";
</script>

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="destructive-solid">Destructive solid</Badge>
<Badge variant="success-solid">Success solid</Badge>
<Badge variant="warning-solid">Warning solid</Badge>
<Badge variant="info-solid">Info solid</Badge>
```

**Solid**

```tsx
import { Badge } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="destructive-solid">Destructive solid</Badge>
      <Badge variant="success-solid">Success solid</Badge>
      <Badge variant="warning-solid">Warning solid</Badge>
      <Badge variant="info-solid">Info solid</Badge>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Badge } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="destructive-solid">Destructive solid</Badge>
      <Badge variant="success-solid">Success solid</Badge>
      <Badge variant="warning-solid">Warning solid</Badge>
      <Badge variant="info-solid">Info solid</Badge>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Badge } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Badge],
  template: `
    <uf-badge>Default</uf-badge>
    <uf-badge variant="secondary">Secondary</uf-badge>
    <uf-badge variant="outline">Outline</uf-badge>
    <uf-badge variant="destructive">Destructive</uf-badge>
    <uf-badge variant="success">Success</uf-badge>
    <uf-badge variant="warning">Warning</uf-badge>
    <uf-badge variant="info">Info</uf-badge>
    <uf-badge variant="destructive-solid">Destructive solid</uf-badge>
    <uf-badge variant="success-solid">Success solid</uf-badge>
    <uf-badge variant="warning-solid">Warning solid</uf-badge>
    <uf-badge variant="info-solid">Info solid</uf-badge>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Badge } from "@butterui/astro";
---

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="destructive-solid">Destructive solid</Badge>
<Badge variant="success-solid">Success solid</Badge>
<Badge variant="warning-solid">Warning solid</Badge>
<Badge variant="info-solid">Info solid</Badge>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Badge } from "@butterui/react";

export function Example() {
  return (
    <>
      <Badge size="xs">Extra small</Badge>
      <Badge size="sm">Small</Badge>
      <Badge>Default</Badge>
      <Badge size="lg">Large</Badge>
      <Badge size="xl">Extra large</Badge>
      <Badge variant="secondary" pill>Pill</Badge>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Badge } from "@butterui/vue";
</script>

<template>
  <Badge size="xs">Extra small</Badge>
  <Badge size="sm">Small</Badge>
  <Badge>Default</Badge>
  <Badge size="lg">Large</Badge>
  <Badge size="xl">Extra large</Badge>
  <Badge variant="secondary" pill>Pill</Badge>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Badge } from "@butterui/svelte";
</script>

<Badge size="xs">Extra small</Badge>
<Badge size="sm">Small</Badge>
<Badge>Default</Badge>
<Badge size="lg">Large</Badge>
<Badge size="xl">Extra large</Badge>
<Badge variant="secondary" pill>Pill</Badge>
```

**Solid**

```tsx
import { Badge } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Badge size="xs">Extra small</Badge>
      <Badge size="sm">Small</Badge>
      <Badge>Default</Badge>
      <Badge size="lg">Large</Badge>
      <Badge size="xl">Extra large</Badge>
      <Badge variant="secondary" pill>Pill</Badge>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Badge } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Badge size="xs">Extra small</Badge>
      <Badge size="sm">Small</Badge>
      <Badge>Default</Badge>
      <Badge size="lg">Large</Badge>
      <Badge size="xl">Extra large</Badge>
      <Badge variant="secondary" pill>Pill</Badge>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Badge } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Badge],
  template: `
    <uf-badge size="xs">Extra small</uf-badge>
    <uf-badge size="sm">Small</uf-badge>
    <uf-badge>Default</uf-badge>
    <uf-badge size="lg">Large</uf-badge>
    <uf-badge size="xl">Extra large</uf-badge>
    <uf-badge variant="secondary" [pill]="true">Pill</uf-badge>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Badge } from "@butterui/astro";
---

<Badge size="xs">Extra small</Badge>
<Badge size="sm">Small</Badge>
<Badge>Default</Badge>
<Badge size="lg">Large</Badge>
<Badge size="xl">Extra large</Badge>
<Badge variant="secondary" pill>Pill</Badge>
```

:::

## With an icon code

:::frameworks

**React**

```tsx
import { Badge, HugeIcon } from "@butterui/react";
import { CheckmarkCircle01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <>
      <Badge variant="success">
        <HugeIcon icon={CheckmarkCircle01Icon} />
        Verified
      </Badge>
      <Badge variant="outline" href="/changelog">
        Changelog
        <HugeIcon icon={ArrowRight01Icon} data-icon="inline-end" />
      </Badge>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Badge, HugeIcon } from "@butterui/vue";
import { CheckmarkCircle01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Badge variant="success">
    <HugeIcon :icon="CheckmarkCircle01Icon" />
    Verified
  </Badge>
  <Badge variant="outline" href="/changelog">
    Changelog
    <HugeIcon :icon="ArrowRight01Icon" data-icon="inline-end" />
  </Badge>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Badge, HugeIcon } from "@butterui/svelte";
  import { CheckmarkCircle01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
</script>

<Badge variant="success">
  <HugeIcon icon={CheckmarkCircle01Icon} />
  Verified
</Badge>
<Badge variant="outline" href="/changelog">
  Changelog
  <HugeIcon icon={ArrowRight01Icon} data-icon="inline-end" />
</Badge>
```

**Solid**

```tsx
import { Badge, HugeIcon } from "@butterui/solid";
import { CheckmarkCircle01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <>
      <Badge variant="success">
        <HugeIcon icon={CheckmarkCircle01Icon} />
        Verified
      </Badge>
      <Badge variant="outline" href="/changelog">
        Changelog
        <HugeIcon icon={ArrowRight01Icon} data-icon="inline-end" />
      </Badge>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Badge, HugeIcon } from "@butterui/qwik";
import { CheckmarkCircle01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <>
      <Badge variant="success">
        <HugeIcon icon={CheckmarkCircle01Icon} />
        Verified
      </Badge>
      <Badge variant="outline" href="/changelog">
        Changelog
        <HugeIcon icon={ArrowRight01Icon} data-icon="inline-end" />
      </Badge>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Badge, HugeIcon } from "@butterui/angular";
import { CheckmarkCircle01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Badge, HugeIcon],
  template: `
    <uf-badge variant="success">
      <uf-huge-icon [icon]="CheckmarkCircle01Icon" />
      Verified
    </uf-badge>
    <uf-badge variant="outline" href="/changelog">
      Changelog
      <uf-huge-icon
        [icon]="ArrowRight01Icon"
        [ufAttributes]="{ 'data-icon': 'inline-end' }"
      />
    </uf-badge>
  `,
})
export class Example {
  protected readonly CheckmarkCircle01Icon = CheckmarkCircle01Icon;
  protected readonly ArrowRight01Icon = ArrowRight01Icon;
}
```

**Astro**

```astro
---
import { Badge, HugeIcon } from "@butterui/astro";
import { CheckmarkCircle01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
---

<Badge variant="success">
  <HugeIcon icon={CheckmarkCircle01Icon} />
  Verified
</Badge>
<Badge variant="outline" href="/changelog">
  Changelog
  <HugeIcon icon={ArrowRight01Icon} data-icon="inline-end" />
</Badge>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-variant`, `data-size` and `data-pill`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="badge"][data-variant="outline"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary"` | `"default"` | The visual style. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |
| `pill` | `boolean` | `false` | Rounds the badge's ends fully. |
| `href` | `string` | — | Renders the badge as a link. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"badge"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-pill` | present or absent | Present when `pill` is true. |

Angular selector: `<uf-badge>`
