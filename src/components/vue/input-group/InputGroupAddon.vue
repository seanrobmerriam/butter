<script setup lang="ts">
export type InputGroupAddonAlign = "inline-start" | "inline-end" | "block-start" | "block-end";

export interface InputGroupAddonProps {
  /** Where the addon sits: beside the input (`inline-*`) or above/below a textarea (`block-*`). */
  align?: InputGroupAddonAlign;
}

const { align = "inline-start" } = defineProps<InputGroupAddonProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="flex items-center gap-1 text-muted-foreground"
    :class="align === 'inline-start' || align === 'inline-end' ? 'px-3' : 'px-3 py-2'"
    data-input-group-addon="true"
    :data-align="align"
  >
    <slot />
  </div>
</template>
