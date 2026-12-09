<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <h5 class="font-medium text-foreground leading-none tracking-tight">
    <slot />
  </h5>
</template>
