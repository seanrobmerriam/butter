<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="mt-1 text-muted-foreground text-sm [&amp;_p]:leading-relaxed">
    <slot />
  </div>
</template>
