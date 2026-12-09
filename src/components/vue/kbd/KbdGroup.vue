<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span class="inline-flex items-center gap-1">
    <slot />
  </span>
</template>
