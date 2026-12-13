<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex flex-col items-center gap-1.5">
    <slot />
  </div>
</template>
