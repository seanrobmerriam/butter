---
title: Confirmation
description: "Asks for approval before an agent does something."
---

## Usage

Its content shows what's to be approved. The buttons set the `decision` model to `approved` or `rejected`, and a line that says so replaces them.

::example{name="confirmation/usage"}

## Destructive action

`destructive` colours the approve button for something that can't be undone. Name the action on the button.

::example{name="confirmation/destructive-action"}

## Already decided

Pass `decision` to show a request from earlier in the conversation with its outcome.

::example{name="confirmation/already-decided"}

Asks before an agent does something. The buttons set the decision (the `decision` model: `pending`, `approved` or `rejected`), and a line that says so replaces them. Its content shows what's to be approved, such as a command.

## Import

:::frameworks

**React**

```ts
import { Confirmation } from "@butterui/react";
```

**Vue**

```ts
import { Confirmation } from "@butterui/vue";
```

**Svelte**

```ts
import { Confirmation } from "@butterui/svelte";
```

**Solid**

```ts
import { Confirmation } from "@butterui/solid";
```

**Qwik**

```ts
import { Confirmation } from "@butterui/qwik";
```

**Angular**

```ts
import { Confirmation } from "@butterui/angular";
```

**Astro**

```ts
import { Confirmation } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Confirmation } from "@butterui/react";

export function Example() {
  return (
    <Confirmation
      title="Run this command?"
      description="It installs a package in your project."
      className="max-w-md"
    >
      <code className="block overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
        pnpm add date-fns
      </code>
    </Confirmation>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Confirmation } from "@butterui/vue";
</script>

<template>
  <Confirmation
    title="Run this command?"
    description="It installs a package in your project."
    class="max-w-md"
  >
    <code class="block overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
      pnpm add date-fns
    </code>
  </Confirmation>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Confirmation } from "@butterui/svelte";
</script>

<Confirmation
  title="Run this command?"
  description="It installs a package in your project."
  class="max-w-md"
>
  <code class="block overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
    pnpm add date-fns
  </code>
</Confirmation>
```

**Solid**

```tsx
import { Confirmation } from "@butterui/solid";

export function Example() {
  return (
    <Confirmation
      title="Run this command?"
      description="It installs a package in your project."
      class="max-w-md"
    >
      <code class="block overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
        pnpm add date-fns
      </code>
    </Confirmation>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Confirmation } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Confirmation
      title="Run this command?"
      description="It installs a package in your project."
      class="max-w-md"
    >
      <code class="block overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
        pnpm add date-fns
      </code>
    </Confirmation>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Confirmation } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Confirmation],
  template: `
    <uf-confirmation
      title="Run this command?"
      description="It installs a package in your project."
      class="max-w-md"
    >
      <code class="block overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
        pnpm add date-fns
      </code>
    </uf-confirmation>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Confirmation } from "@butterui/astro";
---

<Confirmation
  title="Run this command?"
  description="It installs a package in your project."
  class="max-w-md"
>
  <code class="block overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
    pnpm add date-fns
  </code>
</Confirmation>
```

:::

## Destructive action code

:::frameworks

**React**

```tsx
import { Confirmation } from "@butterui/react";

export function Example() {
  return (
    <Confirmation
      title="Delete 14 files from the staging bucket?"
      approveLabel="Delete files"
      approvedMessage="Files deleted"
      rejectedMessage="Files kept"
      destructive
      className="max-w-md"
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Confirmation } from "@butterui/vue";
</script>

<template>
  <Confirmation
    title="Delete 14 files from the staging bucket?"
    approveLabel="Delete files"
    approvedMessage="Files deleted"
    rejectedMessage="Files kept"
    destructive
    class="max-w-md"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Confirmation } from "@butterui/svelte";
</script>

<Confirmation
  title="Delete 14 files from the staging bucket?"
  approveLabel="Delete files"
  approvedMessage="Files deleted"
  rejectedMessage="Files kept"
  destructive
  class="max-w-md"
/>
```

**Solid**

```tsx
import { Confirmation } from "@butterui/solid";

export function Example() {
  return (
    <Confirmation
      title="Delete 14 files from the staging bucket?"
      approveLabel="Delete files"
      approvedMessage="Files deleted"
      rejectedMessage="Files kept"
      destructive
      class="max-w-md"
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Confirmation } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Confirmation
      title="Delete 14 files from the staging bucket?"
      approveLabel="Delete files"
      approvedMessage="Files deleted"
      rejectedMessage="Files kept"
      destructive
      class="max-w-md"
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Confirmation } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Confirmation],
  template: `
    <uf-confirmation
      title="Delete 14 files from the staging bucket?"
      approveLabel="Delete files"
      approvedMessage="Files deleted"
      rejectedMessage="Files kept"
      [destructive]="true"
      class="max-w-md"
    />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Confirmation } from "@butterui/astro";
---

<Confirmation
  title="Delete 14 files from the staging bucket?"
  approveLabel="Delete files"
  approvedMessage="Files deleted"
  rejectedMessage="Files kept"
  destructive
  class="max-w-md"
/>
```

:::

## Already decided code

:::frameworks

**React**

```tsx
import { Confirmation } from "@butterui/react";

export function Example() {
  return (
    <Confirmation
      title="Send the invoice to Acme?"
      decision="approved"
      approvedMessage="Invoice sent"
      className="max-w-md"
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Confirmation } from "@butterui/vue";
</script>

<template>
  <Confirmation
    title="Send the invoice to Acme?"
    decision="approved"
    approvedMessage="Invoice sent"
    class="max-w-md"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Confirmation } from "@butterui/svelte";
</script>

<Confirmation
  title="Send the invoice to Acme?"
  decision="approved"
  approvedMessage="Invoice sent"
  class="max-w-md"
/>
```

**Solid**

```tsx
import { Confirmation } from "@butterui/solid";

export function Example() {
  return (
    <Confirmation
      title="Send the invoice to Acme?"
      decision="approved"
      approvedMessage="Invoice sent"
      class="max-w-md"
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Confirmation } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Confirmation
      title="Send the invoice to Acme?"
      decision="approved"
      approvedMessage="Invoice sent"
      class="max-w-md"
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Confirmation } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Confirmation],
  template: `
    <uf-confirmation
      title="Send the invoice to Acme?"
      decision="approved"
      approvedMessage="Invoice sent"
      class="max-w-md"
    />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Confirmation } from "@butterui/astro";
---

<Confirmation
  title="Send the invoice to Acme?"
  decision="approved"
  approvedMessage="Invoice sent"
  class="max-w-md"
/>
```

:::

After a decision, focus moves to the line that replaces the buttons, so keyboard and screen reader users keep their place. In Astro, it dispatches a `decisionchange` DOM event with `{ decision }` in its `detail`.

The buttons only record the choice. Check the approval on your server before the agent acts on it.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-decision`, `data-destructive` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="confirmation"][data-decision="approved"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` * | `string` | — | What the agent asks to do. |
| `description` | `string` | — | Why, or what it affects. |
| `approveLabel` | `string` | `"Approve"` | The approve button's text. |
| `rejectLabel` | `string` | `"Reject"` | The reject button's text. |
| `approvedMessage` | `string` | `"Approved"` | Replaces the buttons once approved. |
| `rejectedMessage` | `string` | `"Rejected"` | Replaces the buttons once rejected. |
| `destructive` | `boolean` | `false` | Makes the approve button a destructive one, for an action that can't be undone. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `decision` | `"pending" \| "approved" \| "rejected"` | `onDecisionChange` | What was decided: `pending`, `approved` or `rejected`. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"confirmation"` | Names the part, on its root element. |
| `data-decision` | `"pending" \| "approved" \| "rejected"` | The decision so far. |
| `data-destructive` | present or absent | Present when `destructive` is true. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Inside it:

- `[data-slot="confirmation-title"]`: The title.
- `[data-slot="confirmation-actions"]`: The approve and reject buttons.
- `[data-slot="confirmation-result"]`: The message shown once decided.

Angular selector: `<uf-confirmation>`

### Types

```ts
export type ConfirmationDecision = "pending" | "approved" | "rejected";
```
