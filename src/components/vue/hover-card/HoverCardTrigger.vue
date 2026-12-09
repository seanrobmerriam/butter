<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span class="cursor-pointer" data-hover-card-trigger="true">
    <slot />
  </span>
</template>
