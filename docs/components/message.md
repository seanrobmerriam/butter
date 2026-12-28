---
title: Message
description: "One message in a conversation, from the user, the assistant or the system."
---

## Usage

`from` is `user`, `assistant` (the default) or `system`. The user's messages sit in a bubble at the end side. Put an Avatar in the `avatar` slot, and buttons in `MessageActions`: each `MessageAction` needs a `label`, which names it for screen readers.

::example{name="message/usage"}

## Before the reply

`loading` shows three pulsing dots until there's text to show.

::example{name="message/before-the-reply"}

One message in a conversation: a MessageContent, then MessageActions if it has any, with an Avatar in the `avatar` slot.

An icon button in MessageActions, such as Retry or Good response.

Buttons that act on a Message, as MessageAction and CopyButton.

A Message's text, and anything else in it, such as a Tool or Sources.

## Import

:::frameworks

**React**

```ts
import { Message, MessageAction, MessageActions, MessageContent } from "@butterui/react";
```

**Vue**

```ts
import { Message, MessageAction, MessageActions, MessageContent } from "@butterui/vue";
```

**Svelte**

```ts
import { Message, MessageAction, MessageActions, MessageContent } from "@butterui/svelte";
```

**Solid**

```ts
import { Message, MessageAction, MessageActions, MessageContent } from "@butterui/solid";
```

**Qwik**

```ts
import { Message, MessageAction, MessageActions, MessageContent } from "@butterui/qwik";
```

**Angular**

```ts
import { Message, MessageAction, MessageActions, MessageContent } from "@butterui/angular";
```

**Astro**

```ts
import { Message, MessageAction, MessageActions, MessageContent } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Avatar, AvatarFallback, CopyButton, HugeIcon, Message, MessageAction, MessageActions, MessageContent } from "@butterui/react";
import { StarIcon, Share01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Message from="user"><MessageContent>How long do I boil an egg?</MessageContent></Message>
      <Message avatar={<Avatar size="sm"><AvatarFallback>B</AvatarFallback></Avatar>}>
        <MessageContent>
          <p>
            Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled. Start timing when the egg goes into boiling water.
          </p>
        </MessageContent>
        <MessageActions>
          <CopyButton text="Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled." />
          <MessageAction label="Save"><HugeIcon icon={StarIcon} /></MessageAction>
          <MessageAction label="Share"><HugeIcon icon={Share01Icon} /></MessageAction>
        </MessageActions>
      </Message>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Avatar, AvatarFallback, CopyButton, HugeIcon, Message, MessageAction, MessageActions, MessageContent } from "@butterui/vue";
import { StarIcon, Share01Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <div class="flex w-full max-w-lg flex-col gap-6">
    <Message from="user"><MessageContent>How long do I boil an egg?</MessageContent></Message>
    <Message>
      <MessageContent>
        <p>
          Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled. Start timing when the egg goes into boiling water.
        </p>
      </MessageContent>
      <MessageActions>
        <CopyButton text="Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled." />
        <MessageAction label="Save"><HugeIcon :icon="StarIcon" /></MessageAction>
        <MessageAction label="Share"><HugeIcon :icon="Share01Icon" /></MessageAction>
      </MessageActions>
      <template #avatar>
        <Avatar size="sm"><AvatarFallback>B</AvatarFallback></Avatar>
      </template>
    </Message>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Avatar, AvatarFallback, CopyButton, HugeIcon, Message, MessageAction, MessageActions, MessageContent } from "@butterui/svelte";
  import { StarIcon, Share01Icon } from "@hugeicons/core-free-icons";
</script>

<div class="flex w-full max-w-lg flex-col gap-6">
  <Message from="user"><MessageContent>How long do I boil an egg?</MessageContent></Message>
  <Message>
    <MessageContent>
      <p>
        Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled. Start timing when the egg goes into boiling water.
      </p>
    </MessageContent>
    <MessageActions>
      <CopyButton text="Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled." />
      <MessageAction label="Save"><HugeIcon icon={StarIcon} /></MessageAction>
      <MessageAction label="Share"><HugeIcon icon={Share01Icon} /></MessageAction>
    </MessageActions>
    {#snippet avatar()}
      <Avatar size="sm"><AvatarFallback>B</AvatarFallback></Avatar>
    {/snippet}
  </Message>
</div>
```

**Solid**

```tsx
import { Avatar, AvatarFallback, CopyButton, HugeIcon, Message, MessageAction, MessageActions, MessageContent } from "@butterui/solid";
import { StarIcon, Share01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <div class="flex w-full max-w-lg flex-col gap-6">
      <Message from="user"><MessageContent>How long do I boil an egg?</MessageContent></Message>
      <Message avatar={<Avatar size="sm"><AvatarFallback>B</AvatarFallback></Avatar>}>
        <MessageContent>
          <p>
            Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled. Start timing when the egg goes into boiling water.
          </p>
        </MessageContent>
        <MessageActions>
          <CopyButton text="Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled." />
          <MessageAction label="Save"><HugeIcon icon={StarIcon} /></MessageAction>
          <MessageAction label="Share"><HugeIcon icon={Share01Icon} /></MessageAction>
        </MessageActions>
      </Message>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Avatar, AvatarFallback, CopyButton, HugeIcon, Message, MessageAction, MessageActions, MessageContent } from "@butterui/qwik";
import { StarIcon, Share01Icon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-lg flex-col gap-6">
      <Message from="user"><MessageContent>How long do I boil an egg?</MessageContent></Message>
      <Message avatar$={() => <Avatar size="sm"><AvatarFallback>B</AvatarFallback></Avatar>}>
        <MessageContent>
          <p>
            Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled. Start timing when the egg goes into boiling water.
          </p>
        </MessageContent>
        <MessageActions>
          <CopyButton text="Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled." />
          <MessageAction label="Save"><HugeIcon icon={StarIcon} /></MessageAction>
          <MessageAction label="Share"><HugeIcon icon={Share01Icon} /></MessageAction>
        </MessageActions>
      </Message>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Avatar, AvatarFallback, CopyButton, HugeIcon, Message, MessageAction, MessageActions, MessageAvatar, MessageContent } from "@butterui/angular";
import { StarIcon, Share01Icon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Avatar, AvatarFallback, CopyButton, HugeIcon, Message, MessageAction, MessageActions, MessageContent, MessageAvatar],
  template: `
    <div class="flex w-full max-w-lg flex-col gap-6">
      <uf-message from="user">
        <uf-message-content>How long do I boil an egg?</uf-message-content>
      </uf-message>
      <uf-message>
        <uf-message-content>
          <p>
            Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled. Start timing when the egg goes into boiling water.
          </p>
        </uf-message-content>
        <uf-message-actions>
          <uf-copy-button text="Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled." />
          <uf-message-action label="Save"><uf-huge-icon [icon]="StarIcon" /></uf-message-action>
          <uf-message-action label="Share"><uf-huge-icon [icon]="Share01Icon" /></uf-message-action>
        </uf-message-actions>
        <ng-template ufMessageAvatar>
          <uf-avatar size="sm"><uf-avatar-fallback>B</uf-avatar-fallback></uf-avatar>
        </ng-template>
      </uf-message>
    </div>
  `,
})
export class Example {
  protected readonly StarIcon = StarIcon;
  protected readonly Share01Icon = Share01Icon;
}
```

**Astro**

```astro
---
import { Avatar, AvatarFallback, CopyButton, HugeIcon, Message, MessageAction, MessageActions, MessageContent } from "@butterui/astro";
import { StarIcon, Share01Icon } from "@hugeicons/core-free-icons";
---

<div class="flex w-full max-w-lg flex-col gap-6">
  <Message from="user"><MessageContent>How long do I boil an egg?</MessageContent></Message>
  <Message>
    <MessageContent>
      <p>
        Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled. Start timing when the egg goes into boiling water.
      </p>
    </MessageContent>
    <MessageActions>
      <CopyButton text="Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled." />
      <MessageAction label="Save"><HugeIcon icon={StarIcon} /></MessageAction>
      <MessageAction label="Share"><HugeIcon icon={Share01Icon} /></MessageAction>
    </MessageActions>
    <Avatar slot="avatar" size="sm"><AvatarFallback>B</AvatarFallback></Avatar>
  </Message>
</div>
```

:::

## Before the reply code

:::frameworks

**React**

```tsx
import { Message, MessageContent } from "@butterui/react";

export function Example() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Message from="user"><MessageContent>And a duck egg?</MessageContent></Message>
      <Message><MessageContent loading /></Message>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Message, MessageContent } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-lg flex-col gap-6">
    <Message from="user"><MessageContent>And a duck egg?</MessageContent></Message>
    <Message><MessageContent loading /></Message>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Message, MessageContent } from "@butterui/svelte";
</script>

<div class="flex w-full max-w-lg flex-col gap-6">
  <Message from="user"><MessageContent>And a duck egg?</MessageContent></Message>
  <Message><MessageContent loading /></Message>
</div>
```

**Solid**

```tsx
import { Message, MessageContent } from "@butterui/solid";

export function Example() {
  return (
    <div class="flex w-full max-w-lg flex-col gap-6">
      <Message from="user"><MessageContent>And a duck egg?</MessageContent></Message>
      <Message><MessageContent loading /></Message>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Message, MessageContent } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="flex w-full max-w-lg flex-col gap-6">
      <Message from="user"><MessageContent>And a duck egg?</MessageContent></Message>
      <Message><MessageContent loading /></Message>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Message, MessageContent } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Message, MessageContent],
  template: `
    <div class="flex w-full max-w-lg flex-col gap-6">
      <uf-message from="user">
        <uf-message-content>And a duck egg?</uf-message-content>
      </uf-message>
      <uf-message><uf-message-content [loading]="true" /></uf-message>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Message, MessageContent } from "@butterui/astro";
---

<div class="flex w-full max-w-lg flex-col gap-6">
  <Message from="user"><MessageContent>And a duck egg?</MessageContent></Message>
  <Message><MessageContent loading /></Message>
</div>
```

:::

MessageContent doesn't read Markdown. Render the model's Markdown with the library you use for it, and sanitize any HTML it returns. Give MessageAction `pressed` to make it a toggle, such as for a rating.

## Styling

Each part has a `data-slot`, and this component also sets `data-from`, `data-state`, `data-disabled` and `data-loading`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="message"][data-from="user"] {
  /* your styles */
}
```

## API reference

### Message

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `"user" \| "assistant" \| "system"` | `"assistant"` | Who wrote it. The user's messages sit at the end side, in a bubble. |
| `label` | `string` | — | Who wrote it, in words, for screen readers. Defaults to "You", "Assistant" or "System". |

#### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `default` | `children` | The component's content. |
| `avatar` | `avatar` | An Avatar shown beside the message. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"message"` | Names the part, on its root element. |
| `data-from` | `"user" \| "assistant" \| "system"` | The `from` prop. |

Inside it:

- `[data-slot="message-avatar"]`: The avatar slot's wrapper.

Angular selector: `<uf-message>`

### MessageAction

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` * | `string` | — | What the button does: its accessible name and tooltip. |
| `pressed` | `boolean` | — | Makes it a toggle, such as for a rating, and says whether it's on. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

\* Required.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"message-action"` | Names the part, on its root element. |
| `data-state` | `"on" \| "off"` | Whether the action is pressed. Left out without a `pressed` prop. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-message-action>`

### MessageActions

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Message actions"` | The group's accessible name. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"message-actions"` | Names the part, on its root element. |

Angular selector: `<uf-message-actions>`

### MessageContent

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loading` | `boolean` | `false` | Shows three pulsing dots while there's no text yet. |
| `loadingLabel` | `string` | `"Writing a reply"` | What the dots mean, for screen readers. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"message-content"` | Names the part, on its root element. |
| `data-loading` | present or absent | Present when `loading` is true. |

Angular selector: `<uf-message-content>`
