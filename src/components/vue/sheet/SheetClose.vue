<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span data-sheet-close="true" class="contents">
    <slot />
  </span>
</template>
