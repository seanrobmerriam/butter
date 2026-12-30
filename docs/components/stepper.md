---
title: Stepper
description: "Shows progress through a sequence of numbered steps."
---

## Usage

Put the step's number in its `StepperTrigger`, and the title and description beside it. Here the text is hidden on small screens, leaving the numbers. Steps count from 0. Bind the `step` model to render each step's content. Add `linear` to stop users clicking past the furthest step reached, and advance `step` from a Next button. A completed step shows a tick, and give each `StepperSeparator` the `step` it follows so it fills in once that step is done. `label` names the steps for screen readers (default "Progress").

::example{name="stepper/usage"}

## Vertical

Set `orientation` to `vertical` to stack the steps, which suits narrow screens and longer descriptions.

::example{name="stepper/vertical"}

Step indicators (the `step` model, from 0). Clicking a step's trigger makes it active, unless it's locked in linear mode. Render each step's content from the bound step.

## Import

:::frameworks

**React**

```ts
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/react";

export function Example() {
  return (
    <Stepper>
      <StepperItem step={0}>
        <StepperTrigger>1</StepperTrigger>
        <div className="max-sm:hidden">
          <StepperTitle>Account</StepperTitle>
          <StepperDescription>Create your login</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={0} />
      <StepperItem step={1}>
        <StepperTrigger>2</StepperTrigger>
        <div className="max-sm:hidden">
          <StepperTitle>Profile</StepperTitle>
          <StepperDescription>Tell us about you</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={1} />
      <StepperItem step={2}>
        <StepperTrigger>3</StepperTrigger>
        <div className="max-sm:hidden">
          <StepperTitle>Finish</StepperTitle>
          <StepperDescription>Review and confirm</StepperDescription>
        </div>
      </StepperItem>
    </Stepper>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/vue";
</script>

<template>
  <Stepper>
    <StepperItem :step="0">
      <StepperTrigger>1</StepperTrigger>
      <div class="max-sm:hidden">
        <StepperTitle>Account</StepperTitle>
        <StepperDescription>Create your login</StepperDescription>
      </div>
    </StepperItem>
    <StepperSeparator :step="0" />
    <StepperItem :step="1">
      <StepperTrigger>2</StepperTrigger>
      <div class="max-sm:hidden">
        <StepperTitle>Profile</StepperTitle>
        <StepperDescription>Tell us about you</StepperDescription>
      </div>
    </StepperItem>
    <StepperSeparator :step="1" />
    <StepperItem :step="2">
      <StepperTrigger>3</StepperTrigger>
      <div class="max-sm:hidden">
        <StepperTitle>Finish</StepperTitle>
        <StepperDescription>Review and confirm</StepperDescription>
      </div>
    </StepperItem>
  </Stepper>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/svelte";
</script>

<Stepper>
  <StepperItem step={0}>
    <StepperTrigger>1</StepperTrigger>
    <div class="max-sm:hidden">
      <StepperTitle>Account</StepperTitle>
      <StepperDescription>Create your login</StepperDescription>
    </div>
  </StepperItem>
  <StepperSeparator step={0} />
  <StepperItem step={1}>
    <StepperTrigger>2</StepperTrigger>
    <div class="max-sm:hidden">
      <StepperTitle>Profile</StepperTitle>
      <StepperDescription>Tell us about you</StepperDescription>
    </div>
  </StepperItem>
  <StepperSeparator step={1} />
  <StepperItem step={2}>
    <StepperTrigger>3</StepperTrigger>
    <div class="max-sm:hidden">
      <StepperTitle>Finish</StepperTitle>
      <StepperDescription>Review and confirm</StepperDescription>
    </div>
  </StepperItem>
</Stepper>
```

**Solid**

```tsx
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Stepper>
      <StepperItem step={0}>
        <StepperTrigger>1</StepperTrigger>
        <div class="max-sm:hidden">
          <StepperTitle>Account</StepperTitle>
          <StepperDescription>Create your login</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={0} />
      <StepperItem step={1}>
        <StepperTrigger>2</StepperTrigger>
        <div class="max-sm:hidden">
          <StepperTitle>Profile</StepperTitle>
          <StepperDescription>Tell us about you</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={1} />
      <StepperItem step={2}>
        <StepperTrigger>3</StepperTrigger>
        <div class="max-sm:hidden">
          <StepperTitle>Finish</StepperTitle>
          <StepperDescription>Review and confirm</StepperDescription>
        </div>
      </StepperItem>
    </Stepper>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Stepper>
      <StepperItem step={0}>
        <StepperTrigger>1</StepperTrigger>
        <div class="max-sm:hidden">
          <StepperTitle>Account</StepperTitle>
          <StepperDescription>Create your login</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={0} />
      <StepperItem step={1}>
        <StepperTrigger>2</StepperTrigger>
        <div class="max-sm:hidden">
          <StepperTitle>Profile</StepperTitle>
          <StepperDescription>Tell us about you</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={1} />
      <StepperItem step={2}>
        <StepperTrigger>3</StepperTrigger>
        <div class="max-sm:hidden">
          <StepperTitle>Finish</StepperTitle>
          <StepperDescription>Review and confirm</StepperDescription>
        </div>
      </StepperItem>
    </Stepper>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger],
  template: `
    <uf-stepper>
      <uf-stepper-item [step]="0">
        <uf-stepper-trigger>1</uf-stepper-trigger>
        <div class="max-sm:hidden">
          <uf-stepper-title>Account</uf-stepper-title>
          <uf-stepper-description>Create your login</uf-stepper-description>
        </div>
      </uf-stepper-item>
      <uf-stepper-separator [step]="0" />
      <uf-stepper-item [step]="1">
        <uf-stepper-trigger>2</uf-stepper-trigger>
        <div class="max-sm:hidden">
          <uf-stepper-title>Profile</uf-stepper-title>
          <uf-stepper-description>Tell us about you</uf-stepper-description>
        </div>
      </uf-stepper-item>
      <uf-stepper-separator [step]="1" />
      <uf-stepper-item [step]="2">
        <uf-stepper-trigger>3</uf-stepper-trigger>
        <div class="max-sm:hidden">
          <uf-stepper-title>Finish</uf-stepper-title>
          <uf-stepper-description>Review and confirm</uf-stepper-description>
        </div>
      </uf-stepper-item>
    </uf-stepper>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/astro";
---

<Stepper>
  <StepperItem step={0}>
    <StepperTrigger>1</StepperTrigger>
    <div class="max-sm:hidden">
      <StepperTitle>Account</StepperTitle>
      <StepperDescription>Create your login</StepperDescription>
    </div>
  </StepperItem>
  <StepperSeparator step={0} />
  <StepperItem step={1}>
    <StepperTrigger>2</StepperTrigger>
    <div class="max-sm:hidden">
      <StepperTitle>Profile</StepperTitle>
      <StepperDescription>Tell us about you</StepperDescription>
    </div>
  </StepperItem>
  <StepperSeparator step={1} />
  <StepperItem step={2}>
    <StepperTrigger>3</StepperTrigger>
    <div class="max-sm:hidden">
      <StepperTitle>Finish</StepperTitle>
      <StepperDescription>Review and confirm</StepperDescription>
    </div>
  </StepperItem>
</Stepper>
```

:::

## Vertical code

:::frameworks

**React**

```tsx
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/react";

export function Example() {
  return (
    <Stepper orientation="vertical">
      <StepperItem step={0}>
        <StepperTrigger>1</StepperTrigger>
        <div>
          <StepperTitle>Account</StepperTitle>
          <StepperDescription>Create your login</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={0} />
      <StepperItem step={1}>
        <StepperTrigger>2</StepperTrigger>
        <div>
          <StepperTitle>Profile</StepperTitle>
          <StepperDescription>Tell us about you</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={1} />
      <StepperItem step={2}>
        <StepperTrigger>3</StepperTrigger>
        <div>
          <StepperTitle>Finish</StepperTitle>
          <StepperDescription>Review and confirm</StepperDescription>
        </div>
      </StepperItem>
    </Stepper>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/vue";
</script>

<template>
  <Stepper orientation="vertical">
    <StepperItem :step="0">
      <StepperTrigger>1</StepperTrigger>
      <div>
        <StepperTitle>Account</StepperTitle>
        <StepperDescription>Create your login</StepperDescription>
      </div>
    </StepperItem>
    <StepperSeparator :step="0" />
    <StepperItem :step="1">
      <StepperTrigger>2</StepperTrigger>
      <div>
        <StepperTitle>Profile</StepperTitle>
        <StepperDescription>Tell us about you</StepperDescription>
      </div>
    </StepperItem>
    <StepperSeparator :step="1" />
    <StepperItem :step="2">
      <StepperTrigger>3</StepperTrigger>
      <div>
        <StepperTitle>Finish</StepperTitle>
        <StepperDescription>Review and confirm</StepperDescription>
      </div>
    </StepperItem>
  </Stepper>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/svelte";
</script>

<Stepper orientation="vertical">
  <StepperItem step={0}>
    <StepperTrigger>1</StepperTrigger>
    <div>
      <StepperTitle>Account</StepperTitle>
      <StepperDescription>Create your login</StepperDescription>
    </div>
  </StepperItem>
  <StepperSeparator step={0} />
  <StepperItem step={1}>
    <StepperTrigger>2</StepperTrigger>
    <div>
      <StepperTitle>Profile</StepperTitle>
      <StepperDescription>Tell us about you</StepperDescription>
    </div>
  </StepperItem>
  <StepperSeparator step={1} />
  <StepperItem step={2}>
    <StepperTrigger>3</StepperTrigger>
    <div>
      <StepperTitle>Finish</StepperTitle>
      <StepperDescription>Review and confirm</StepperDescription>
    </div>
  </StepperItem>
</Stepper>
```

**Solid**

```tsx
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Stepper orientation="vertical">
      <StepperItem step={0}>
        <StepperTrigger>1</StepperTrigger>
        <div>
          <StepperTitle>Account</StepperTitle>
          <StepperDescription>Create your login</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={0} />
      <StepperItem step={1}>
        <StepperTrigger>2</StepperTrigger>
        <div>
          <StepperTitle>Profile</StepperTitle>
          <StepperDescription>Tell us about you</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={1} />
      <StepperItem step={2}>
        <StepperTrigger>3</StepperTrigger>
        <div>
          <StepperTitle>Finish</StepperTitle>
          <StepperDescription>Review and confirm</StepperDescription>
        </div>
      </StepperItem>
    </Stepper>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Stepper orientation="vertical">
      <StepperItem step={0}>
        <StepperTrigger>1</StepperTrigger>
        <div>
          <StepperTitle>Account</StepperTitle>
          <StepperDescription>Create your login</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={0} />
      <StepperItem step={1}>
        <StepperTrigger>2</StepperTrigger>
        <div>
          <StepperTitle>Profile</StepperTitle>
          <StepperDescription>Tell us about you</StepperDescription>
        </div>
      </StepperItem>
      <StepperSeparator step={1} />
      <StepperItem step={2}>
        <StepperTrigger>3</StepperTrigger>
        <div>
          <StepperTitle>Finish</StepperTitle>
          <StepperDescription>Review and confirm</StepperDescription>
        </div>
      </StepperItem>
    </Stepper>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger],
  template: `
    <uf-stepper orientation="vertical">
      <uf-stepper-item [step]="0">
        <uf-stepper-trigger>1</uf-stepper-trigger>
        <div>
          <uf-stepper-title>Account</uf-stepper-title>
          <uf-stepper-description>Create your login</uf-stepper-description>
        </div>
      </uf-stepper-item>
      <uf-stepper-separator [step]="0" />
      <uf-stepper-item [step]="1">
        <uf-stepper-trigger>2</uf-stepper-trigger>
        <div>
          <uf-stepper-title>Profile</uf-stepper-title>
          <uf-stepper-description>Tell us about you</uf-stepper-description>
        </div>
      </uf-stepper-item>
      <uf-stepper-separator [step]="1" />
      <uf-stepper-item [step]="2">
        <uf-stepper-trigger>3</uf-stepper-trigger>
        <div>
          <uf-stepper-title>Finish</uf-stepper-title>
          <uf-stepper-description>Review and confirm</uf-stepper-description>
        </div>
      </uf-stepper-item>
    </uf-stepper>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@butterui/astro";
---

<Stepper orientation="vertical">
  <StepperItem step={0}>
    <StepperTrigger>1</StepperTrigger>
    <div>
      <StepperTitle>Account</StepperTitle>
      <StepperDescription>Create your login</StepperDescription>
    </div>
  </StepperItem>
  <StepperSeparator step={0} />
  <StepperItem step={1}>
    <StepperTrigger>2</StepperTrigger>
    <div>
      <StepperTitle>Profile</StepperTitle>
      <StepperDescription>Tell us about you</StepperDescription>
    </div>
  </StepperItem>
  <StepperSeparator step={1} />
  <StepperItem step={2}>
    <StepperTrigger>3</StepperTrigger>
    <div>
      <StepperTitle>Finish</StepperTitle>
      <StepperDescription>Review and confirm</StepperDescription>
    </div>
  </StepperItem>
</Stepper>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-orientation` and `data-state`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="stepper"][data-orientation="vertical"] {
  /* your styles */
}
```

## API reference

### Stepper

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the component is laid out in. |
| `linear` | `boolean` | `false` | Gate navigation: steps beyond the furthest step reached so far can't be clicked. Advance by setting the `step` model (from a Next button) instead. |
| `label` | `string` | `"Progress"` | Names the steps for screen readers. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `step` | `number` | `onStepChange` | The active step, counted from 0. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"stepper"` | Names the part, on its root element. |
| `data-orientation` | `"horizontal" \| "vertical"` | The `orientation` prop. |

Angular selector: `<uf-stepper>`

### StepperDescription

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"stepper-description"` | Names the part, on its root element. |

Angular selector: `<uf-stepper-description>`

### StepperItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `step` * | `number` | — | The step's index, from 0. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"stepper-item"` | Names the part, on its root element. |
| `data-state` | `"completed" \| "active" \| "upcoming"` | Where the step is relative to the stepper's active step. |

Angular selector: `<uf-stepper-item>`

### StepperSeparator

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `step` | `number` | — | The step this separator follows; it shows completed once that step is done. |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"stepper-separator"` | Names the part, on its root element. |
| `data-state` | `"completed" \| "active" \| "upcoming"` | The state of its step. |

Angular selector: `<uf-stepper-separator>`

### StepperTitle

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"stepper-title"` | Names the part, on its root element. |

Angular selector: `<uf-stepper-title>`

### StepperTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Renders the trigger as a link. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"stepper-trigger"` | Names the part, on its root element. |

Angular selector: `<uf-stepper-trigger>`
