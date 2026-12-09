<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex flex-col items-center gap-2 sm:flex-row">
    <slot />
  </div>
</template>
