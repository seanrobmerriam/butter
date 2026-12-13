<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface ContextMenuRadioGroupProps {
  /** The item selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
}

export const ContextMenuRadioValueKey: InjectionKey<ComputedRef<string>> = Symbol(
  "astroaccess.context-menu.radio-value",
);
</script>

<script setup lang="ts">
import { ownTarget } from "../lib/dom";
import { computed, provide } from "vue";

const { defaultValue = "" } = defineProps<ContextMenuRadioGroupProps>();
defineSlots<{ default?(): unknown }>();
const value = defineModel<string | undefined>("value", { default: undefined });

const selected = computed(() => value.value ?? defaultValue);

provide(ContextMenuRadioValueKey, selected);

function onClick(event: MouseEvent) {
  const item = ownTarget(
    event.target,
    event.currentTarget,
    "[data-menu-radio-item]",
    "[data-menu-radio-group]",
  );
  const next = item?.dataset["value"];
  if (next !== undefined && !item?.hasAttribute("data-disabled")) value.value = next;
}
</script>

<template>
  <div
    role="presentation"
    class="contents"
    data-menu-radio-group="true"
    @click="(event) => onClick(event)"
  >
    <div role="group">
      <slot />
    </div>
  </div>
</template>
