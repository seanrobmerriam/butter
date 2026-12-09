<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="flex flex-1 items-center justify-center gap-1" data-navigation-menu-list="true">
    <slot />
  </div>
</template>
