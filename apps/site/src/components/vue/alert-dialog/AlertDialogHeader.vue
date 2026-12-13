<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex flex-col gap-2 text-center sm:text-left p-6">
    <slot />
  </div>
</template>
