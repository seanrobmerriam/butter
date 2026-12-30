---
title: Input OTP
description: "A one-time-code field split into single-character slots."
---

## Usage

Give each slot its `index`. Typing moves to the next slot, Backspace and the arrow keys move back, and pasting a code fills the slots. The `complete` event fires once every slot is filled. `label` names the field for screen readers (default "One-time code").

::example{name="input-otp/usage"}

## Pattern

`pattern` takes `digits` (the default, which opens a number pad on phones), `alphanumeric`, or a regex of your own. Characters that don't match are dropped.

::example{name="input-otp/pattern"}

## Sizes

`size` takes the same names as Button: `xs`, `sm`, `default`, `lg` and `xl`.

::example{name="input-otp/sizes"}

## Invalid

Set `invalid` on InputOTP to mark every slot, such as after a wrong code, or on one InputOTPSlot to mark only that slot.

::example{name="input-otp/invalid"}

A one-time-code field of InputOTPSlots (the `value` model). Typing fills a slot and moves to the next; Backspace in an empty slot clears the one before; arrows, Home and End move between slots; a paste fills the slots from the focused one. Emits `complete` once every slot is filled.

## Import

:::frameworks

**React**

```ts
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/react";
```

**Vue**

```ts
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/vue";
```

**Svelte**

```ts
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/svelte";
```

**Solid**

```ts
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/solid";
```

**Qwik**

```ts
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/qwik";
```

**Angular**

```ts
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/angular";
```

**Astro**

```ts
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/react";

export function Example() {
  return (
    <InputOTP maxLength={6} name="code">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/vue";
</script>

<template>
  <InputOTP :maxLength="6" name="code">
    <InputOTPGroup>
      <InputOTPSlot :index="0" />
      <InputOTPSlot :index="1" />
      <InputOTPSlot :index="2" />
    </InputOTPGroup>
    <InputOTPSeparator />
    <InputOTPGroup>
      <InputOTPSlot :index="3" />
      <InputOTPSlot :index="4" />
      <InputOTPSlot :index="5" />
    </InputOTPGroup>
  </InputOTP>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/svelte";
</script>

<InputOTP maxLength={6} name="code">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>
```

**Solid**

```tsx
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/solid";

export function Example() {
  return (
    <InputOTP maxLength={6} name="code">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <InputOTP maxLength={6} name="code">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot],
  template: `
    <uf-input-otp [maxLength]="6" name="code">
      <uf-input-otp-group>
        <uf-input-otp-slot [index]="0" />
        <uf-input-otp-slot [index]="1" />
        <uf-input-otp-slot [index]="2" />
      </uf-input-otp-group>
      <uf-input-otp-separator />
      <uf-input-otp-group>
        <uf-input-otp-slot [index]="3" />
        <uf-input-otp-slot [index]="4" />
        <uf-input-otp-slot [index]="5" />
      </uf-input-otp-group>
    </uf-input-otp>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@butterui/astro";
---

<InputOTP maxLength={6} name="code">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>
```

:::

## Pattern code

:::frameworks

**React**

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/react";

export function Example() {
  return (
    <InputOTP maxLength={6} pattern="alphanumeric">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/vue";
</script>

<template>
  <InputOTP :maxLength="6" pattern="alphanumeric">
    <InputOTPGroup>
      <InputOTPSlot :index="0" />
      <InputOTPSlot :index="1" />
      <InputOTPSlot :index="2" />
      <InputOTPSlot :index="3" />
      <InputOTPSlot :index="4" />
      <InputOTPSlot :index="5" />
    </InputOTPGroup>
  </InputOTP>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/svelte";
</script>

<InputOTP maxLength={6} pattern="alphanumeric">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>
```

**Solid**

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/solid";

export function Example() {
  return (
    <InputOTP maxLength={6} pattern="alphanumeric">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <InputOTP maxLength={6} pattern="alphanumeric">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [InputOTP, InputOTPGroup, InputOTPSlot],
  template: `
    <uf-input-otp [maxLength]="6" pattern="alphanumeric">
      <uf-input-otp-group>
        <uf-input-otp-slot [index]="0" />
        <uf-input-otp-slot [index]="1" />
        <uf-input-otp-slot [index]="2" />
        <uf-input-otp-slot [index]="3" />
        <uf-input-otp-slot [index]="4" />
        <uf-input-otp-slot [index]="5" />
      </uf-input-otp-group>
    </uf-input-otp>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/astro";
---

<InputOTP maxLength={6} pattern="alphanumeric">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/react";

export function Example() {
  return (
    <>
      <InputOTP maxLength={4} size="sm">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <InputOTP maxLength={4} size="default">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <InputOTP maxLength={4} size="lg">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/vue";
</script>

<template>
  <InputOTP :maxLength="4" size="sm">
    <InputOTPGroup>
      <InputOTPSlot :index="0" />
      <InputOTPSlot :index="1" />
      <InputOTPSlot :index="2" />
      <InputOTPSlot :index="3" />
    </InputOTPGroup>
  </InputOTP>
  <InputOTP :maxLength="4" size="default">
    <InputOTPGroup>
      <InputOTPSlot :index="0" />
      <InputOTPSlot :index="1" />
      <InputOTPSlot :index="2" />
      <InputOTPSlot :index="3" />
    </InputOTPGroup>
  </InputOTP>
  <InputOTP :maxLength="4" size="lg">
    <InputOTPGroup>
      <InputOTPSlot :index="0" />
      <InputOTPSlot :index="1" />
      <InputOTPSlot :index="2" />
      <InputOTPSlot :index="3" />
    </InputOTPGroup>
  </InputOTP>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/svelte";
</script>

<InputOTP maxLength={4} size="sm">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>
<InputOTP maxLength={4} size="default">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>
<InputOTP maxLength={4} size="lg">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>
```

**Solid**

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/solid";

export function Example() {
  return (
    <>
      <InputOTP maxLength={4} size="sm">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <InputOTP maxLength={4} size="default">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <InputOTP maxLength={4} size="lg">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <>
      <InputOTP maxLength={4} size="sm">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <InputOTP maxLength={4} size="default">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <InputOTP maxLength={4} size="lg">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [InputOTP, InputOTPGroup, InputOTPSlot],
  template: `
    <uf-input-otp [maxLength]="4" size="sm">
      <uf-input-otp-group>
        <uf-input-otp-slot [index]="0" />
        <uf-input-otp-slot [index]="1" />
        <uf-input-otp-slot [index]="2" />
        <uf-input-otp-slot [index]="3" />
      </uf-input-otp-group>
    </uf-input-otp>
    <uf-input-otp [maxLength]="4" size="default">
      <uf-input-otp-group>
        <uf-input-otp-slot [index]="0" />
        <uf-input-otp-slot [index]="1" />
        <uf-input-otp-slot [index]="2" />
        <uf-input-otp-slot [index]="3" />
      </uf-input-otp-group>
    </uf-input-otp>
    <uf-input-otp [maxLength]="4" size="lg">
      <uf-input-otp-group>
        <uf-input-otp-slot [index]="0" />
        <uf-input-otp-slot [index]="1" />
        <uf-input-otp-slot [index]="2" />
        <uf-input-otp-slot [index]="3" />
      </uf-input-otp-group>
    </uf-input-otp>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/astro";
---

<InputOTP maxLength={4} size="sm">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>
<InputOTP maxLength={4} size="default">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>
<InputOTP maxLength={4} size="lg">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>
```

:::

## Invalid code

:::frameworks

**React**

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/react";

export function Example() {
  return (
    <InputOTP maxLength={4} invalid defaultValue="1234">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/vue";
</script>

<template>
  <InputOTP :maxLength="4" invalid defaultValue="1234">
    <InputOTPGroup>
      <InputOTPSlot :index="0" />
      <InputOTPSlot :index="1" />
      <InputOTPSlot :index="2" />
      <InputOTPSlot :index="3" />
    </InputOTPGroup>
  </InputOTP>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/svelte";
</script>

<InputOTP maxLength={4} invalid defaultValue="1234">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>
```

**Solid**

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/solid";

export function Example() {
  return (
    <InputOTP maxLength={4} invalid defaultValue="1234">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <InputOTP maxLength={4} invalid defaultValue="1234">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [InputOTP, InputOTPGroup, InputOTPSlot],
  template: `
    <uf-input-otp [maxLength]="4" [invalid]="true" defaultValue="1234">
      <uf-input-otp-group>
        <uf-input-otp-slot [index]="0" />
        <uf-input-otp-slot [index]="1" />
        <uf-input-otp-slot [index]="2" />
        <uf-input-otp-slot [index]="3" />
      </uf-input-otp-group>
    </uf-input-otp>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/astro";
---

<InputOTP maxLength={4} invalid defaultValue="1234">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island. Its events are DOM events on the component's root element, such as `addEventListener("complete", …)`.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size`, `data-disabled`, `data-invalid` and `data-filled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="input-otp"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### InputOTP

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `maxLength` * | `number` | — | Maximum length of the OTP (number of slots) |
| `pattern` | `string` | `"digits"` | "digits", "alphanumeric", or a regex of your own (default: digits) |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `invalid` | `boolean` | `false` | Marks every slot invalid, such as after a wrong code. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Slot size: xs, sm, default, lg or xl. |
| `label` | `string` | `"One-time code"` | Names the group of slots for screen readers. |
| `defaultValue` | `string` | `""` | Initial value, when the `value` model isn't bound. |
| `name` | `string` | — | Name attribute for form submission |

\* Required.

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The characters entered. |

#### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `complete` | `onComplete` | `string` | Fires with the full code once every slot is filled. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input-otp"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |
| `data-invalid` | present or absent | Present when `invalid` is true. |

Angular selector: `<uf-input-otp>`

### InputOTPGroup

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input-otp-group"` | Names the part, on its root element. |

Angular selector: `<uf-input-otp-group>`

### InputOTPSeparator

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input-otp-separator"` | Names the part, on its root element. |

Angular selector: `<uf-input-otp-separator>`

### InputOTPSlot

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `index` * | `number` | — | Index of the slot (0-based) |
| `invalid` | `boolean` | `false` | Marks this slot invalid. Set `invalid` on InputOTP to mark them all. |

\* Required.

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"input-otp-slot"` | Names the part. The attributes are on the slot's input, inside a wrapper. |
| `data-filled` | present or absent | Present when the slot holds a character. |
| `data-invalid` | present or absent | Present when `invalid` is true. |

Angular selector: `<uf-input-otp-slot>`
