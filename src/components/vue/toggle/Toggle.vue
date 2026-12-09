<script setup lang="ts">
import {
  type ToggleSize,
  type ToggleVariant,
  toggleBase,
  toggleSizes,
  toggleVariants,
} from "./styles";

export interface ToggleProps {
  variant?: ToggleVariant;
  size?: ToggleSize;
  disabled?: boolean;
}

const { variant = "default", size = "default", disabled = false } = defineProps<ToggleProps>();
defineSlots<{ default?(): unknown }>();
const pressed = defineModel<boolean>("pressed", { default: false });
</script>

<template>
  <button
    type="button"
    data-toggle="true"
    :data-state="pressed ? 'on' : 'off'"
    :aria-pressed="pressed ? 'true' : 'false'"
    :disabled="disabled"
    class="rounded-md"
    :class="[toggleBase, toggleVariants[variant], toggleSizes[size]]"
    @click="pressed = !pressed"
  >
    <slot />
  </button>
</template>
