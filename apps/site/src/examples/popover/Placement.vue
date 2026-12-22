<script setup lang="ts">
import { Popover, PopoverContent, PopoverTrigger } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-wrap items-center gap-3 py-24">
    <Popover>
      <PopoverTrigger size="sm">Top</PopoverTrigger>
      <PopoverContent side="top" class="w-48 text-sm">
        Above the trigger, centred.
      </PopoverContent>
    </Popover>
    <Popover>
      <PopoverTrigger size="sm">Right</PopoverTrigger>
      <PopoverContent side="right" class="w-48 text-sm">
        To the right of the trigger.
      </PopoverContent>
    </Popover>
    <Popover>
      <PopoverTrigger size="sm" variant="ghost">Bottom end</PopoverTrigger>
      <PopoverContent side="bottom" align="end" :sideOffset="8" class="w-48 text-sm">
        Below, lined up with the trigger's end.
      </PopoverContent>
    </Popover>
  </div>
</template>
