---
title: Button Group
description: "Joins related buttons into a single attached control."
---

## Usage

::example{name="button-group/usage"}

## With text

`ButtonGroupText` adds a non-interactive segment such as a label or unit.

::example{name="button-group/with-text"}

## Import

:::frameworks

**React**

```ts
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@butterui/react";
```

**Vue**

```ts
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@butterui/vue";
```

**Svelte**

```ts
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@butterui/svelte";
```

**Solid**

```ts
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@butterui/solid";
```

**Qwik**

```ts
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@butterui/qwik";
```

**Angular**

```ts
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@butterui/angular";
```

**Astro**

```ts
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Button, ButtonGroup, ButtonGroupSeparator } from "@butterui/react";

export function Example() {
  return (
    <ButtonGroup>
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <ButtonGroupSeparator />
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, ButtonGroup, ButtonGroupSeparator } from "@butterui/vue";
</script>

<template>
  <ButtonGroup>
    <Button variant="outline">Archive</Button>
    <Button variant="outline">Report</Button>
    <ButtonGroupSeparator />
    <Button variant="outline">Snooze</Button>
  </ButtonGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, ButtonGroup, ButtonGroupSeparator } from "@butterui/svelte";
</script>

<ButtonGroup>
  <Button variant="outline">Archive</Button>
  <Button variant="outline">Report</Button>
  <ButtonGroupSeparator />
  <Button variant="outline">Snooze</Button>
</ButtonGroup>
```

**Solid**

```tsx
import { Button, ButtonGroup, ButtonGroupSeparator } from "@butterui/solid";

export function Example() {
  return (
    <ButtonGroup>
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <ButtonGroupSeparator />
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, ButtonGroup, ButtonGroupSeparator } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <ButtonGroup>
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <ButtonGroupSeparator />
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, ButtonGroup, ButtonGroupSeparator } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, ButtonGroup, ButtonGroupSeparator],
  template: `
    <uf-button-group>
      <uf-button variant="outline">Archive</uf-button>
      <uf-button variant="outline">Report</uf-button>
      <uf-button-group-separator />
      <uf-button variant="outline">Snooze</uf-button>
    </uf-button-group>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button, ButtonGroup, ButtonGroupSeparator } from "@butterui/astro";
---

<ButtonGroup>
  <Button variant="outline">Archive</Button>
  <Button variant="outline">Report</Button>
  <ButtonGroupSeparator />
  <Button variant="outline">Snooze</Button>
</ButtonGroup>
```

:::

## With text code

:::frameworks

**React**

```tsx
import { ButtonGroup, ButtonGroupText, Input } from "@butterui/react";

export function Example() {
  return (
    <ButtonGroup>
      <ButtonGroupText>https://</ButtonGroupText>
      <Input placeholder="example.com" />
    </ButtonGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { ButtonGroup, ButtonGroupText, Input } from "@butterui/vue";
</script>

<template>
  <ButtonGroup>
    <ButtonGroupText>https://</ButtonGroupText>
    <Input placeholder="example.com" />
  </ButtonGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { ButtonGroup, ButtonGroupText, Input } from "@butterui/svelte";
</script>

<ButtonGroup>
  <ButtonGroupText>https://</ButtonGroupText>
  <Input placeholder="example.com" />
</ButtonGroup>
```

**Solid**

```tsx
import { ButtonGroup, ButtonGroupText, Input } from "@butterui/solid";

export function Example() {
  return (
    <ButtonGroup>
      <ButtonGroupText>https://</ButtonGroupText>
      <Input placeholder="example.com" />
    </ButtonGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { ButtonGroup, ButtonGroupText, Input } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <ButtonGroup>
      <ButtonGroupText>https://</ButtonGroupText>
      <Input placeholder="example.com" />
    </ButtonGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { ButtonGroup, ButtonGroupText, Input } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [ButtonGroup, ButtonGroupText, Input],
  template: `
    <uf-button-group>
      <uf-button-group-text>https://</uf-button-group-text>
      <uf-input placeholder="example.com" />
    </uf-button-group>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { ButtonGroup, ButtonGroupText, Input } from "@butterui/astro";
---

<ButtonGroup>
  <ButtonGroupText>https://</ButtonGroupText>
  <Input placeholder="example.com" />
</ButtonGroup>
```

:::

## API reference

### ButtonGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the component is laid out in. |

Angular selector: `<uf-button-group>`

### ButtonGroupSeparator

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"vertical"` | The direction the component is laid out in. |

Takes no children.

Angular selector: `<uf-button-group-separator>`

### ButtonGroupText

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "sm" \| "lg" \| "xs" \| "xl"` | `"default"` | The component's size. |

Angular selector: `<uf-button-group-text>`
