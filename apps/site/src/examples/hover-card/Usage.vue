<script setup lang="ts">
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/vue";
</script>

<template>
  <HoverCard :openDelay="300">
    <HoverCardTrigger>
      <a href="/@butterui" class="font-medium underline underline-offset-4">@butterui</a>
    </HoverCardTrigger>
    <HoverCardContent align="start">
      <p class="text-sm">Components for every framework. Joined December 2026.</p>
    </HoverCardContent>
  </HoverCard>
</template>
