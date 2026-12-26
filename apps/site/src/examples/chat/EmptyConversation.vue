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
