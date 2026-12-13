<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="px-2 py-1 text-xs font-medium text-sidebar-foreground/70"
    data-sidebar-group-label="true"
  >
    <slot />
  </div>
</template>
