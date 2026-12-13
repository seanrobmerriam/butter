<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div role="group">
    <slot />
  </div>
</template>
