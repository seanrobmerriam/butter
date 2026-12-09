<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="grid gap-6" data-field-group="true">
    <slot />
  </div>
</template>
