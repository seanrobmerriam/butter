<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="text-xs text-muted-foreground">
    <slot />
  </div>
</template>
