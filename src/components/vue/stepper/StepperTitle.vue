<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="text-sm font-medium [[data-state=completed]_&amp;]:text-primary [[data-state=active]_&amp;]:text-foreground [[data-state=upcoming]_&amp;]:text-muted-foreground"
  >
    <slot />
  </div>
</template>
