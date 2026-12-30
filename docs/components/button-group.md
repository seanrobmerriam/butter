---
title: Button Group
description: "Joins related buttons into a single attached control."
---

## Usage

Buttons in a group share their borders and inner corners. `label` names the group for screen readers.

::example{name="button-group/usage"}

## Vertical with separator

`ButtonGroupSeparator` draws a line between buttons that have no border of their own. It runs across the group, whichever way the group is laid out.

::example{name="button-group/vertical-with-separator"}

## With text

`ButtonGroupText` adds a non-interactive segment such as a label or unit.

::example{name="button-group/with-text"}

Joins related buttons, inputs and text segments into one attached control.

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
import { Button, ButtonGroup } from "@butterui/react";

export function Example() {
  return (
    <ButtonGroup label="Message actions">
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, ButtonGroup } from "@butterui/vue";
</script>

<template>
  <ButtonGroup label="Message actions">
    <Button variant="outline">Archive</Button>
    <Button variant="outline">Report</Button>
    <Button variant="outline">Snooze</Button>
  </ButtonGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, ButtonGroup } from "@butterui/svelte";
</script>

<ButtonGroup label="Message actions">
  <Button variant="outline">Archive</Button>
  <Button variant="outline">Report</Button>
  <Button variant="outline">Snooze</Button>
</ButtonGroup>
```

**Solid**

```tsx
import { Button, ButtonGroup } from "@butterui/solid";

export function Example() {
  return (
    <ButtonGroup label="Message actions">
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, ButtonGroup } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <ButtonGroup label="Message actions">
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, ButtonGroup } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, ButtonGroup],
  template: `
    <uf-button-group label="Message actions">
      <uf-button variant="outline">Archive</uf-button>
      <uf-button variant="outline">Report</uf-button>
      <uf-button variant="outline">Snooze</uf-button>
    </uf-button-group>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button, ButtonGroup } from "@butterui/astro";
---

<ButtonGroup label="Message actions">
  <Button variant="outline">Archive</Button>
  <Button variant="outline">Report</Button>
  <Button variant="outline">Snooze</Button>
</ButtonGroup>
```

:::

## Vertical with separator code

:::frameworks

**React**

```tsx
import { Button, ButtonGroup, ButtonGroupSeparator } from "@butterui/react";

export function Example() {
  return (
    <ButtonGroup orientation="vertical" label="Zoom">
      <Button variant="secondary">Zoom in</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary">Zoom out</Button>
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
  <ButtonGroup orientation="vertical" label="Zoom">
    <Button variant="secondary">Zoom in</Button>
    <ButtonGroupSeparator />
    <Button variant="secondary">Zoom out</Button>
  </ButtonGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, ButtonGroup, ButtonGroupSeparator } from "@butterui/svelte";
</script>

<ButtonGroup orientation="vertical" label="Zoom">
  <Button variant="secondary">Zoom in</Button>
  <ButtonGroupSeparator />
  <Button variant="secondary">Zoom out</Button>
</ButtonGroup>
```

**Solid**

```tsx
import { Button, ButtonGroup, ButtonGroupSeparator } from "@butterui/solid";

export function Example() {
  return (
    <ButtonGroup orientation="vertical" label="Zoom">
      <Button variant="secondary">Zoom in</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary">Zoom out</Button>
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
    <ButtonGroup orientation="vertical" label="Zoom">
      <Button variant="secondary">Zoom in</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary">Zoom out</Button>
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
    <uf-button-group orientation="vertical" label="Zoom">
      <uf-button variant="secondary">Zoom in</uf-button>
      <uf-button-group-separator />
      <uf-button variant="secondary">Zoom out</uf-button>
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

<ButtonGroup orientation="vertical" label="Zoom">
  <Button variant="secondary">Zoom in</Button>
  <ButtonGroupSeparator />
  <Button variant="secondary">Zoom out</Button>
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

## Styling

Each part has a `data-slot`, and this component also sets `data-orientation` and `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="button-group"][data-orientation="vertical"] {
  /* your styles */
}
```

## API reference

### ButtonGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the component is laid out in. |
| `label` | `string` | — | Names the group for screen readers, such as "Text formatting". |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"button-group"` | Names the part, on its root element. |
| `data-orientation` | `"horizontal" \| "vertical"` | The `orientation` prop. |

Angular selector: `<uf-button-group>`

### ButtonGroupSeparator

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | — | Without one, the line runs across the group: vertical in a horizontal group, and horizontal in a vertical one. |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"button-group-separator"` | Names the part, on its root element. |
| `data-orientation` | `"horizontal" \| "vertical"` | The `orientation` prop. Left out, the separator follows its group's orientation, and so has no attribute. |

Angular selector: `<uf-button-group-separator>`

### ButtonGroupText

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | The component's size. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"button-group-text"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-button-group-text>`
