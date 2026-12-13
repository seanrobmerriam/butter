<script setup lang="ts">
export type ButtonGroupSeparatorOrientation = "horizontal" | "vertical";

export interface ButtonGroupSeparatorProps {
  orientation?: ButtonGroupSeparatorOrientation;
}

const { orientation = "vertical" } = defineProps<ButtonGroupSeparatorProps>();
</script>

<template>
  <div
    role="separator"
    :aria-orientation="orientation"
    class="bg-border self-stretch"
    :class="orientation === 'horizontal' ? 'h-px w-full' : 'w-px'"
  ></div>
</template>
