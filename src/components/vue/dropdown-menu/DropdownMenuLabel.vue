<script setup lang="ts">
export interface DropdownMenuLabelProps {
  /** Indents the label to line up with checkbox and radio items. */
  inset?: boolean;
}

const { inset = false } = defineProps<DropdownMenuLabelProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="px-2 py-1.5 text-sm font-semibold" :class="inset ? 'pl-8' : null">
    <slot />
  </div>
</template>
