<script lang="ts">
import type { ToggleSize, ToggleVariant } from "./styles";
import type { ComputedRef, InjectionKey } from "vue";

export interface ToggleGroupContext {
  variant: ToggleVariant;
  size: ToggleSize;
  disabled: boolean;
}

export interface ToggleGroupProps {
  /** `single` presses at most one item; `multiple` any number. */
  type?: "single" | "multiple";
  variant?: ToggleVariant;
  size?: ToggleSize;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  /** The items pressed at first, when `v-model:value` isn't bound. */
  defaultValue?: string[];
}

export const ToggleGroupValueKey: InjectionKey<ComputedRef<string[]>> = Symbol(
  "astroaccess.toggle-group.value",
);
export const ToggleGroupContextKey: InjectionKey<ComputedRef<ToggleGroupContext | undefined>> =
  Symbol("astroaccess.toggle-group.context");
</script>

<script setup lang="ts">
import { ownTarget } from "../lib/dom";
import { computed, provide } from "vue";

const joined = {
  horizontal:
    "flex-row items-center [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-r-none [&>*:last-child:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:-ml-px",
  vertical:
    "flex-col items-stretch [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-b-none [&>*:last-child:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:-mt-px",
};
const scope = "[data-toggle-group]";

const {
  type = "single",
  variant = "default",
  size = "default",
  orientation = "horizontal",
  disabled = false,
  defaultValue = [],
} = defineProps<ToggleGroupProps>();
defineSlots<{ default?(): unknown }>();
const value = defineModel<string[] | undefined>("value", { default: undefined });

const pressed = computed(() => value.value ?? defaultValue);

provide(ToggleGroupValueKey, pressed);

const context = computed((): ToggleGroupContext | undefined => ({ variant, size, disabled }));

provide(ToggleGroupContextKey, context);

function onClick(event: MouseEvent) {
  const item = ownTarget(event.target, event.currentTarget, "[data-toggle-group-item]", scope);
  const itemValue = item?.dataset["value"];
  if (itemValue === undefined || item?.hasAttribute("disabled")) return;
  const current = pressed.value;
  if (current.includes(itemValue)) value.value = current.filter((v) => v !== itemValue);
  else value.value = type === "single" ? [itemValue] : [...current, itemValue];
}
</script>

<template>
  <div role="presentation" class="contents" @click="(event) => onClick(event)">
    <div
      role="group"
      data-toggle-group="true"
      :data-type="type"
      :data-orientation="orientation"
      :data-disabled="disabled ? 'true' : undefined"
      class="inline-flex"
      :class="joined[orientation]"
    >
      <slot />
    </div>
  </div>
</template>
