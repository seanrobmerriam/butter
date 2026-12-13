<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div data-sidebar-menu-item="true">
    <slot />
  </div>
</template>
