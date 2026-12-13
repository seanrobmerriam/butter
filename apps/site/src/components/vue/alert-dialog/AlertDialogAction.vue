<script setup lang="ts">
import { buttonClasses } from "../button/styles";

export interface AlertDialogActionProps {
  variant?: "default" | "destructive";
  disabled?: boolean;
}

const { variant = "default", disabled = false } = defineProps<AlertDialogActionProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <button
    type="button"
    :class="buttonClasses(variant, 'sm')"
    :disabled="disabled"
    data-alert-dialog-action="true"
  >
    <slot />
  </button>
</template>
