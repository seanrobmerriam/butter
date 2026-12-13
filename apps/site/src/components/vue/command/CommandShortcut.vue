<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span class="ml-auto text-xs tracking-widest text-muted-foreground" data-command-shortcut="true">
    <slot />
  </span>
</template>
