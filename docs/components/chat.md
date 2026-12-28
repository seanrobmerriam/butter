---
title: Chat
description: "A conversation that scrolls, and follows new messages as they arrive."
---

## Usage

Put `Message`s in it and a `PromptInput` in the `footer` slot. It fills the height of the element around it. While the reader is at the end it stays there as a reply streams in; once they scroll up it leaves them where they are, and shows a button that goes back to the newest message.

::example{name="chat/usage"}

## Empty conversation

Before the first message, show an `Empty` with some `Suggestions`.

::example{name="chat/empty-conversation"}

A conversation: Messages that scroll, with room for a `header` above and a PromptInput in the `footer` below. It follows new messages as they arrive, until the reader scrolls up; a button then goes back to the newest. Give it, or the element around it, a height.

## Import

:::frameworks

**React**

```ts
import { Chat } from "@butterui/react";
```

**Vue**

```ts
import { Chat } from "@butterui/vue";
```

**Svelte**

```ts
import { Chat } from "@butterui/svelte";
```

**Solid**

```ts
import { Chat } from "@butterui/solid";
```

**Qwik**

```ts
import { Chat } from "@butterui/qwik";
```

**Angular**

```ts
import { Chat } from "@butterui/angular";
```

**Astro**

```ts
import { Chat } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Chat, Message, MessageContent, PromptInput } from "@butterui/react";

export function Example() {
  return (
    <div className="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
      <Chat footer={<PromptInput placeholder="Ask a follow-up…" />}>
        <Message from="user">
          <MessageContent>What should I cook tonight? I have leeks and eggs.</MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <p>
              A leek frittata. Slice two leeks and soften them in butter for ten minutes, until they're sweet.
            </p>
            <p>
              Beat six eggs with a pinch of salt, pour them over, and cook on a low heat until the edges set. Finish it under the grill for two minutes.
            </p>
          </MessageContent>
        </Message>
        <Message from="user"><MessageContent>Can I add cheese?</MessageContent></Message>
        <Message>
          <MessageContent>
            <p>
              Yes. Crumble goat's cheese on top just before it goes under the grill, or stir in a handful of grated Gruyère with the eggs.
            </p>
          </MessageContent>
        </Message>
      </Chat>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Chat, Message, MessageContent, PromptInput } from "@butterui/vue";
</script>

<template>
  <div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
    <Chat>
      <Message from="user">
        <MessageContent>What should I cook tonight? I have leeks and eggs.</MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <p>
            A leek frittata. Slice two leeks and soften them in butter for ten minutes, until they're sweet.
          </p>
          <p>
            Beat six eggs with a pinch of salt, pour them over, and cook on a low heat until the edges set. Finish it under the grill for two minutes.
          </p>
        </MessageContent>
      </Message>
      <Message from="user"><MessageContent>Can I add cheese?</MessageContent></Message>
      <Message>
        <MessageContent>
          <p>
            Yes. Crumble goat's cheese on top just before it goes under the grill, or stir in a handful of grated Gruyère with the eggs.
          </p>
        </MessageContent>
      </Message>
      <template #footer>
        <PromptInput placeholder="Ask a follow-up…" />
      </template>
    </Chat>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Chat, Message, MessageContent, PromptInput } from "@butterui/svelte";
</script>

<div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
  <Chat>
    <Message from="user">
      <MessageContent>What should I cook tonight? I have leeks and eggs.</MessageContent>
    </Message>
    <Message>
      <MessageContent>
        <p>
          A leek frittata. Slice two leeks and soften them in butter for ten minutes, until they're sweet.
        </p>
        <p>
          Beat six eggs with a pinch of salt, pour them over, and cook on a low heat until the edges set. Finish it under the grill for two minutes.
        </p>
      </MessageContent>
    </Message>
    <Message from="user"><MessageContent>Can I add cheese?</MessageContent></Message>
    <Message>
      <MessageContent>
        <p>
          Yes. Crumble goat's cheese on top just before it goes under the grill, or stir in a handful of grated Gruyère with the eggs.
        </p>
      </MessageContent>
    </Message>
    {#snippet footer()}
      <PromptInput placeholder="Ask a follow-up…" />
    {/snippet}
  </Chat>
</div>
```

**Solid**

```tsx
import { Chat, Message, MessageContent, PromptInput } from "@butterui/solid";

export function Example() {
  return (
    <div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
      <Chat footer={<PromptInput placeholder="Ask a follow-up…" />}>
        <Message from="user">
          <MessageContent>What should I cook tonight? I have leeks and eggs.</MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <p>
              A leek frittata. Slice two leeks and soften them in butter for ten minutes, until they're sweet.
            </p>
            <p>
              Beat six eggs with a pinch of salt, pour them over, and cook on a low heat until the edges set. Finish it under the grill for two minutes.
            </p>
          </MessageContent>
        </Message>
        <Message from="user"><MessageContent>Can I add cheese?</MessageContent></Message>
        <Message>
          <MessageContent>
            <p>
              Yes. Crumble goat's cheese on top just before it goes under the grill, or stir in a handful of grated Gruyère with the eggs.
            </p>
          </MessageContent>
        </Message>
      </Chat>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Chat, Message, MessageContent, PromptInput } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
      <Chat footer$={() => <PromptInput placeholder="Ask a follow-up…" />}>
        <Message from="user">
          <MessageContent>What should I cook tonight? I have leeks and eggs.</MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <p>
              A leek frittata. Slice two leeks and soften them in butter for ten minutes, until they're sweet.
            </p>
            <p>
              Beat six eggs with a pinch of salt, pour them over, and cook on a low heat until the edges set. Finish it under the grill for two minutes.
            </p>
          </MessageContent>
        </Message>
        <Message from="user"><MessageContent>Can I add cheese?</MessageContent></Message>
        <Message>
          <MessageContent>
            <p>
              Yes. Crumble goat's cheese on top just before it goes under the grill, or stir in a handful of grated Gruyère with the eggs.
            </p>
          </MessageContent>
        </Message>
      </Chat>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Chat, ChatFooter, Message, MessageContent, PromptInput } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Chat, Message, MessageContent, PromptInput, ChatFooter],
  template: `
    <div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
      <uf-chat>
        <uf-message from="user">
          <uf-message-content>
            What should I cook tonight? I have leeks and eggs.
          </uf-message-content>
        </uf-message>
        <uf-message>
          <uf-message-content>
            <p>
              A leek frittata. Slice two leeks and soften them in butter for ten minutes, until they're sweet.
            </p>
            <p>
              Beat six eggs with a pinch of salt, pour them over, and cook on a low heat until the edges set. Finish it under the grill for two minutes.
            </p>
          </uf-message-content>
        </uf-message>
        <uf-message from="user">
          <uf-message-content>Can I add cheese?</uf-message-content>
        </uf-message>
        <uf-message>
          <uf-message-content>
            <p>
              Yes. Crumble goat's cheese on top just before it goes under the grill, or stir in a handful of grated Gruyère with the eggs.
            </p>
          </uf-message-content>
        </uf-message>
        <ng-template ufChatFooter>
          <uf-prompt-input placeholder="Ask a follow-up…" />
        </ng-template>
      </uf-chat>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Chat, Message, MessageContent, PromptInput } from "@butterui/astro";
---

<div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
  <Chat>
    <Message from="user">
      <MessageContent>What should I cook tonight? I have leeks and eggs.</MessageContent>
    </Message>
    <Message>
      <MessageContent>
        <p>
          A leek frittata. Slice two leeks and soften them in butter for ten minutes, until they're sweet.
        </p>
        <p>
          Beat six eggs with a pinch of salt, pour them over, and cook on a low heat until the edges set. Finish it under the grill for two minutes.
        </p>
      </MessageContent>
    </Message>
    <Message from="user"><MessageContent>Can I add cheese?</MessageContent></Message>
    <Message>
      <MessageContent>
        <p>
          Yes. Crumble goat's cheese on top just before it goes under the grill, or stir in a handful of grated Gruyère with the eggs.
        </p>
      </MessageContent>
    </Message>
    <PromptInput slot="footer" placeholder="Ask a follow-up…" />
  </Chat>
</div>
```

:::

## Empty conversation code

:::frameworks

**React**

```tsx
import { Chat, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle, PromptInput, Suggestion, Suggestions } from "@butterui/react";

export function Example() {
  return (
    <div className="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
      <Chat footer={<PromptInput />}>
        <Empty>
          <EmptyHeader>
            <EmptyTitle>What are we cooking?</EmptyTitle>
            <EmptyDescription>Ask about a recipe, or start with one of these.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Suggestions className="justify-center">
              <Suggestion>Dinner in 20 minutes</Suggestion>
              <Suggestion>Use up my leeks</Suggestion>
            </Suggestions>
          </EmptyContent>
        </Empty>
      </Chat>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Chat, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle, PromptInput, Suggestion, Suggestions } from "@butterui/vue";
</script>

<template>
  <div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
    <Chat>
      <Empty>
        <EmptyHeader>
          <EmptyTitle>What are we cooking?</EmptyTitle>
          <EmptyDescription>Ask about a recipe, or start with one of these.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Suggestions class="justify-center">
            <Suggestion>Dinner in 20 minutes</Suggestion>
            <Suggestion>Use up my leeks</Suggestion>
          </Suggestions>
        </EmptyContent>
      </Empty>
      <template #footer>
        <PromptInput />
      </template>
    </Chat>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Chat, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle, PromptInput, Suggestion, Suggestions } from "@butterui/svelte";
</script>

<div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
  <Chat>
    <Empty>
      <EmptyHeader>
        <EmptyTitle>What are we cooking?</EmptyTitle>
        <EmptyDescription>Ask about a recipe, or start with one of these.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Suggestions class="justify-center">
          <Suggestion>Dinner in 20 minutes</Suggestion>
          <Suggestion>Use up my leeks</Suggestion>
        </Suggestions>
      </EmptyContent>
    </Empty>
    {#snippet footer()}
      <PromptInput />
    {/snippet}
  </Chat>
</div>
```

**Solid**

```tsx
import { Chat, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle, PromptInput, Suggestion, Suggestions } from "@butterui/solid";

export function Example() {
  return (
    <div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
      <Chat footer={<PromptInput />}>
        <Empty>
          <EmptyHeader>
            <EmptyTitle>What are we cooking?</EmptyTitle>
            <EmptyDescription>Ask about a recipe, or start with one of these.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Suggestions class="justify-center">
              <Suggestion>Dinner in 20 minutes</Suggestion>
              <Suggestion>Use up my leeks</Suggestion>
            </Suggestions>
          </EmptyContent>
        </Empty>
      </Chat>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Chat, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle, PromptInput, Suggestion, Suggestions } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
      <Chat footer$={() => <PromptInput />}>
        <Empty>
          <EmptyHeader>
            <EmptyTitle>What are we cooking?</EmptyTitle>
            <EmptyDescription>Ask about a recipe, or start with one of these.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Suggestions class="justify-center">
              <Suggestion>Dinner in 20 minutes</Suggestion>
              <Suggestion>Use up my leeks</Suggestion>
            </Suggestions>
          </EmptyContent>
        </Empty>
      </Chat>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Chat, ChatFooter, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle, PromptInput, Suggestion, Suggestions } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Chat, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle, PromptInput, Suggestion, Suggestions, ChatFooter],
  template: `
    <div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
      <uf-chat>
        <uf-empty>
          <uf-empty-header>
            <uf-empty-title>What are we cooking?</uf-empty-title>
            <uf-empty-description>
              Ask about a recipe, or start with one of these.
            </uf-empty-description>
          </uf-empty-header>
          <uf-empty-content>
            <uf-suggestions class="justify-center">
              <uf-suggestion>Dinner in 20 minutes</uf-suggestion>
              <uf-suggestion>Use up my leeks</uf-suggestion>
            </uf-suggestions>
          </uf-empty-content>
        </uf-empty>
        <ng-template ufChatFooter>
          <uf-prompt-input />
        </ng-template>
      </uf-chat>
    </div>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Chat, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle, PromptInput, Suggestion, Suggestions } from "@butterui/astro";
---

<div class="h-96 w-full max-w-lg overflow-hidden rounded-xl border">
  <Chat>
    <Empty>
      <EmptyHeader>
        <EmptyTitle>What are we cooking?</EmptyTitle>
        <EmptyDescription>Ask about a recipe, or start with one of these.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Suggestions class="justify-center">
          <Suggestion>Dinner in 20 minutes</Suggestion>
          <Suggestion>Use up my leeks</Suggestion>
        </Suggestions>
      </EmptyContent>
    </Empty>
    <PromptInput slot="footer" />
  </Chat>
</div>
```

:::

## Accessibility

The messages are a `log`, so screen readers announce new ones without moving focus. Set `streaming` while a reply arrives, so they wait and read it whole rather than word by word.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-streaming` and `data-at-end`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="chat"][data-streaming] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Conversation"` | The conversation's accessible name. |
| `streaming` | `boolean` | `false` | A reply is arriving, so screen readers wait for the whole of it. |
| `scrollLabel` | `string` | `"Go to the newest message"` | The accessible name of the button that goes to the newest message. |

### Slots

| Slot | React / Solid prop | Description |
| --- | --- | --- |
| `default` | `children` | The component's content. |
| `header` | `header` | Shown above the messages, such as the conversation's title. |
| `footer` | `footer` | Shown below the messages, such as a PromptInput. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"chat"` | Names the part, on its root element. |
| `data-streaming` | present or absent | Present while `streaming` is true. |
| `data-at-end` | `"true" \| "false"` | Whether the conversation is scrolled to its newest message. |

Inside it:

- `[data-slot="chat-header"]`: The header slot's wrapper.
- `[data-slot="chat-viewport"]`: The scrolling area.
- `[data-slot="chat-messages"]`: The list of messages.
- `[data-slot="chat-scroll-button"]`: The button that scrolls to the newest message.
- `[data-slot="chat-footer"]`: The footer slot's wrapper.

Angular selector: `<uf-chat>`
