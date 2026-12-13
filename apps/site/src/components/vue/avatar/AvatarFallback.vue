<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span
    class="flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground text-sm font-medium"
  >
    <slot />
  </span>
</template>
