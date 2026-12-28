---
title: Alert
description: "A callout that draws attention to a short, important message."
---

## Usage

An alert is static by default, so screen readers read it in place. Set `announce` when the alert appears in response to something, such as a failed save, and it gets `role="alert"` so it's read out at once. Give `AlertTitle` a `level` to make it a heading.

::example{name="alert/usage"}

## Variants

`variant` signals the message's tone: `default`, `destructive`, `success`, `warning` or `info`, each with a `-solid` version for more emphasis.

::example{name="alert/variants"}

## With an icon

Pass an icon in the `icon` slot. It sits in its own column, lined up with the title, and takes the variant's colour.

::example{name="alert/with-an-icon"}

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
    <Alert className="max-w-md">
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
  <Alert class="max-w-md">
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

<Alert class="max-w-md">
  <AlertTitle>Heads up</AlertTitle>
  <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
</Alert>
```

**Solid**

```tsx
import { Alert, AlertDescription, AlertTitle } from "@butterui/solid";

export function Example() {
  return (
    <Alert class="max-w-md">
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
    <Alert class="max-w-md">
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
    <uf-alert class="max-w-md">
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

<Alert class="max-w-md">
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
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert variant="default">
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Your changes sync across devices.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>Your card was declined.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Saved</AlertTitle>
        <AlertDescription>Your profile is up to date.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>You've used 90% of your space.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <AlertTitle>New version</AlertTitle>
        <AlertDescription>Reload to get the latest features.</AlertDescription>
      </Alert>
      <Alert variant="destructive-solid">
        <AlertTitle>Account locked</AlertTitle>
        <AlertDescription>Too many sign-in attempts.</AlertDescription>
      </Alert>
      <Alert variant="success-solid">
        <AlertTitle>Deployed</AlertTitle>
        <AlertDescription>Your site is live.</AlertDescription>
      </Alert>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Alert, AlertDescription, AlertTitle } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <Alert variant="default">
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>Your changes sync across devices.</AlertDescription>
    </Alert>
    <Alert variant="destructive">
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>Your card was declined.</AlertDescription>
    </Alert>
    <Alert variant="success">
      <AlertTitle>Saved</AlertTitle>
      <AlertDescription>Your profile is up to date.</AlertDescription>
    </Alert>
    <Alert variant="warning">
      <AlertTitle>Storage almost full</AlertTitle>
      <AlertDescription>You've used 90% of your space.</AlertDescription>
    </Alert>
    <Alert variant="info">
      <AlertTitle>New version</AlertTitle>
      <AlertDescription>Reload to get the latest features.</AlertDescription>
    </Alert>
    <Alert variant="destructive-solid">
      <AlertTitle>Account locked</AlertTitle>
      <AlertDescription>Too many sign-in attempts.</AlertDescription>
    </Alert>
    <Alert variant="success-solid">
      <AlertTitle>Deployed</AlertTitle>
      <AlertDescription>Your site is live.</AlertDescription>
    </Alert>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Alert, AlertDescription, AlertTitle } from "@butterui/svelte";
</script>

<div class="flex w-full max-w-md flex-col gap-3">
  <Alert variant="default">
    <AlertTitle>Heads up</AlertTitle>
    <AlertDescription>Your changes sync across devices.</AlertDescription>
  </Alert>
  <Alert variant="destructive">
    <AlertTitle>Payment failed</AlertTitle>
    <AlertDescription>Your card was declined.</AlertDescription>
  </Alert>
  <Alert variant="success">
    <AlertTitle>Saved</AlertTitle>
    <AlertDescription>Your profile is up to date.</AlertDescription>
  </Alert>
  <Alert variant="warning">
    <AlertTitle>Storage almost full</AlertTitle>
    <AlertDescription>You've used 90% of your space.</AlertDescription>
  </Alert>
  <Alert variant="info">
    <AlertTitle>New version</AlertTitle>
    <AlertDescription>Reload to get the latest features.</AlertDescription>
  </Alert>
  <Alert variant="destructive-solid">
    <AlertTitle>Account locked</AlertTitle>
    <AlertDescription>Too many sign-in attempts.</AlertDescription>
  </Alert>
  <Alert variant="success-solid">
    <AlertTitle>Deployed</AlertTitle>
    <AlertDescription>Your site is live.</AlertDescription>
  </Alert>
</div>
```

**Solid**

```tsx
import { Alert, AlertDescription, AlertTitle } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full max-w-md flex-col gap-3">
      <Alert variant="default">
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Your changes sync across devices.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>Your card was declined.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Saved</AlertTitle>
        <AlertDescription>Your profile is up to date.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>You've used 90% of your space.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <AlertTitle>New version</AlertTitle>
        <AlertDescription>Reload to get the latest features.</AlertDescription>
      </Alert>
      <Alert variant="destructive-solid">
        <AlertTitle>Account locked</AlertTitle>
        <AlertDescription>Too many sign-in attempts.</AlertDescription>
      </Alert>
      <Alert variant="success-solid">
        <AlertTitle>Deployed</AlertTitle>
        <AlertDescription>Your site is live.</AlertDescription>
      </Alert>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Alert, AlertDescription, AlertTitle } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-md flex-col gap-3">
      <Alert variant="default">
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Your changes sync across devices.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>Your card was declined.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Saved</AlertTitle>
        <AlertDescription>Your profile is up to date.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>You've used 90% of your space.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <AlertTitle>New version</AlertTitle>
        <AlertDescription>Reload to get the latest features.</AlertDescription>
      </Alert>
      <Alert variant="destructive-solid">
        <AlertTitle>Account locked</AlertTitle>
        <AlertDescription>Too many sign-in attempts.</AlertDescription>
      </Alert>
      <Alert variant="success-solid">
        <AlertTitle>Deployed</AlertTitle>
        <AlertDescription>Your site is live.</AlertDescription>
      </Alert>
    </div>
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
    <div class="flex w-full max-w-md flex-col gap-3">
      <uf-alert variant="default">
        <uf-alert-title>Heads up</uf-alert-title>
        <uf-alert-description>Your changes sync across devices.</uf-alert-description>
      </uf-alert>
      <uf-alert variant="destructive">
        <uf-alert-title>Payment failed</uf-alert-title>
        <uf-alert-description>Your card was declined.</uf-alert-description>
      </uf-alert>
      <uf-alert variant="success">
        <uf-alert-title>Saved</uf-alert-title>
        <uf-alert-description>Your profile is up to date.</uf-alert-description>
      </uf-alert>
      <uf-alert variant="warning">
        <uf-alert-title>Storage almost full</uf-alert-title>
        <uf-alert-description>You've used 90% of your space.</uf-alert-description>
      </uf-alert>
      <uf-alert variant="info">
        <uf-alert-title>New version</uf-alert-title>
        <uf-alert-description>Reload to get the latest features.</uf-alert-description>
      </uf-alert>
      <uf-alert variant="destructive-solid">
        <uf-alert-title>Account locked</uf-alert-title>
        <uf-alert-description>Too many sign-in attempts.</uf-alert-description>
      </uf-alert>
      <uf-alert variant="success-solid">
        <uf-alert-title>Deployed</uf-alert-title>
        <uf-alert-description>Your site is live.</uf-alert-description>
      </uf-alert>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Alert, AlertDescription, AlertTitle } from "@butterui/astro";
---

<div class="flex w-full max-w-md flex-col gap-3">
  <Alert variant="default">
    <AlertTitle>Heads up</AlertTitle>
    <AlertDescription>Your changes sync across devices.</AlertDescription>
  </Alert>
  <Alert variant="destructive">
    <AlertTitle>Payment failed</AlertTitle>
    <AlertDescription>Your card was declined.</AlertDescription>
  </Alert>
  <Alert variant="success">
    <AlertTitle>Saved</AlertTitle>
    <AlertDescription>Your profile is up to date.</AlertDescription>
  </Alert>
  <Alert variant="warning">
    <AlertTitle>Storage almost full</AlertTitle>
    <AlertDescription>You've used 90% of your space.</AlertDescription>
  </Alert>
  <Alert variant="info">
    <AlertTitle>New version</AlertTitle>
    <AlertDescription>Reload to get the latest features.</AlertDescription>
  </Alert>
  <Alert variant="destructive-solid">
    <AlertTitle>Account locked</AlertTitle>
    <AlertDescription>Too many sign-in attempts.</AlertDescription>
  </Alert>
  <Alert variant="success-solid">
    <AlertTitle>Deployed</AlertTitle>
    <AlertDescription>Your site is live.</AlertDescription>
  </Alert>
</div>
```

:::

## With an icon code

:::frameworks

**React**

```tsx
import { Alert, AlertDescription, AlertTitle, HugeIcon } from "@butterui/react";
import { Alert02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert variant="warning" icon={<HugeIcon icon={Alert02Icon} />}>
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>
          You've used 90% of your space. Upgrade to keep uploading.
        </AlertDescription>
      </Alert>
      <Alert variant="info-solid" icon={<HugeIcon icon={InformationCircleIcon} />}>
        <AlertTitle>Scheduled maintenance</AlertTitle>
        <AlertDescription>
          The dashboard is read-only on Sunday from 2 to 3 AM UTC.
        </AlertDescription>
      </Alert>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Alert, AlertDescription, AlertTitle, HugeIcon } from "@butterui/vue";
import { Alert02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <Alert variant="warning">
      <AlertTitle>Storage almost full</AlertTitle>
      <AlertDescription>
        You've used 90% of your space. Upgrade to keep uploading.
      </AlertDescription>
      <template #icon>
        <HugeIcon :icon="Alert02Icon" />
      </template>
    </Alert>
    <Alert variant="info-solid">
      <AlertTitle>Scheduled maintenance</AlertTitle>
      <AlertDescription>
        The dashboard is read-only on Sunday from 2 to 3 AM UTC.
      </AlertDescription>
      <template #icon>
        <HugeIcon :icon="InformationCircleIcon" />
      </template>
    </Alert>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Alert, AlertDescription, AlertTitle, HugeIcon } from "@butterui/svelte";
  import { Alert02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
</script>

<div class="flex w-full max-w-md flex-col gap-3">
  <Alert variant="warning">
    <AlertTitle>Storage almost full</AlertTitle>
    <AlertDescription>
      You've used 90% of your space. Upgrade to keep uploading.
    </AlertDescription>
    {#snippet icon()}
      <HugeIcon icon={Alert02Icon} />
    {/snippet}
  </Alert>
  <Alert variant="info-solid">
    <AlertTitle>Scheduled maintenance</AlertTitle>
    <AlertDescription>
      The dashboard is read-only on Sunday from 2 to 3 AM UTC.
    </AlertDescription>
    {#snippet icon()}
      <HugeIcon icon={InformationCircleIcon} />
    {/snippet}
  </Alert>
</div>
```

**Solid**

```tsx
import { Alert, AlertDescription, AlertTitle, HugeIcon } from "@butterui/solid";
import { Alert02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <div class="flex w-full max-w-md flex-col gap-3">
      <Alert variant="warning" icon={<HugeIcon icon={Alert02Icon} />}>
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>
          You've used 90% of your space. Upgrade to keep uploading.
        </AlertDescription>
      </Alert>
      <Alert variant="info-solid" icon={<HugeIcon icon={InformationCircleIcon} />}>
        <AlertTitle>Scheduled maintenance</AlertTitle>
        <AlertDescription>
          The dashboard is read-only on Sunday from 2 to 3 AM UTC.
        </AlertDescription>
      </Alert>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Alert, AlertDescription, AlertTitle, HugeIcon } from "@butterui/qwik";
import { Alert02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-md flex-col gap-3">
      <Alert variant="warning" icon$={() => <HugeIcon icon={Alert02Icon} />}>
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>
          You've used 90% of your space. Upgrade to keep uploading.
        </AlertDescription>
      </Alert>
      <Alert
        variant="info-solid"
        icon$={() => <HugeIcon icon={InformationCircleIcon} />}
      >
        <AlertTitle>Scheduled maintenance</AlertTitle>
        <AlertDescription>
          The dashboard is read-only on Sunday from 2 to 3 AM UTC.
        </AlertDescription>
      </Alert>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Alert, AlertDescription, AlertIcon, AlertTitle, HugeIcon } from "@butterui/angular";
import { Alert02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Alert, AlertDescription, AlertTitle, HugeIcon, AlertIcon],
  template: `
    <div class="flex w-full max-w-md flex-col gap-3">
      <uf-alert variant="warning">
        <uf-alert-title>Storage almost full</uf-alert-title>
        <uf-alert-description>
          You've used 90% of your space. Upgrade to keep uploading.
        </uf-alert-description>
        <ng-template ufAlertIcon>
          <uf-huge-icon [icon]="Alert02Icon" />
        </ng-template>
      </uf-alert>
      <uf-alert variant="info-solid">
        <uf-alert-title>Scheduled maintenance</uf-alert-title>
        <uf-alert-description>
          The dashboard is read-only on Sunday from 2 to 3 AM UTC.
        </uf-alert-description>
        <ng-template ufAlertIcon>
          <uf-huge-icon [icon]="InformationCircleIcon" />
        </ng-template>
      </uf-alert>
    </div>
  `,
})
export class Example {
  protected readonly Alert02Icon = Alert02Icon;
  protected readonly InformationCircleIcon = InformationCircleIcon;
}
```

**Astro**

```astro
---
import { Alert, AlertDescription, AlertTitle, HugeIcon } from "@butterui/astro";
import { Alert02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
---

<div class="flex w-full max-w-md flex-col gap-3">
  <Alert variant="warning">
    <AlertTitle>Storage almost full</AlertTitle>
    <AlertDescription>
      You've used 90% of your space. Upgrade to keep uploading.
    </AlertDescription>
    <HugeIcon slot="icon" icon={Alert02Icon} />
  </Alert>
  <Alert variant="info-solid">
    <AlertTitle>Scheduled maintenance</AlertTitle>
    <AlertDescription>
      The dashboard is read-only on Sunday from 2 to 3 AM UTC.
    </AlertDescription>
    <HugeIcon slot="icon" icon={InformationCircleIcon} />
  </Alert>
</div>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-variant`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="alert"][data-variant="destructive"] {
  /* your styles */
}
```

## API reference

### Alert

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid"` | `"default"` | The visual style. |
| `announce` | `boolean` | `false` | Gives the alert "role="alert"", so screen readers read it out as soon as it appears. Use it for an alert that shows up in response to something, not for text that's on the page from the start. |

#### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `icon` | `icon` | An icon shown beside the title and description, in the variant's colour. |
| `default` | `children` | The component's content. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid"` | The `variant` prop. |

Inside it:

- `[data-slot="alert-icon"]`: The wrapper of the `icon` slot.

Angular selector: `<uf-alert>`

### AlertDescription

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-description"` | Names the part, on its root element. |

Angular selector: `<uf-alert-description>`

### AlertTitle

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | — | Makes the title a heading of this level for screen readers. Without it, the title is plain text. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"alert-title"` | Names the part, on its root element. |

Angular selector: `<uf-alert-title>`
