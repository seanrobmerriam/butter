<script setup lang="ts">
import { Tooltip, TooltipContent, TooltipTrigger } from "@butterui/vue";
</script>

<template>
  <div class="text-sm">
    Builds run on 
    <Tooltip>
      <TooltipTrigger focusable>CI</TooltipTrigger>
      <TooltipContent>Continuous integration</TooltipContent>
    </Tooltip>
     for every pull request.
  </div>
</template>
