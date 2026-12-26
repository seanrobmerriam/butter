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
