---
title: Mockup
description: "Frames for showing a screenshot or demo inside a browser window, a phone, a tablet or a monitor, and a placeholder payment card."
---

## Browser

`BrowserMockup` draws a window with a toolbar; `url` sets the address it shows. Put the page inside it.

::example{name="mockup/browser"}

## Phone

`PhoneMockup` has a tall screen with rounded corners and a camera notch. It grows to fill its container up to `max-w-xs`; set a width with `class`.

::example{name="mockup/phone"}

## Tablet

`IPadMockup` frames a tablet screen in a 4 by 3 ratio.

::example{name="mockup/tablet"}

## Computer

`ComputerMockup` frames a widescreen monitor (16 by 9) on a stand.

::example{name="mockup/computer"}

## Payment card

`CreditCardMockup` shows a placeholder card. `variant` picks credit or debit, and `lastFour`, `cardholder` and `expiry` set its details. Content you pass in replaces the default face.

::example{name="mockup/payment-card"}

## Import

:::frameworks

**React**

```ts
import { BrowserMockup, ComputerMockup, CreditCardMockup, IPadMockup, PhoneMockup } from "@butterui/react";
```

**Vue**

```ts
import { BrowserMockup, ComputerMockup, CreditCardMockup, IPadMockup, PhoneMockup } from "@butterui/vue";
```

**Svelte**

```ts
import { BrowserMockup, ComputerMockup, CreditCardMockup, IPadMockup, PhoneMockup } from "@butterui/svelte";
```

**Solid**

```ts
import { BrowserMockup, ComputerMockup, CreditCardMockup, IPadMockup, PhoneMockup } from "@butterui/solid";
```

**Qwik**

```ts
import { BrowserMockup, ComputerMockup, CreditCardMockup, IPadMockup, PhoneMockup } from "@butterui/qwik";
```

**Angular**

```ts
import { BrowserMockup, ComputerMockup, CreditCardMockup, IPadMockup, PhoneMockup } from "@butterui/angular";
```

**Astro**

```ts
import { BrowserMockup, ComputerMockup, CreditCardMockup, IPadMockup, PhoneMockup } from "@butterui/astro";
```

:::

## Browser code

:::frameworks

**React**

```tsx
import { BrowserMockup } from "@butterui/react";

export function Example() {
  return (
    <BrowserMockup url="butterui.cc" className="max-w-lg">
      <div className="grid h-40 place-items-center bg-muted/50 text-sm text-muted-foreground">
        Your page here
      </div>
    </BrowserMockup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { BrowserMockup } from "@butterui/vue";
</script>

<template>
  <BrowserMockup url="butterui.cc" class="max-w-lg">
    <div class="grid h-40 place-items-center bg-muted/50 text-sm text-muted-foreground">
      Your page here
    </div>
  </BrowserMockup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { BrowserMockup } from "@butterui/svelte";
</script>

<BrowserMockup url="butterui.cc" class="max-w-lg">
  <div class="grid h-40 place-items-center bg-muted/50 text-sm text-muted-foreground">
    Your page here
  </div>
</BrowserMockup>
```

**Solid**

```tsx
import { BrowserMockup } from "@butterui/solid";

export function Example() {
  return (
    <BrowserMockup url="butterui.cc" class="max-w-lg">
      <div class="grid h-40 place-items-center bg-muted/50 text-sm text-muted-foreground">
        Your page here
      </div>
    </BrowserMockup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { BrowserMockup } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <BrowserMockup url="butterui.cc" class="max-w-lg">
      <div class="grid h-40 place-items-center bg-muted/50 text-sm text-muted-foreground">
        Your page here
      </div>
    </BrowserMockup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { BrowserMockup } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [BrowserMockup],
  template: `
    <uf-browser-mockup url="butterui.cc" class="max-w-lg">
      <div class="grid h-40 place-items-center bg-muted/50 text-sm text-muted-foreground">
        Your page here
      </div>
    </uf-browser-mockup>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { BrowserMockup } from "@butterui/astro";
---

<BrowserMockup url="butterui.cc" class="max-w-lg">
  <div class="grid h-40 place-items-center bg-muted/50 text-sm text-muted-foreground">
    Your page here
  </div>
</BrowserMockup>
```

:::

## Phone code

:::frameworks

**React**

```tsx
import { PhoneMockup } from "@butterui/react";

export function Example() {
  return (
    <PhoneMockup className="w-48">
      <div className="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        App screen
      </div>
    </PhoneMockup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { PhoneMockup } from "@butterui/vue";
</script>

<template>
  <PhoneMockup class="w-48">
    <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
      App screen
    </div>
  </PhoneMockup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { PhoneMockup } from "@butterui/svelte";
</script>

<PhoneMockup class="w-48">
  <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
    App screen
  </div>
</PhoneMockup>
```

**Solid**

```tsx
import { PhoneMockup } from "@butterui/solid";

export function Example() {
  return (
    <PhoneMockup class="w-48">
      <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        App screen
      </div>
    </PhoneMockup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { PhoneMockup } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <PhoneMockup class="w-48">
      <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        App screen
      </div>
    </PhoneMockup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { PhoneMockup } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [PhoneMockup],
  template: `
    <uf-phone-mockup class="w-48">
      <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        App screen
      </div>
    </uf-phone-mockup>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { PhoneMockup } from "@butterui/astro";
---

<PhoneMockup class="w-48">
  <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
    App screen
  </div>
</PhoneMockup>
```

:::

## Tablet code

:::frameworks

**React**

```tsx
import { IPadMockup } from "@butterui/react";

export function Example() {
  return (
    <IPadMockup className="max-w-md">
      <div className="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        Tablet screen
      </div>
    </IPadMockup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { IPadMockup } from "@butterui/vue";
</script>

<template>
  <IPadMockup class="max-w-md">
    <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
      Tablet screen
    </div>
  </IPadMockup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { IPadMockup } from "@butterui/svelte";
</script>

<IPadMockup class="max-w-md">
  <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
    Tablet screen
  </div>
</IPadMockup>
```

**Solid**

```tsx
import { IPadMockup } from "@butterui/solid";

export function Example() {
  return (
    <IPadMockup class="max-w-md">
      <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        Tablet screen
      </div>
    </IPadMockup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { IPadMockup } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <IPadMockup class="max-w-md">
      <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        Tablet screen
      </div>
    </IPadMockup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { IPadMockup } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [IPadMockup],
  template: `
    <uf-i-pad-mockup class="max-w-md">
      <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        Tablet screen
      </div>
    </uf-i-pad-mockup>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { IPadMockup } from "@butterui/astro";
---

<IPadMockup class="max-w-md">
  <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
    Tablet screen
  </div>
</IPadMockup>
```

:::

## Computer code

:::frameworks

**React**

```tsx
import { ComputerMockup } from "@butterui/react";

export function Example() {
  return (
    <ComputerMockup className="max-w-md">
      <div className="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        Desktop screen
      </div>
    </ComputerMockup>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { ComputerMockup } from "@butterui/vue";
</script>

<template>
  <ComputerMockup class="max-w-md">
    <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
      Desktop screen
    </div>
  </ComputerMockup>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { ComputerMockup } from "@butterui/svelte";
</script>

<ComputerMockup class="max-w-md">
  <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
    Desktop screen
  </div>
</ComputerMockup>
```

**Solid**

```tsx
import { ComputerMockup } from "@butterui/solid";

export function Example() {
  return (
    <ComputerMockup class="max-w-md">
      <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        Desktop screen
      </div>
    </ComputerMockup>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { ComputerMockup } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <ComputerMockup class="max-w-md">
      <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        Desktop screen
      </div>
    </ComputerMockup>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { ComputerMockup } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [ComputerMockup],
  template: `
    <uf-computer-mockup class="max-w-md">
      <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
        Desktop screen
      </div>
    </uf-computer-mockup>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { ComputerMockup } from "@butterui/astro";
---

<ComputerMockup class="max-w-md">
  <div class="grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground">
    Desktop screen
  </div>
</ComputerMockup>
```

:::

## Payment card code

:::frameworks

**React**

```tsx
import { CreditCardMockup } from "@butterui/react";

export function Example() {
  return (
    <CreditCardMockup
      variant="debit"
      lastFour="1234"
      cardholder="Ada Lovelace"
      expiry="08/29"
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { CreditCardMockup } from "@butterui/vue";
</script>

<template>
  <CreditCardMockup
    variant="debit"
    lastFour="1234"
    cardholder="Ada Lovelace"
    expiry="08/29"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { CreditCardMockup } from "@butterui/svelte";
</script>

<CreditCardMockup
  variant="debit"
  lastFour="1234"
  cardholder="Ada Lovelace"
  expiry="08/29"
/>
```

**Solid**

```tsx
import { CreditCardMockup } from "@butterui/solid";

export function Example() {
  return (
    <CreditCardMockup
      variant="debit"
      lastFour="1234"
      cardholder="Ada Lovelace"
      expiry="08/29"
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { CreditCardMockup } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <CreditCardMockup
      variant="debit"
      lastFour="1234"
      cardholder="Ada Lovelace"
      expiry="08/29"
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { CreditCardMockup } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [CreditCardMockup],
  template: `
    <uf-credit-card-mockup
      variant="debit"
      lastFour="1234"
      cardholder="Ada Lovelace"
      expiry="08/29"
    />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { CreditCardMockup } from "@butterui/astro";
---

<CreditCardMockup
  variant="debit"
  lastFour="1234"
  cardholder="Ada Lovelace"
  expiry="08/29"
/>
```

:::

## Styling

Each part has a `data-slot`, and this component also sets `data-variant`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="credit-card-mockup"][data-variant="debit"] {
  /* your styles */
}
```

## API reference

### BrowserMockup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `url` | `string` | `"example.com"` | The address shown in the toolbar. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"browser-mockup"` | Names the part, on its root element. |

Angular selector: `<uf-browser-mockup>`

### ComputerMockup

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"computer-mockup"` | Names the part, on its root element. |

Angular selector: `<uf-computer-mockup>`

### CreditCardMockup

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"credit" \| "debit"` | `"credit"` | The card type printed in the top corner. |
| `lastFour` | `string` | `"4242"` | The last four digits of the card number. |
| `cardholder` | `string` | `"Alex Morgan"` | The name on the card. |
| `expiry` | `string` | `"12/30"` | The expiry date, as MM/YY. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"credit-card-mockup"` | Names the part, on its root element. |
| `data-variant` | `"credit" \| "debit"` | The `variant` prop. |

Angular selector: `<uf-credit-card-mockup>`

### IPadMockup

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"ipad-mockup"` | Names the part, on its root element. |

Angular selector: `<uf-i-pad-mockup>`

### PhoneMockup

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"phone-mockup"` | Names the part, on its root element. |

Angular selector: `<uf-phone-mockup>`
