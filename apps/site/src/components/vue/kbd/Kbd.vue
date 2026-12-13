<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <kbd
    class="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded border border-border bg-muted font-mono text-[10px] font-medium text-muted-foreground select-none"
  >
    <slot />
  </kbd>
</template>
