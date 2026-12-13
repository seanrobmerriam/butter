<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface RadioGroupContext {
  name: string;
  disabled: boolean;
}

export interface RadioGroupProps {
  name: string;
  /** The option checked at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  orientation?: "horizontal" | "vertical";
}

export const RadioGroupValueKey: InjectionKey<ComputedRef<string>> = Symbol(
  "astroaccess.radio-group.value",
);
export const RadioGroupContextKey: InjectionKey<ComputedRef<RadioGroupContext | undefined>> =
  Symbol("astroaccess.radio-group.context");
</script>

<script setup lang="ts">
import { computed, provide } from "vue";

const {
  name,
  defaultValue = "",
  disabled = false,
  required = false,
  orientation = "vertical",
} = defineProps<RadioGroupProps>();
defineSlots<{ default?(): unknown }>();
const value = defineModel<string | undefined>("value", { default: undefined });

const checked = computed(() => value.value ?? defaultValue);

provide(RadioGroupValueKey, checked);

const context = computed((): RadioGroupContext | undefined => ({ name, disabled }));

provide(RadioGroupContextKey, context);

function onChange(event: Event) {
  const target = event.target;
  if (target instanceof HTMLInputElement && target.type === "radio" && target.name === name)
    value.value = target.value;
}
</script>

<template>
  <div
    role="radiogroup"
    :aria-required="required ? 'true' : 'false'"
    :aria-orientation="orientation"
    data-radio-group="true"
    :data-disabled="disabled ? 'true' : undefined"
    class="grid gap-2"
    :class="orientation === 'horizontal' ? 'grid-flow-col auto-cols-max' : null"
    @change="(event) => onChange(event)"
  >
    <slot />
  </div>
</template>
