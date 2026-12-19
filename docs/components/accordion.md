---
title: Accordion
description: "A vertically stacked set of sections that each expand to reveal their content."
---

## Usage

Give each `AccordionItem` a `value`. In `single` mode (the default) opening an item closes the others, and clicking an open item closes it. Each trigger sits in a heading, level 3 unless you set `level`. Up and Down move between triggers, and Home and End jump to the first and last.

::example{name="accordion/usage"}

## Multiple open items

Set `type` to `"multiple"` to let several items stay open at once, and `defaultValue` to open some at first.

::example{name="accordion/multiple-open-items"}

## Disabled item

Set `disabled` on an `AccordionItem` to lock it, or on the `Accordion` to lock them all.

::example{name="accordion/disabled-item"}

Sections that expand and collapse. A trigger toggles its item; in `single` mode opening one closes the others. Up and Down move between triggers, Home and End to the first and last.

## Import

:::frameworks

**React**

```ts
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/react";
```

**Vue**

```ts
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/react";

export function Example() {
  return (
    <Accordion type="single">
      <AccordionItem value="shipping">
        <AccordionTrigger>What are the shipping options?</AccordionTrigger>
        <AccordionContent>
          Standard shipping takes 3–5 business days. Express arrives the next day.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>Yes. Unused items can be returned within 30 days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/vue";
</script>

<template>
  <Accordion type="single">
    <AccordionItem value="shipping">
      <AccordionTrigger>What are the shipping options?</AccordionTrigger>
      <AccordionContent>
        Standard shipping takes 3–5 business days. Express arrives the next day.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="returns">
      <AccordionTrigger>Can I return an item?</AccordionTrigger>
      <AccordionContent>Yes. Unused items can be returned within 30 days.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/svelte";
</script>

<Accordion type="single">
  <AccordionItem value="shipping">
    <AccordionTrigger>What are the shipping options?</AccordionTrigger>
    <AccordionContent>
      Standard shipping takes 3–5 business days. Express arrives the next day.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="returns">
    <AccordionTrigger>Can I return an item?</AccordionTrigger>
    <AccordionContent>Yes. Unused items can be returned within 30 days.</AccordionContent>
  </AccordionItem>
</Accordion>
```

**Solid**

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Accordion type="single">
      <AccordionItem value="shipping">
        <AccordionTrigger>What are the shipping options?</AccordionTrigger>
        <AccordionContent>
          Standard shipping takes 3–5 business days. Express arrives the next day.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>Yes. Unused items can be returned within 30 days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Accordion type="single">
      <AccordionItem value="shipping">
        <AccordionTrigger>What are the shipping options?</AccordionTrigger>
        <AccordionContent>
          Standard shipping takes 3–5 business days. Express arrives the next day.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>Yes. Unused items can be returned within 30 days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Accordion, AccordionContent, AccordionItem, AccordionTrigger],
  template: `
    <uf-accordion type="single">
      <uf-accordion-item value="shipping">
        <uf-accordion-trigger>What are the shipping options?</uf-accordion-trigger>
        <uf-accordion-content>
          Standard shipping takes 3–5 business days. Express arrives the next day.
        </uf-accordion-content>
      </uf-accordion-item>
      <uf-accordion-item value="returns">
        <uf-accordion-trigger>Can I return an item?</uf-accordion-trigger>
        <uf-accordion-content>
          Yes. Unused items can be returned within 30 days.
        </uf-accordion-content>
      </uf-accordion-item>
    </uf-accordion>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/astro";
---

<Accordion type="single">
  <AccordionItem value="shipping">
    <AccordionTrigger>What are the shipping options?</AccordionTrigger>
    <AccordionContent>
      Standard shipping takes 3–5 business days. Express arrives the next day.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="returns">
    <AccordionTrigger>Can I return an item?</AccordionTrigger>
    <AccordionContent>Yes. Unused items can be returned within 30 days.</AccordionContent>
  </AccordionItem>
</Accordion>
```

:::

## Multiple open items code

:::frameworks

**React**

```tsx
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/react";

export function Example() {
  return (
    <Accordion type="multiple" defaultValue={["a"]}>
      <AccordionItem value="a">
        <AccordionTrigger>
          <AccordionLabel>Account</AccordionLabel>
          <AccordionDescription>Profile and security</AccordionDescription>
        </AccordionTrigger>
        <AccordionContent>Change your name, email and password.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>
          <AccordionLabel>Billing</AccordionLabel>
          <AccordionDescription>Plans and invoices</AccordionDescription>
        </AccordionTrigger>
        <AccordionContent>Upgrade your plan or download past invoices.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/vue";
</script>

<template>
  <Accordion type="multiple" :defaultValue="['a']">
    <AccordionItem value="a">
      <AccordionTrigger>
        <AccordionLabel>Account</AccordionLabel>
        <AccordionDescription>Profile and security</AccordionDescription>
      </AccordionTrigger>
      <AccordionContent>Change your name, email and password.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="b">
      <AccordionTrigger>
        <AccordionLabel>Billing</AccordionLabel>
        <AccordionDescription>Plans and invoices</AccordionDescription>
      </AccordionTrigger>
      <AccordionContent>Upgrade your plan or download past invoices.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/svelte";
</script>

<Accordion type="multiple" defaultValue={["a"]}>
  <AccordionItem value="a">
    <AccordionTrigger>
      <AccordionLabel>Account</AccordionLabel>
      <AccordionDescription>Profile and security</AccordionDescription>
    </AccordionTrigger>
    <AccordionContent>Change your name, email and password.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="b">
    <AccordionTrigger>
      <AccordionLabel>Billing</AccordionLabel>
      <AccordionDescription>Plans and invoices</AccordionDescription>
    </AccordionTrigger>
    <AccordionContent>Upgrade your plan or download past invoices.</AccordionContent>
  </AccordionItem>
</Accordion>
```

**Solid**

```tsx
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Accordion type="multiple" defaultValue={["a"]}>
      <AccordionItem value="a">
        <AccordionTrigger>
          <AccordionLabel>Account</AccordionLabel>
          <AccordionDescription>Profile and security</AccordionDescription>
        </AccordionTrigger>
        <AccordionContent>Change your name, email and password.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>
          <AccordionLabel>Billing</AccordionLabel>
          <AccordionDescription>Plans and invoices</AccordionDescription>
        </AccordionTrigger>
        <AccordionContent>Upgrade your plan or download past invoices.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Accordion type="multiple" defaultValue={["a"]}>
      <AccordionItem value="a">
        <AccordionTrigger>
          <AccordionLabel>Account</AccordionLabel>
          <AccordionDescription>Profile and security</AccordionDescription>
        </AccordionTrigger>
        <AccordionContent>Change your name, email and password.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>
          <AccordionLabel>Billing</AccordionLabel>
          <AccordionDescription>Plans and invoices</AccordionDescription>
        </AccordionTrigger>
        <AccordionContent>Upgrade your plan or download past invoices.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger],
  template: `
    <uf-accordion type="multiple" [defaultValue]="["a"]">
      <uf-accordion-item value="a">
        <uf-accordion-trigger>
          <uf-accordion-label>Account</uf-accordion-label>
          <uf-accordion-description>Profile and security</uf-accordion-description>
        </uf-accordion-trigger>
        <uf-accordion-content>Change your name, email and password.</uf-accordion-content>
      </uf-accordion-item>
      <uf-accordion-item value="b">
        <uf-accordion-trigger>
          <uf-accordion-label>Billing</uf-accordion-label>
          <uf-accordion-description>Plans and invoices</uf-accordion-description>
        </uf-accordion-trigger>
        <uf-accordion-content>Upgrade your plan or download past invoices.</uf-accordion-content>
      </uf-accordion-item>
    </uf-accordion>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@butterui/astro";
---

<Accordion type="multiple" defaultValue={["a"]}>
  <AccordionItem value="a">
    <AccordionTrigger>
      <AccordionLabel>Account</AccordionLabel>
      <AccordionDescription>Profile and security</AccordionDescription>
    </AccordionTrigger>
    <AccordionContent>Change your name, email and password.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="b">
    <AccordionTrigger>
      <AccordionLabel>Billing</AccordionLabel>
      <AccordionDescription>Plans and invoices</AccordionDescription>
    </AccordionTrigger>
    <AccordionContent>Upgrade your plan or download past invoices.</AccordionContent>
  </AccordionItem>
</Accordion>
```

:::

## Disabled item code

:::frameworks

**React**

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/react";

export function Example() {
  return (
    <Accordion defaultValue={["plan"]}>
      <AccordionItem value="plan">
        <AccordionTrigger>Your plan</AccordionTrigger>
        <AccordionContent>You're on the Team plan, billed monthly.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="sso" disabled>
        <AccordionTrigger>Single sign-on (Enterprise only)</AccordionTrigger>
        <AccordionContent>Connect your identity provider.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/vue";
</script>

<template>
  <Accordion :defaultValue="['plan']">
    <AccordionItem value="plan">
      <AccordionTrigger>Your plan</AccordionTrigger>
      <AccordionContent>You're on the Team plan, billed monthly.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="sso" disabled>
      <AccordionTrigger>Single sign-on (Enterprise only)</AccordionTrigger>
      <AccordionContent>Connect your identity provider.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/svelte";
</script>

<Accordion defaultValue={["plan"]}>
  <AccordionItem value="plan">
    <AccordionTrigger>Your plan</AccordionTrigger>
    <AccordionContent>You're on the Team plan, billed monthly.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="sso" disabled>
    <AccordionTrigger>Single sign-on (Enterprise only)</AccordionTrigger>
    <AccordionContent>Connect your identity provider.</AccordionContent>
  </AccordionItem>
</Accordion>
```

**Solid**

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/solid";

export function Example() {
  return (
    <Accordion defaultValue={["plan"]}>
      <AccordionItem value="plan">
        <AccordionTrigger>Your plan</AccordionTrigger>
        <AccordionContent>You're on the Team plan, billed monthly.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="sso" disabled>
        <AccordionTrigger>Single sign-on (Enterprise only)</AccordionTrigger>
        <AccordionContent>Connect your identity provider.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Accordion defaultValue={["plan"]}>
      <AccordionItem value="plan">
        <AccordionTrigger>Your plan</AccordionTrigger>
        <AccordionContent>You're on the Team plan, billed monthly.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="sso" disabled>
        <AccordionTrigger>Single sign-on (Enterprise only)</AccordionTrigger>
        <AccordionContent>Connect your identity provider.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Accordion, AccordionContent, AccordionItem, AccordionTrigger],
  template: `
    <uf-accordion [defaultValue]="["plan"]">
      <uf-accordion-item value="plan">
        <uf-accordion-trigger>Your plan</uf-accordion-trigger>
        <uf-accordion-content>You're on the Team plan, billed monthly.</uf-accordion-content>
      </uf-accordion-item>
      <uf-accordion-item value="sso" [disabled]="true">
        <uf-accordion-trigger>Single sign-on (Enterprise only)</uf-accordion-trigger>
        <uf-accordion-content>Connect your identity provider.</uf-accordion-content>
      </uf-accordion-item>
    </uf-accordion>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/astro";
---

<Accordion defaultValue={["plan"]}>
  <AccordionItem value="plan">
    <AccordionTrigger>Your plan</AccordionTrigger>
    <AccordionContent>You're on the Team plan, billed monthly.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="sso" disabled>
    <AccordionTrigger>Single sign-on (Enterprise only)</AccordionTrigger>
    <AccordionContent>Connect your identity provider.</AccordionContent>
  </AccordionItem>
</Accordion>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island. Its events are DOM events on the component's root element, such as `addEventListener("dismiss", …)`.
:::

## API reference

### Accordion

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"single" \| "multiple"` | `"single"` | `single` keeps at most one item open; `multiple` lets any number be open. |
| `defaultValue` | `string[]` | `[]` | The items open at first, when the `value` model isn't bound. |
| `disabled` | `boolean` | `false` | Disables every item. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | `onValueChange` | The `value` of each open item. |

Angular selector: `<uf-accordion>`

### AccordionContent

Angular selector: `<uf-accordion-content>`

### AccordionDescription

Angular selector: `<uf-accordion-description>`

### AccordionItem

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | — | Identifies this item in the Accordion's value. |
| `disabled` | `boolean` | `false` | Stops this item from opening or closing. |

\* Required.

Angular selector: `<uf-accordion-item>`

### AccordionLabel

Angular selector: `<uf-accordion-label>`

### AccordionTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3` | The heading level the trigger sits in, for screen readers' heading lists (default 3). |

Angular selector: `<uf-accordion-trigger>`
