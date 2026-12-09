<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="leading-none font-semibold" data-slot="card-title">
    <slot />
  </div>
</template>
