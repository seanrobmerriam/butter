<script setup lang="ts">
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/vue";
</script>

<template>
  <Collapsible defaultOpen class="max-w-sm">
    <div class="flex items-center justify-between gap-4">
      <span class="text-sm font-medium">3 people starred this</span>
      <CollapsibleTrigger size="sm">Toggle</CollapsibleTrigger>
    </div>
    <CollapsibleContent>
      <ul class="mt-2 space-y-1 text-sm text-muted-foreground">
        <li>Ada</li>
        <li>Grace</li>
        <li>Linus</li>
      </ul>
    </CollapsibleContent>
  </Collapsible>
</template>
