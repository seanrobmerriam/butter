<script setup lang="ts">
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/vue";
</script>

<template>
  <Collapsible class="max-w-sm">
    <CollapsibleTrigger variant="outline">Show advanced settings</CollapsibleTrigger>
    <CollapsibleContent>
      <p class="pt-3 text-sm">These settings are for experienced users.</p>
    </CollapsibleContent>
  </Collapsible>
</template>
