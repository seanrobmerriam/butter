<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex flex-wrap gap-2 justify-center lg:justify-end border-t px-6 py-4">
    <slot />
  </div>
</template>
