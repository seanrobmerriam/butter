<script setup lang="ts">
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@butterui/vue";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Tooltip>
    <TooltipTrigger>
      <Button variant="outline" iconOnly aria-label="Add to library">
        <HugeIcon :icon="PlusSignIcon" size="sm" />
      </Button>
    </TooltipTrigger>
    <TooltipContent side="top">Add to library</TooltipContent>
  </Tooltip>
</template>
