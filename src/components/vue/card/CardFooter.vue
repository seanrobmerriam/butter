<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="flex items-center p-6 pt-0 [[data-size=sm]_&amp;]:p-4 [[data-size=sm]_&amp;]:pt-0"
    data-slot="card-footer"
  >
    <slot />
  </div>
</template>
