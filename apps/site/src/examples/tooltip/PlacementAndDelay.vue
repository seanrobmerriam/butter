<script setup lang="ts">
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-wrap items-center gap-3 py-10">
    <Tooltip :delay="0">
      <TooltipTrigger><Button variant="outline" size="sm">No delay</Button></TooltipTrigger>
      <TooltipContent side="bottom" align="start">
        Shows as soon as the pointer arrives.
      </TooltipContent>
    </Tooltip>
    <Tooltip :delay="800">
      <TooltipTrigger><Button variant="outline" size="sm">Slow</Button></TooltipTrigger>
      <TooltipContent side="right">
        Waits 800 ms, so it stays out of the way of a passing pointer.
      </TooltipContent>
    </Tooltip>
  </div>
</template>
