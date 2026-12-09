<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface AccordionItemProps {
  value: string;
}

export interface AccordionItemInfo {
  value: string;
  triggerId: string;
  contentId: string;
}

export const AccordionItemOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol(
  "astroaccess.accordion-item.open",
);
export const AccordionItemInfoKey: InjectionKey<AccordionItemInfo> = Symbol(
  "astroaccess.accordion-item.info",
);
</script>

<script setup lang="ts">
import { AccordionOpenKey } from "./Accordion.vue";
import { computed, inject, provide, useId } from "vue";

const { value } = defineProps<AccordionItemProps>();
defineSlots<{ default?(): unknown }>();

const none = computed((): string[] => []);
const open = inject(AccordionOpenKey, none);
const id = `uf-id-${useId()}`;
const isOpen = computed(() => open.value.includes(value));

provide(AccordionItemOpenKey, isOpen);

provide(AccordionItemInfoKey, { value, triggerId: `${id}-trigger`, contentId: `${id}-content` });
</script>

<template>
  <div
    class="border-b"
    data-accordion-item="true"
    :data-value="value"
    :data-state="isOpen ? 'open' : 'closed'"
  >
    <slot />
  </div>
</template>
