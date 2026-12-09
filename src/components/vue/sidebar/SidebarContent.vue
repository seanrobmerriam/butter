<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex flex-1 flex-col gap-4 overflow-y-auto p-4" data-sidebar-content="true">
    <slot />
  </div>
</template>
