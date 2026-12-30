---
title: Button
description: "Triggers an action, or navigates when given an `href`."
---

## Usage

::example{name="button/usage"}

## Variants

`destructive`, `success`, `warning` and `info` are soft tints; add `-solid` for a filled version. `link` has no height or padding, so it sits inline with text.

::example{name="button/variants"}

## Sizes

Set `pill` to round the ends fully.

::example{name="button/sizes"}

## With an icon

Use the `leftIcon` and `rightIcon` slots, or set `iconOnly` for a square button (give it an `aria-label`). The button sizes its icons to match its own size.

::example{name="button/with-an-icon"}

## Loading and disabled

`loading` shows a spinner in place of the left icon, sets `aria-busy` and disables the button. A disabled or loading link loses its `href`, leaves the tab order and is marked `aria-disabled`.

::example{name="button/loading-and-disabled"}

:::note
A Button without `href` defaults to `type="button"`, so it doesn't submit a form. Pass `type="submit"` for a form's submit button.
:::

## Import

:::frameworks

**React**

```ts
import { Button } from "@butterui/react";
```

**Vue**

```ts
import { Button } from "@butterui/vue";
```

**Svelte**

```ts
import { Button } from "@butterui/svelte";
```

**Solid**

```ts
import { Button } from "@butterui/solid";
```

**Qwik**

```ts
import { Button } from "@butterui/qwik";
```

**Angular**

```ts
import { Button } from "@butterui/angular";
```

**Astro**

```ts
import { Button } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Button } from "@butterui/react";

export function Example() {
  return (
    <Button>Save changes</Button>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button } from "@butterui/vue";
</script>

<template>
  <Button>Save changes</Button>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button } from "@butterui/svelte";
</script>

<Button>Save changes</Button>
```

**Solid**

```tsx
import { Button } from "@butterui/solid";

export function Example() {
  return (
    <Button>Save changes</Button>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Button>Save changes</Button>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button],
  template: `
    <uf-button>Save changes</uf-button>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button } from "@butterui/astro";
---

<Button>Save changes</Button>
```

:::

## Variants code

:::frameworks

**React**

```tsx
import { Button } from "@butterui/react";

export function Example() {
  return (
    <>
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link" href="/pricing">Link</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="info">Info</Button>
      <Button variant="destructive-solid">Destructive solid</Button>
      <Button variant="success-solid">Success solid</Button>
      <Button variant="warning-solid">Warning solid</Button>
      <Button variant="info-solid">Info solid</Button>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button } from "@butterui/vue";
</script>

<template>
  <Button>Default</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="link" href="/pricing">Link</Button>
  <Button variant="destructive">Destructive</Button>
  <Button variant="success">Success</Button>
  <Button variant="warning">Warning</Button>
  <Button variant="info">Info</Button>
  <Button variant="destructive-solid">Destructive solid</Button>
  <Button variant="success-solid">Success solid</Button>
  <Button variant="warning-solid">Warning solid</Button>
  <Button variant="info-solid">Info solid</Button>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button } from "@butterui/svelte";
</script>

<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link" href="/pricing">Link</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="success">Success</Button>
<Button variant="warning">Warning</Button>
<Button variant="info">Info</Button>
<Button variant="destructive-solid">Destructive solid</Button>
<Button variant="success-solid">Success solid</Button>
<Button variant="warning-solid">Warning solid</Button>
<Button variant="info-solid">Info solid</Button>
```

**Solid**

```tsx
import { Button } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link" href="/pricing">Link</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="info">Info</Button>
      <Button variant="destructive-solid">Destructive solid</Button>
      <Button variant="success-solid">Success solid</Button>
      <Button variant="warning-solid">Warning solid</Button>
      <Button variant="info-solid">Info solid</Button>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link" href="/pricing">Link</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="info">Info</Button>
      <Button variant="destructive-solid">Destructive solid</Button>
      <Button variant="success-solid">Success solid</Button>
      <Button variant="warning-solid">Warning solid</Button>
      <Button variant="info-solid">Info solid</Button>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button],
  template: `
    <uf-button>Default</uf-button>
    <uf-button variant="secondary">Secondary</uf-button>
    <uf-button variant="outline">Outline</uf-button>
    <uf-button variant="ghost">Ghost</uf-button>
    <uf-button variant="link" href="/pricing">Link</uf-button>
    <uf-button variant="destructive">Destructive</uf-button>
    <uf-button variant="success">Success</uf-button>
    <uf-button variant="warning">Warning</uf-button>
    <uf-button variant="info">Info</uf-button>
    <uf-button variant="destructive-solid">Destructive solid</uf-button>
    <uf-button variant="success-solid">Success solid</uf-button>
    <uf-button variant="warning-solid">Warning solid</uf-button>
    <uf-button variant="info-solid">Info solid</uf-button>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button } from "@butterui/astro";
---

<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link" href="/pricing">Link</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="success">Success</Button>
<Button variant="warning">Warning</Button>
<Button variant="info">Info</Button>
<Button variant="destructive-solid">Destructive solid</Button>
<Button variant="success-solid">Success solid</Button>
<Button variant="warning-solid">Warning solid</Button>
<Button variant="info-solid">Info solid</Button>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Button } from "@butterui/react";

export function Example() {
  return (
    <>
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra large</Button>
      <Button variant="outline" pill>Pill</Button>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button } from "@butterui/vue";
</script>

<template>
  <Button size="xs">Extra small</Button>
  <Button size="sm">Small</Button>
  <Button>Default</Button>
  <Button size="lg">Large</Button>
  <Button size="xl">Extra large</Button>
  <Button variant="outline" pill>Pill</Button>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button } from "@butterui/svelte";
</script>

<Button size="xs">Extra small</Button>
<Button size="sm">Small</Button>
<Button>Default</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra large</Button>
<Button variant="outline" pill>Pill</Button>
```

**Solid**

```tsx
import { Button } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra large</Button>
      <Button variant="outline" pill>Pill</Button>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra large</Button>
      <Button variant="outline" pill>Pill</Button>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button],
  template: `
    <uf-button size="xs">Extra small</uf-button>
    <uf-button size="sm">Small</uf-button>
    <uf-button>Default</uf-button>
    <uf-button size="lg">Large</uf-button>
    <uf-button size="xl">Extra large</uf-button>
    <uf-button variant="outline" [pill]="true">Pill</uf-button>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button } from "@butterui/astro";
---

<Button size="xs">Extra small</Button>
<Button size="sm">Small</Button>
<Button>Default</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra large</Button>
<Button variant="outline" pill>Pill</Button>
```

:::

## With an icon code

:::frameworks

**React**

```tsx
import { Button, HugeIcon } from "@butterui/react";
import { MailSend01Icon, Settings01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <>
      <Button leftIcon={<HugeIcon icon={MailSend01Icon} />}>Send</Button>
      <Button variant="outline" iconOnly aria-label="Settings">
        <HugeIcon icon={Settings01Icon} />
      </Button>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, HugeIcon } from "@butterui/vue";
import { MailSend01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Button>
    Send
    <template #leftIcon>
      <HugeIcon :icon="MailSend01Icon" />
    </template>
  </Button>
  <Button variant="outline" iconOnly aria-label="Settings">
    <HugeIcon :icon="Settings01Icon" />
  </Button>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, HugeIcon } from "@butterui/svelte";
  import { MailSend01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
</script>

<Button>
  Send
  {#snippet leftIcon()}
    <HugeIcon icon={MailSend01Icon} />
  {/snippet}
</Button>
<Button variant="outline" iconOnly aria-label="Settings">
  <HugeIcon icon={Settings01Icon} />
</Button>
```

**Solid**

```tsx
import { Button, HugeIcon } from "@butterui/solid";
import { MailSend01Icon, Settings01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <>
      <Button leftIcon={<HugeIcon icon={MailSend01Icon} />}>Send</Button>
      <Button variant="outline" iconOnly aria-label="Settings">
        <HugeIcon icon={Settings01Icon} />
      </Button>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, HugeIcon } from "@butterui/qwik";
import { MailSend01Icon, Settings01Icon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <>
      <Button leftIcon$={() => <HugeIcon icon={MailSend01Icon} />}>Send</Button>
      <Button variant="outline" iconOnly aria-label="Settings">
        <HugeIcon icon={Settings01Icon} />
      </Button>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, ButtonLeftIcon, HugeIcon } from "@butterui/angular";
import { MailSend01Icon, Settings01Icon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Button, HugeIcon, ButtonLeftIcon],
  template: `
    <uf-button>
      Send
      <ng-template ufButtonLeftIcon>
        <uf-huge-icon [icon]="MailSend01Icon" />
      </ng-template>
    </uf-button>
    <uf-button
      variant="outline"
      [iconOnly]="true"
      [ufAttributes]="{ 'aria-label': 'Settings' }"
    >
      <uf-huge-icon [icon]="Settings01Icon" />
    </uf-button>
  `,
})
export class Example {
  protected readonly MailSend01Icon = MailSend01Icon;
  protected readonly Settings01Icon = Settings01Icon;
}
```

**Astro**

```astro
---
import { Button, HugeIcon } from "@butterui/astro";
import { MailSend01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
---

<Button>
  Send
  <HugeIcon slot="leftIcon" icon={MailSend01Icon} />
</Button>
<Button variant="outline" iconOnly aria-label="Settings">
  <HugeIcon icon={Settings01Icon} />
</Button>
```

:::

## Loading and disabled code

:::frameworks

**React**

```tsx
import { Button } from "@butterui/react";

export function Example() {
  return (
    <>
      <Button loading>Saving</Button>
      <Button disabled>Disabled</Button>
      <Button variant="link" href="/pricing" disabled>Disabled link</Button>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button } from "@butterui/vue";
</script>

<template>
  <Button loading>Saving</Button>
  <Button disabled>Disabled</Button>
  <Button variant="link" href="/pricing" disabled>Disabled link</Button>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button } from "@butterui/svelte";
</script>

<Button loading>Saving</Button>
<Button disabled>Disabled</Button>
<Button variant="link" href="/pricing" disabled>Disabled link</Button>
```

**Solid**

```tsx
import { Button } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Button loading>Saving</Button>
      <Button disabled>Disabled</Button>
      <Button variant="link" href="/pricing" disabled>Disabled link</Button>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <Button loading>Saving</Button>
      <Button disabled>Disabled</Button>
      <Button variant="link" href="/pricing" disabled>Disabled link</Button>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button],
  template: `
    <uf-button [loading]="true">Saving</uf-button>
    <uf-button [disabled]="true">Disabled</uf-button>
    <uf-button variant="link" href="/pricing" [disabled]="true">Disabled link</uf-button>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button } from "@butterui/astro";
---

<Button loading>Saving</Button>
<Button disabled>Disabled</Button>
<Button variant="link" href="/pricing" disabled>Disabled link</Button>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-variant`, `data-size`, `data-disabled`, `data-loading`, `data-icon-only` and `data-pill`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="button"][data-variant="outline"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"default"` | The visual style. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |
| `iconOnly` | `boolean` | `false` | Makes the button square, for a single icon. Give it an `aria-label`. |
| `pill` | `boolean` | `false` | Rounds the button's ends fully. |
| `href` | `string` | — | Renders the button as a link to this URL. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the button. On a link, removes the `href` and sets `aria-disabled`. |
| `loading` | `boolean` | `false` | Shows a spinner, sets `aria-busy` and disables the button. |

### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `default` | `children` | The component's content. |
| `leftIcon` | `leftIcon` | An icon shown before the content. |
| `rightIcon` | `rightIcon` | An icon shown after the content. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"button"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the button is disabled. A loading button is disabled too. |
| `data-loading` | present or absent | Present when `loading` is true. |
| `data-icon-only` | present or absent | Present when `iconOnly` is true. |
| `data-pill` | present or absent | Present when `pill` is true. |

Angular selector: `<uf-button>`
