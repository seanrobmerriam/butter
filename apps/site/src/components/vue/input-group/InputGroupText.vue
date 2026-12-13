<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span class="inline-flex items-center text-sm text-muted-foreground select-none">
    <slot />
  </span>
</template>
