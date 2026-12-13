<script setup lang="ts">
import { FieldIdsKey } from "./Field.vue";
import { inject } from "vue";

export interface FieldLabelProps {
  /** Shows a required marker after the text. */
  required?: boolean;
}

const { required = false } = defineProps<FieldLabelProps>();
defineSlots<{ default?(): unknown }>();

const ids = inject(FieldIdsKey, undefined);
</script>

<template>
  <label
    :for="ids?.control"
    class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
    data-field-label="true"
  >
    <slot />
    <span v-if="required" class="text-destructive ml-1">*</span>
  </label>
</template>
