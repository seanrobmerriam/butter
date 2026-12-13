<script setup lang="ts">
export interface AspectRatioProps {
  /** Width divided by height (default 16 / 9). */
  ratio?: number;
}

const { ratio = 1.7777777777777777 } = defineProps<AspectRatioProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="relative w-full" :style="{ 'padding-bottom': `${100 / ratio}%` }">
    <div class="absolute inset-0">
      <slot />
    </div>
  </div>
</template>
