<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="text-sm text-muted-foreground max-w-xs text-balance">
    <slot />
  </div>
</template>
