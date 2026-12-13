<script setup lang="ts">
export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  /** A purely visual separator, hidden from assistive technology. */
  decorative?: boolean;
}

const { orientation = "horizontal", decorative = true } = defineProps<SeparatorProps>();
</script>

<template>
  <div
    class="not-prose shrink-0 bg-border"
    :class="orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]'"
    :role="decorative ? 'none' : 'separator'"
    :aria-orientation="decorative ? undefined : orientation"
  ></div>
</template>
