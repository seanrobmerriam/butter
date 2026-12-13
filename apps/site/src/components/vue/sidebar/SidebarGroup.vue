<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex flex-col gap-1" data-sidebar-group="true">
    <slot />
  </div>
</template>
