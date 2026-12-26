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
