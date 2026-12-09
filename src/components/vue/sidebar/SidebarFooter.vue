<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex flex-col gap-2 p-4" data-sidebar-footer="true">
    <slot />
  </div>
</template>
