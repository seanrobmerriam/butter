<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export type AccordionType = "single" | "multiple";

export interface AccordionProps {
  /** `single` keeps at most one item open; `multiple` lets any number be open. */
  type?: AccordionType;
  /** The items open at first, when `v-model:value` isn't bound. */
  defaultValue?: string[];
}

export const AccordionOpenKey: InjectionKey<ComputedRef<string[]>> = Symbol(
  "astroaccess.accordion.open",
);
</script>

<script setup lang="ts">
import { ownTarget } from "../lib/dom";
import { computed, provide } from "vue";

const { type = "single", defaultValue = [] } = defineProps<AccordionProps>();
defineSlots<{ default?(): unknown }>();
const value = defineModel<string[] | undefined>("value", { default: undefined });

const open = computed(() => value.value ?? defaultValue);

provide(AccordionOpenKey, open);

function onClick(event: MouseEvent) {
  const trigger = ownTarget(
    event.target,
    event.currentTarget,
    "[data-accordion-trigger]",
    "[data-accordion]",
  );
  const item = trigger?.dataset["value"];
  if (item === undefined) return;
  const current = open.value;
  if (current.includes(item)) value.value = current.filter((v) => v !== item);
  else value.value = type === "single" ? [item] : [...current, item];
}
</script>

<template>
  <div
    role="presentation"
    class="w-full"
    data-accordion="true"
    :data-type="type"
    @click="(event) => onClick(event)"
  >
    <slot />
  </div>
</template>
