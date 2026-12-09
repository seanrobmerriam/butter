<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="text-muted-foreground text-sm" data-slot="card-description">
    <slot />
  </div>
</template>
