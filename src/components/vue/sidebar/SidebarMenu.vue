<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex flex-col gap-0.5" data-sidebar-menu="true">
    <slot />
  </div>
</template>
