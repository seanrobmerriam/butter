<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <h3 class="text-sm font-medium leading-snug" data-timeline-title="true">
    <slot />
  </h3>
</template>
