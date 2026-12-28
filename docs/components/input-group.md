---
title: Input Group
description: "Combines an input or textarea with addons such as icons, text and buttons."
---

## Usage

::example{name="input-group/usage"}

## Text addons

`InputGroupText` fits a prefix or suffix. Start addons come first and end addons last, wherever they sit in the markup.

::example{name="input-group/text-addons"}

## Block layout

With `layout="block"`, `block-start` and `block-end` addons sit above and below the control.

::example{name="input-group/block-layout"}

## Import

:::frameworks

**React**

```ts
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@butterui/react";
```

**Vue**

```ts
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@butterui/vue";
```

**Svelte**

```ts
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@butterui/svelte";
```

**Solid**

```ts
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@butterui/solid";
```

**Qwik**

```ts
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@butterui/qwik";
```

**Angular**

```ts
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@butterui/angular";
```

**Astro**

```ts
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { HugeIcon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@butterui/react";
import { Search01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <InputGroup>
      <InputGroupAddon><HugeIcon icon={Search01Icon} size="sm" /></InputGroupAddon>
      <InputGroupInput placeholder="Search…" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Go</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { HugeIcon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@butterui/vue";
import { Search01Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <InputGroup>
    <InputGroupAddon><HugeIcon :icon="Search01Icon" size="sm" /></InputGroupAddon>
    <InputGroupInput placeholder="Search…" />
    <InputGroupAddon align="inline-end">
      <InputGroupButton>Go</InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { HugeIcon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@butterui/svelte";
  import { Search01Icon } from "@hugeicons/core-free-icons";
</script>

<InputGroup>
  <InputGroupAddon><HugeIcon icon={Search01Icon} size="sm" /></InputGroupAddon>
  <InputGroupInput placeholder="Search…" />
  <InputGroupAddon align="inline-end">
    <InputGroupButton>Go</InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

**Solid**

```tsx
import { HugeIcon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@butterui/solid";
import { Search01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <InputGroup>
      <InputGroupAddon><HugeIcon icon={Search01Icon} size="sm" /></InputGroupAddon>
      <InputGroupInput placeholder="Search…" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Go</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { HugeIcon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@butterui/qwik";
import { Search01Icon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <InputGroup>
      <InputGroupAddon><HugeIcon icon={Search01Icon} size="sm" /></InputGroupAddon>
      <InputGroupInput placeholder="Search…" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Go</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { HugeIcon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@butterui/angular";
import { Search01Icon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [HugeIcon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput],
  template: `
    <uf-input-group>
      <uf-input-group-addon>
        <uf-huge-icon [icon]="Search01Icon" size="sm" />
      </uf-input-group-addon>
      <uf-input-group-input placeholder="Search…" />
      <uf-input-group-addon align="inline-end">
        <uf-input-group-button>Go</uf-input-group-button>
      </uf-input-group-addon>
    </uf-input-group>
  `,
})
export class Example {
  protected readonly Search01Icon = Search01Icon;
}
```

**Astro**

```astro
---
import { HugeIcon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@butterui/astro";
import { Search01Icon } from "@hugeicons/core-free-icons";
---

<InputGroup>
  <InputGroupAddon><HugeIcon icon={Search01Icon} size="sm" /></InputGroupAddon>
  <InputGroupInput placeholder="Search…" />
  <InputGroupAddon align="inline-end">
    <InputGroupButton>Go</InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

:::

## Text addons code

:::frameworks

**React**

```tsx
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@butterui/react";

export function Example() {
  return (
    <InputGroup>
      <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
      <InputGroupInput placeholder="example" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@butterui/vue";
</script>

<template>
  <InputGroup>
    <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
    <InputGroupInput placeholder="example" />
    <InputGroupAddon align="inline-end">
      <InputGroupText>.com</InputGroupText>
    </InputGroupAddon>
  </InputGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@butterui/svelte";
</script>

<InputGroup>
  <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
  <InputGroupInput placeholder="example" />
  <InputGroupAddon align="inline-end">
    <InputGroupText>.com</InputGroupText>
  </InputGroupAddon>
</InputGroup>
```

**Solid**

```tsx
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@butterui/solid";

export function Example() {
  return (
    <InputGroup>
      <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
      <InputGroupInput placeholder="example" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <InputGroup>
      <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
      <InputGroupInput placeholder="example" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [InputGroup, InputGroupAddon, InputGroupInput, InputGroupText],
  template: `
    <uf-input-group>
      <uf-input-group-addon>
        <uf-input-group-text>https://</uf-input-group-text>
      </uf-input-group-addon>
      <uf-input-group-input placeholder="example" />
      <uf-input-group-addon align="inline-end">
        <uf-input-group-text>.com</uf-input-group-text>
      </uf-input-group-addon>
    </uf-input-group>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@butterui/astro";
---

<InputGroup>
  <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
  <InputGroupInput placeholder="example" />
  <InputGroupAddon align="inline-end">
    <InputGroupText>.com</InputGroupText>
  </InputGroupAddon>
</InputGroup>
```

:::

## Block layout code

:::frameworks

**React**

```tsx
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@butterui/react";

export function Example() {
  return (
    <InputGroup layout="block">
      <InputGroupTextarea placeholder="Write a comment…" rows={3} />
      <InputGroupAddon align="block-end" className="gap-3">
        <InputGroupText>Markdown supported</InputGroupText>
        <InputGroupButton variant="default" size="sm">Post</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@butterui/vue";
</script>

<template>
  <InputGroup layout="block">
    <InputGroupTextarea placeholder="Write a comment…" :rows="3" />
    <InputGroupAddon align="block-end" class="gap-3">
      <InputGroupText>Markdown supported</InputGroupText>
      <InputGroupButton variant="default" size="sm">Post</InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@butterui/svelte";
</script>

<InputGroup layout="block">
  <InputGroupTextarea placeholder="Write a comment…" rows={3} />
  <InputGroupAddon align="block-end" class="gap-3">
    <InputGroupText>Markdown supported</InputGroupText>
    <InputGroupButton variant="default" size="sm">Post</InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

**Solid**

```tsx
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@butterui/solid";

export function Example() {
  return (
    <InputGroup layout="block">
      <InputGroupTextarea placeholder="Write a comment…" rows={3} />
      <InputGroupAddon align="block-end" class="gap-3">
        <InputGroupText>Markdown supported</InputGroupText>
        <InputGroupButton variant="default" size="sm">Post</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <InputGroup layout="block">
      <InputGroupTextarea placeholder="Write a comment…" rows={3} />
      <InputGroupAddon align="block-end" class="gap-3">
        <InputGroupText>Markdown supported</InputGroupText>
        <InputGroupButton variant="default" size="sm">Post</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea],
  template: `
    <uf-input-group layout="block">
      <uf-input-group-textarea placeholder="Write a comment…" [rows]="3" />
      <uf-input-group-addon align="block-end" class="gap-3">
        <uf-input-group-text>Markdown supported</uf-input-group-text>
        <uf-input-group-button variant="default" size="sm">Post</uf-input-group-button>
      </uf-input-group-addon>
    </uf-input-group>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@butterui/astro";
---

<InputGroup layout="block">
  <InputGroupTextarea placeholder="Write a comment…" rows={3} />
  <InputGroupAddon align="block-end" class="gap-3">
    <InputGroupText>Markdown supported</InputGroupText>
    <InputGroupButton variant="default" size="sm">Post</InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-layout`, `data-align`, `data-variant`, `data-size`, `data-disabled` and `data-icon-only`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="input-group"][data-layout="block"] {
  /* your styles */
}
```

## API reference

### InputGroup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `"inline" \| "block"` | `"inline"` | `inline` lays the parts out in a row (for InputGroupInput), `block` in a column (for InputGroupTextarea). |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input-group"` | Names the part, on its root element. |
| `data-layout` | `"inline" \| "block"` | The `layout` prop. |

Angular selector: `<uf-input-group>`

### InputGroupAddon

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"inline-start" \| "inline-end" \| "block-start" \| "block-end"` | `"inline-start"` | Where the addon sits: beside the input (`inline-*`) or above/below a textarea (`block-*`). |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input-group-addon"` | Names the part, on its root element. |
| `data-align` | `"inline-start" \| "inline-end" \| "block-start" \| "block-end"` | The `align` prop. |

Angular selector: `<uf-input-group-addon>`

### InputGroupButton

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm"` | `"xs"` | The component's size. |
| `iconOnly` | `boolean` | `false` | Square button sized for a single icon (matches Button's iconOnly). |
| `variant` | `"default" \| "destructive" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"ghost"` | The visual style. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | The button's `type` attribute. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input-group-button"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"xs" \| "sm"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |
| `data-icon-only` | present or absent | Present when `iconOnly` is true. |

Angular selector: `<uf-input-group-button>`

### InputGroupInput

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"number" \| "text" \| "email" \| "password" \| "search" \| "tel" \| "url"` | `"text"` | The kind of text the field takes. `number` uses the `numberValue` model. |
| `placeholder` | `string` | — | Text shown while the field is empty. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `required` | `boolean` | `false` | Requires a value before the form can be submitted. |
| `name` | `string` | — | The form field name the value is submitted under. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The text entered. |
| `numberValue` | `number` | `onNumberValueChange` | The number entered when `type` is `number`; `undefined` while empty. |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input-group-control"` | Names the part, on its root element. |

Angular selector: `<uf-input-group-input>`

### InputGroupText

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input-group-text"` | Names the part, on its root element. |

Angular selector: `<uf-input-group-text>`

### InputGroupTextarea

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | — | Text shown while the field is empty. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `required` | `boolean` | `false` | Requires a value before the form can be submitted. |
| `name` | `string` | — | The form field name the value is submitted under. |
| `rows` | `number` | `4` | The number of visible text lines. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The text entered. |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input-group-control"` | Names the part, on its root element. |

Angular selector: `<uf-input-group-textarea>`
