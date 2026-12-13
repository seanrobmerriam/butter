<script setup lang="ts">
export interface TimelineTimeProps {
  datetime?: string;
}

const { datetime = undefined } = defineProps<TimelineTimeProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <time class="text-xs text-muted-foreground" :datetime="datetime" data-timeline-time="true">
    <slot />
  </time>
</template>
