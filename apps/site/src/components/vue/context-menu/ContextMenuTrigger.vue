<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div role="presentation" data-context-menu-trigger="true" @contextmenu.prevent>
    <slot />
  </div>
</template>
