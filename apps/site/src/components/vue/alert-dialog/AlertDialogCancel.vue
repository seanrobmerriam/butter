<script setup lang="ts">
import { buttonClasses } from "../button/styles";

export interface AlertDialogCancelProps {
  disabled?: boolean;
}

const { disabled = false } = defineProps<AlertDialogCancelProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <button
    type="button"
    :class="buttonClasses('outline', 'sm')"
    :disabled="disabled"
    data-alert-dialog-cancel="true"
  >
    <slot />
  </button>
</template>
