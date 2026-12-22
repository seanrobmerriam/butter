<script setup lang="ts">
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-wrap items-center gap-6 py-28">
    <HoverCard :openDelay="0">
      <HoverCardTrigger>
        <a href="#" class="underline underline-offset-4">Above</a>
      </HoverCardTrigger>
      <HoverCardContent side="top" class="w-56 text-sm">
        This card opens above the link.
      </HoverCardContent>
    </HoverCard>
    <HoverCard :openDelay="0">
      <HoverCardTrigger>
        <a href="#" class="underline underline-offset-4">Beside</a>
      </HoverCardTrigger>
      <HoverCardContent side="right" :sideOffset="8" class="w-56 text-sm">
        This one opens to the right, 8 px away.
      </HoverCardContent>
    </HoverCard>
  </div>
</template>
