<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span class="block" data-accordion-label="true">
    <slot />
  </span>
</template>
