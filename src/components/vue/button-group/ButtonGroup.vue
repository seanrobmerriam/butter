<script setup lang="ts">
export type ButtonGroupOrientation = "horizontal" | "vertical";

export interface ButtonGroupProps {
  orientation?: ButtonGroupOrientation;
}

const orientationStyles: Record<ButtonGroupOrientation, string> = {
  horizontal: [
    "flex-row",
    "[&>*:not(:first-child):not(:last-child)]:rounded-none",
    "[&>*:first-child:not(:last-child)]:rounded-r-none",
    "[&>*:last-child:not(:first-child)]:rounded-l-none",
    "[&>*:not(:first-child)]:-ml-px",
  ].join(" "),
  vertical: [
    "flex-col",
    "[&>*:not(:first-child):not(:last-child)]:rounded-none",
    "[&>*:first-child:not(:last-child)]:rounded-b-none",
    "[&>*:last-child:not(:first-child)]:rounded-t-none",
    "[&>*:not(:first-child)]:-mt-px",
  ].join(" "),
};

const { orientation = "horizontal" } = defineProps<ButtonGroupProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    role="group"
    class="inline-flex"
    :class="orientationStyles[orientation]"
    :data-orientation="orientation"
  >
    <slot />
  </div>
</template>
