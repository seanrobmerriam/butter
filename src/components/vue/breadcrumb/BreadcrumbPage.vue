<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span class="font-normal text-foreground" role="link" aria-disabled="true" aria-current="page">
    <slot />
  </span>
</template>
