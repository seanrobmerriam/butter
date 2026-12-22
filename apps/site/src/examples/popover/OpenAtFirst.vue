<script setup lang="ts">
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/vue";
</script>

<template>
  <div class="pb-28">
    <Popover defaultOpen>
      <PopoverTrigger>Notes</PopoverTrigger>
      <PopoverContent align="start" label="Notes" class="text-sm">
        This popover starts open.
      </PopoverContent>
    </Popover>
  </div>
</template>
