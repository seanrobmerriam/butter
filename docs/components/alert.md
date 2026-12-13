---
title: Alert
description: "A callout that draws attention to a short, important message."
---

## Usage

::example{name="alert/usage"}

## Variants

Use `variant` to signal the message's tone: `default`, `destructive`, `success`, `warning` or `info`.

::example{name="alert/variants"}

## Import

:::frameworks

**React**

```ts
import { Alert, AlertDescription, AlertTitle } from "@butterui/react";
```

**Vue**

```ts
import { Alert, AlertDescription, AlertTitle } from "@butterui/vue";
```

**Svelte**

```ts
import { Alert, AlertDescription, AlertTitle } from "@butterui/svelte";
```

**Solid**

```ts
import { Alert, AlertDescription, AlertTitle } from "@butterui/solid";
```

**Qwik**

```ts
import { Alert, AlertDescription, AlertTitle } from "@butterui/qwik";
```

**Angular**

```ts
import { Alert, AlertDescription, AlertTitle } from "@butterui/angular";
```

**Astro**

```ts
import { Alert, AlertDescription, AlertTitle } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Alert, AlertDescription, AlertTitle } from "@butterui/react";

export function Example() {
  return (
    <Alert>
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
    </Alert>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Alert, AlertDescription, AlertTitle } from "@butterui/vue";
</script>

<template>
  <Alert>
    <AlertTitle>Heads up</AlertTitle>
    <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
  </Alert>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Alert, AlertDescription, AlertTitle } from "@butterui/svelte";
</script>

<Alert>
  <AlertTitle>Heads up</AlertTitle>
  <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
</Alert>
```

**Solid**

```tsx
import { Alert, AlertDescription, AlertTitle } from "@butterui/solid";

export function Example() {
  return (
    <Alert>
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
    </Alert>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Alert, AlertDescription, AlertTitle } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Alert>
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
    </Alert>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Alert, AlertDescription, AlertTitle } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Alert, AlertDescription, AlertTitle],
  template: `
    <uf-alert>
      <uf-alert-title>Heads up</uf-alert-title>
      <uf-alert-description>
        You can add components to your app using the CLI.
      </uf-alert-description>
    </uf-alert>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Alert, AlertDescription, AlertTitle } from "@butterui/astro";
---

<Alert>
  <AlertTitle>Heads up</AlertTitle>
  <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
</Alert>
```

:::

## Variants code

:::frameworks

**React**

```tsx
import { Alert, AlertDescription, AlertTitle } from "@butterui/react";

export function Example() {
  return (
    <Alert variant="destructive">
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Your card was declined. Update your billing details and try again.
      </AlertDescription>
    </Alert>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Alert, AlertDescription, AlertTitle } from "@butterui/vue";
</script>

<template>
  <Alert variant="destructive">
    <AlertTitle>Payment failed</AlertTitle>
    <AlertDescription>
      Your card was declined. Update your billing details and try again.
    </AlertDescription>
  </Alert>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Alert, AlertDescription, AlertTitle } from "@butterui/svelte";
</script>

<Alert variant="destructive">
  <AlertTitle>Payment failed</AlertTitle>
  <AlertDescription>
    Your card was declined. Update your billing details and try again.
  </AlertDescription>
</Alert>
```

**Solid**

```tsx
import { Alert, AlertDescription, AlertTitle } from "@butterui/solid";

export function Example() {
  return (
    <Alert variant="destructive">
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Your card was declined. Update your billing details and try again.
      </AlertDescription>
    </Alert>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Alert, AlertDescription, AlertTitle } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Alert variant="destructive">
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Your card was declined. Update your billing details and try again.
      </AlertDescription>
    </Alert>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Alert, AlertDescription, AlertTitle } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Alert, AlertDescription, AlertTitle],
  template: `
    <uf-alert variant="destructive">
      <uf-alert-title>Payment failed</uf-alert-title>
      <uf-alert-description>
        Your card was declined. Update your billing details and try again.
      </uf-alert-description>
    </uf-alert>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Alert, AlertDescription, AlertTitle } from "@butterui/astro";
---

<Alert variant="destructive">
  <AlertTitle>Payment failed</AlertTitle>
  <AlertDescription>
    Your card was declined. Update your billing details and try again.
  </AlertDescription>
</Alert>
```

:::

## API reference

### Alert

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info"` | `"default"` | The visual style. |

Angular selector: `<uf-alert>`

### AlertDescription

Angular selector: `<uf-alert-description>`

### AlertTitle

Angular selector: `<uf-alert-title>`
