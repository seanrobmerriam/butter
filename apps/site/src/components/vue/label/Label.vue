<script setup lang="ts">
export interface LabelProps {
  /** Shows a required marker after the text. */
  required?: boolean;
}

const { required = false } = defineProps<LabelProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <label
    class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
  >
    <slot />
    <span v-if="required" class="text-destructive ml-1">*</span>
  </label>
</template>
