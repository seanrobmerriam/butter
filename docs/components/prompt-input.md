---
title: Prompt Input
description: "The box where people write to a model, with files, tools and a send button."
---

## Usage

Enter sends and Shift+Enter starts a new line. Sending emits `send` with the text, then empties the box. It grows with the text, up to a point.

::example{name="prompt-input/usage"}

## Files and tools

`attachments` lets people add files with a button, by pasting, or by dropping them on the box; `accept` and `maxSize` limit them. Put other controls in the `tools` slot.

::example{name="prompt-input/files-and-tools"}

## During the reply

Set `status` to `submitted` while the message waits for its reply, then `streaming` while the reply arrives: the send button becomes a stop button, which emits `stop`. People can write their next message meanwhile. Set it back to `ready` after.

::example{name="prompt-input/during-the-reply"}

Where people write to a model (the `value` model). Enter sends and Shift+Enter starts a new line; it grows with the text. Sending emits the `send` event with the text, then empties the text and the attached files (the `files` model), so read those in the handler. Put a ModelSelector or other controls in the `tools` slot.

## Import

:::frameworks

**React**

```ts
import { PromptInput } from "@butterui/react";
```

**Vue**

```ts
import { PromptInput } from "@butterui/vue";
```

**Svelte**

```ts
import { PromptInput } from "@butterui/svelte";
```

**Solid**

```ts
import { PromptInput } from "@butterui/solid";
```

**Qwik**

```ts
import { PromptInput } from "@butterui/qwik";
```

**Angular**

```ts
import { PromptInput } from "@butterui/angular";
```

**Astro**

```ts
import { PromptInput } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { PromptInput } from "@butterui/react";

export function Example() {
  return (
    <PromptInput className="max-w-lg" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { PromptInput } from "@butterui/vue";
</script>

<template>
  <PromptInput class="max-w-lg" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { PromptInput } from "@butterui/svelte";
</script>

<PromptInput class="max-w-lg" />
```

**Solid**

```tsx
import { PromptInput } from "@butterui/solid";

export function Example() {
  return (
    <PromptInput class="max-w-lg" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { PromptInput } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <PromptInput class="max-w-lg" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { PromptInput } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [PromptInput],
  template: `
    <uf-prompt-input class="max-w-lg" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { PromptInput } from "@butterui/astro";
---

<PromptInput class="max-w-lg" />
```

:::

## Files and tools code

:::frameworks

**React**

```tsx
import { ModelSelector, PromptInput } from "@butterui/react";

const models = [
  { value: "swift-2", label: "Swift 2" },
  { value: "deep-2", label: "Deep 2" },
];

export function Example() {
  return (
    <PromptInput
      attachments
      accept="image/*,.pdf"
      maxSize={5000000}
      placeholder="Describe what to change…"
      className="max-w-lg"
      tools={<ModelSelector models={models} defaultValue="swift-2" side="top" />}
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { ModelSelector, PromptInput } from "@butterui/vue";

const models = [
  { value: "swift-2", label: "Swift 2" },
  { value: "deep-2", label: "Deep 2" },
];
</script>

<template>
  <PromptInput
    attachments
    accept="image/*,.pdf"
    :maxSize="5000000"
    placeholder="Describe what to change…"
    class="max-w-lg"
  >
    <template #tools>
      <ModelSelector :models="models" defaultValue="swift-2" side="top" />
    </template>
  </PromptInput>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { ModelSelector, PromptInput } from "@butterui/svelte";

  const models = [
    { value: "swift-2", label: "Swift 2" },
    { value: "deep-2", label: "Deep 2" },
  ];
</script>

<PromptInput
  attachments
  accept="image/*,.pdf"
  maxSize={5000000}
  placeholder="Describe what to change…"
  class="max-w-lg"
>
  {#snippet tools()}
    <ModelSelector models={models} defaultValue="swift-2" side="top" />
  {/snippet}
</PromptInput>
```

**Solid**

```tsx
import { ModelSelector, PromptInput } from "@butterui/solid";

const models = [
  { value: "swift-2", label: "Swift 2" },
  { value: "deep-2", label: "Deep 2" },
];

export function Example() {
  return (
    <PromptInput
      attachments
      accept="image/*,.pdf"
      maxSize={5000000}
      placeholder="Describe what to change…"
      class="max-w-lg"
      tools={<ModelSelector models={models} defaultValue="swift-2" side="top" />}
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { ModelSelector, PromptInput } from "@butterui/qwik";

const models = [
  { value: "swift-2", label: "Swift 2" },
  { value: "deep-2", label: "Deep 2" },
];

export const Example = component$(() => {
  return (
    <PromptInput
      attachments
      accept="image/*,.pdf"
      maxSize={5000000}
      placeholder="Describe what to change…"
      class="max-w-lg"
      tools$={() => <ModelSelector models={models} defaultValue="swift-2" side="top" />}
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { ModelSelector, PromptInput, PromptInputTools } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [ModelSelector, PromptInput, PromptInputTools],
  template: `
    <uf-prompt-input
      [attachments]="true"
      accept="image/*,.pdf"
      [maxSize]="5000000"
      placeholder="Describe what to change…"
      class="max-w-lg"
    >
      <ng-template ufPromptInputTools>
        <uf-model-selector [models]="models" defaultValue="swift-2" side="top" />
      </ng-template>
    </uf-prompt-input>
  `,
})
export class Example {
  protected readonly models = [
    { value: "swift-2", label: "Swift 2" },
    { value: "deep-2", label: "Deep 2" },
  ];
}
```

**Astro**

```astro
---
import { ModelSelector, PromptInput } from "@butterui/astro";

const models = [
  { value: "swift-2", label: "Swift 2" },
  { value: "deep-2", label: "Deep 2" },
];
---

<PromptInput
  attachments
  accept="image/*,.pdf"
  maxSize={5000000}
  placeholder="Describe what to change…"
  class="max-w-lg"
>
  <ModelSelector slot="tools" models={models} defaultValue="swift-2" side="top" />
</PromptInput>
```

:::

## During the reply code

:::frameworks

**React**

```tsx
import { PromptInput } from "@butterui/react";

export function Example() {
  return (
    <PromptInput status="streaming" className="max-w-lg" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { PromptInput } from "@butterui/vue";
</script>

<template>
  <PromptInput status="streaming" class="max-w-lg" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { PromptInput } from "@butterui/svelte";
</script>

<PromptInput status="streaming" class="max-w-lg" />
```

**Solid**

```tsx
import { PromptInput } from "@butterui/solid";

export function Example() {
  return (
    <PromptInput status="streaming" class="max-w-lg" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { PromptInput } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <PromptInput status="streaming" class="max-w-lg" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { PromptInput } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [PromptInput],
  template: `
    <uf-prompt-input status="streaming" class="max-w-lg" />
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { PromptInput } from "@butterui/astro";
---

<PromptInput status="streaming" class="max-w-lg" />
```

:::

The attached files are in the `files` model. They're emptied right after `send`, so read them in its handler. In Astro, the form dispatches a `send` DOM event with `{ text, files }` in its `detail`, and `stop`; set its `data-status` attribute from your script as the reply arrives.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island. Its events are DOM events on the component's root element, such as `addEventListener("send", …)`.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-status` and `data-disabled`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="prompt-input"][data-status="streaming"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"ready" \| "submitted" \| "streaming"` | `"ready"` | `submitted` while a sent message waits for its reply, `streaming` while the reply arrives: the send button becomes a stop button. |
| `placeholder` | `string` | `"Ask anything…"` | Text shown while the field is empty. |
| `label` | `string` | `"Message"` | The text field's accessible name. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |
| `attachments` | `boolean` | `false` | Lets people attach files with a button, by pasting, or by dropping them on the prompt. |
| `accept` | `string` | `""` | The file types to take, as in FileUpload: `image/*,.pdf`. |
| `maxSize` | `number` | `0` | The largest file to take, in bytes. |
| `sendLabel` | `string` | `"Send"` | The send button's accessible name. |
| `stopLabel` | `string` | `"Stop"` | The stop button's accessible name. |
| `attachLabel` | `string` | `"Attach files"` | The attach button's accessible name. |

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `value` | `string` | `onValueChange` | The text entered. |
| `files` | `File[]` | `onFilesChange` | The attached files. |

### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `send` | `onSend` | `string` | Fires with the text when the prompt is sent, before the text and files are emptied. |
| `stop` | `onStop` | — | Fires when the stop button is clicked. |

### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `tools` | `tools` | Controls shown beside the send button, such as a ModelSelector. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"prompt-input"` | Names the part, on its root element. |
| `data-status` | `"ready" \| "submitted" \| "streaming"` | The `status` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Inside it:

- `[data-slot="prompt-input-field"]`: The text field.
- `[data-slot="prompt-input-tools"]`: The row of buttons under the field.
- `[data-slot="prompt-input-send"]`: The send button.
- `[data-slot="prompt-input-stop"]`: The stop button, shown while streaming.

Angular selector: `<uf-prompt-input>`
