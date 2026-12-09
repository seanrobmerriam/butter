<script setup lang="ts">
import { Button, HugeIcon, Tooltip, TooltipContent, TooltipTrigger } from "@/components/vue";
import { PlusSignIcon } from "@/components/vue/icon/icons";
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
