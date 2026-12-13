<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <p class="text-sm text-muted-foreground" data-timeline-description="true">
    <slot />
  </p>
</template>
