<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    role="group"
    aria-roledescription="slide"
    class="min-w-0 shrink-0 grow-0 basis-[var(--carousel-slide)] snap-start"
    data-carousel-item="true"
  >
    <slot />
  </div>
</template>
