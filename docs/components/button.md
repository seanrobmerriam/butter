---
title: Button
description: "Triggers an action, or navigates when given an `href`."
---

## Usage

::example{name="button/usage"}

## Variants and sizes

::example{name="button/variants-and-sizes"}

## With an icon

Use the `leftIcon` and `rightIcon` slots, or set `iconOnly` for a square button (give it an `aria-label`).

::example{name="button/with-an-icon"}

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

## Variants and sizes code

:::frameworks

**React**

```tsx
import { Button } from "@butterui/react";

export function Example() {
  return (
    <>
      <Button variant="outline" size="sm">Cancel</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="ghost" pill>Ghost</Button>
      <Button variant="link" href="/pricing">See pricing</Button>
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
  <Button variant="outline" size="sm">Cancel</Button>
  <Button variant="destructive">Delete</Button>
  <Button variant="ghost" pill>Ghost</Button>
  <Button variant="link" href="/pricing">See pricing</Button>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button } from "@butterui/svelte";
</script>

<Button variant="outline" size="sm">Cancel</Button>
<Button variant="destructive">Delete</Button>
<Button variant="ghost" pill>Ghost</Button>
<Button variant="link" href="/pricing">See pricing</Button>
```

**Solid**

```tsx
import { Button } from "@butterui/solid";

export function Example() {
  return (
    <>
      <Button variant="outline" size="sm">Cancel</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="ghost" pill>Ghost</Button>
      <Button variant="link" href="/pricing">See pricing</Button>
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
      <Button variant="outline" size="sm">Cancel</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="ghost" pill>Ghost</Button>
      <Button variant="link" href="/pricing">See pricing</Button>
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
    <uf-button variant="outline" size="sm">Cancel</uf-button>
    <uf-button variant="destructive">Delete</uf-button>
    <uf-button variant="ghost" [pill]="true">Ghost</uf-button>
    <uf-button variant="link" href="/pricing">See pricing</uf-button>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button } from "@butterui/astro";
---

<Button variant="outline" size="sm">Cancel</Button>
<Button variant="destructive">Delete</Button>
<Button variant="ghost" pill>Ghost</Button>
<Button variant="link" href="/pricing">See pricing</Button>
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
      <Button leftIcon={<HugeIcon icon={MailSend01Icon} size="sm" />}>Send</Button>
      <Button variant="outline" iconOnly aria-label="Settings">
        <HugeIcon icon={Settings01Icon} size="sm" />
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
      <HugeIcon :icon="MailSend01Icon" size="sm" />
    </template>
  </Button>
  <Button variant="outline" iconOnly aria-label="Settings">
    <HugeIcon :icon="Settings01Icon" size="sm" />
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
    <HugeIcon icon={MailSend01Icon} size="sm" />
  {/snippet}
</Button>
<Button variant="outline" iconOnly aria-label="Settings">
  <HugeIcon icon={Settings01Icon} size="sm" />
</Button>
```

**Solid**

```tsx
import { Button, HugeIcon } from "@butterui/solid";
import { MailSend01Icon, Settings01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <>
      <Button leftIcon={<HugeIcon icon={MailSend01Icon} size="sm" />}>Send</Button>
      <Button variant="outline" iconOnly aria-label="Settings">
        <HugeIcon icon={Settings01Icon} size="sm" />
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
      <Button leftIcon$={() => <HugeIcon icon={MailSend01Icon} size="sm" />}>Send</Button>
      <Button variant="outline" iconOnly aria-label="Settings">
        <HugeIcon icon={Settings01Icon} size="sm" />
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
        <uf-huge-icon [icon]="MailSend01Icon" size="sm" />
      </ng-template>
    </uf-button>
    <uf-button
      variant="outline"
      [iconOnly]="true"
      [ufAttributes]="{ 'aria-label': 'Settings' }"
    >
      <uf-huge-icon [icon]="Settings01Icon" size="sm" />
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
  <HugeIcon slot="leftIcon" icon={MailSend01Icon} size="sm" />
</Button>
<Button variant="outline" iconOnly aria-label="Settings">
  <HugeIcon icon={Settings01Icon} size="sm" />
</Button>
```

:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "secondary" \| "outline" \| "ghost" \| "link"` | `"default"` | The visual style. |
| `size` | `"default" \| "sm" \| "lg" \| "xs" \| "xl"` | `"default"` | The component's size. |
| `iconOnly` | `boolean` | `false` | Makes the button square, for a single icon. Give it an `aria-label`. |
| `pill` | `boolean` | `false` | Rounds the button's ends fully. |
| `href` | `string` | — | Renders the button as a link to this URL. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the button. Has no effect on a link. |

### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `default` | `children` | The component's content. |
| `leftIcon` | `leftIcon` | An icon shown before the content. |
| `rightIcon` | `rightIcon` | An icon shown after the content. |

Angular selector: `<uf-button>`
