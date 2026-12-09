<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span class="block text-sm font-normal text-muted-foreground" data-accordion-description="true">
    <slot />
  </span>
</template>
