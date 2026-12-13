<script setup lang="ts">
import {
  type ToggleGroupContext,
  ToggleGroupContextKey,
  ToggleGroupValueKey,
} from "./ToggleGroup.vue";
import {
  type ToggleSize,
  type ToggleVariant,
  toggleBase,
  toggleSizes,
  toggleVariants,
} from "./styles";
import { computed, inject } from "vue";

export interface ToggleGroupItemProps {
  value: string;
  /** Defaults to the group's. */
  variant?: ToggleVariant;
  /** Defaults to the group's. */
  size?: ToggleSize;
  disabled?: boolean;
}

const {
  value,
  variant = undefined,
  size = undefined,
  disabled = false,
} = defineProps<ToggleGroupItemProps>();
defineSlots<{ default?(): unknown }>();

const none = computed((): string[] => []);
const pressedValues = inject(ToggleGroupValueKey, none);
const alone = computed((): ToggleGroupContext | undefined => undefined);
const group = inject(ToggleGroupContextKey, alone);
const pressed = computed(() => pressedValues.value.includes(value));
</script>

<template>
  <button
    type="button"
    data-toggle-group-item="true"
    :data-value="value"
    :data-state="pressed ? 'on' : 'off'"
    :aria-pressed="pressed ? 'true' : 'false'"
    :disabled="disabled || (group?.disabled ?? false)"
    class="rounded-md"
    :class="[toggleBase, toggleVariants[variant ?? group?.variant ?? 'default'], toggleSizes[size ?? group?.size ?? 'default']]"
  >
    <slot />
  </button>
</template>
