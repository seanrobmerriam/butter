<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex w-full flex-col items-center justify-center gap-3 py-8 px-4 text-center">
    <slot />
  </div>
</template>
