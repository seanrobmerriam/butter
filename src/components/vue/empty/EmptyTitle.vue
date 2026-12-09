<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <h3 class="text-sm font-medium">
    <slot />
  </h3>
</template>
