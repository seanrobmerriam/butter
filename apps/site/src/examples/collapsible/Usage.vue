<script setup lang="ts">
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@butterui/vue";
</script>

<template>
  <Collapsible>
    <CollapsibleTrigger>
      <Button variant="ghost">Show advanced settings</Button>
    </CollapsibleTrigger>
    <CollapsibleContent><p>These settings are for experienced users.</p></CollapsibleContent>
  </Collapsible>
</template>
