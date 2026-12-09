<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span data-dialog-close="true" class="contents">
    <slot />
  </span>
</template>
