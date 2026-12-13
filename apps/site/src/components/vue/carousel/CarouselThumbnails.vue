<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex items-center justify-center gap-2 mt-4" data-carousel-thumbnails="true">
    <slot />
  </div>
</template>
