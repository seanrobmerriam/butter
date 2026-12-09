<script setup lang="ts">
import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const isOpen = inject(AccordionItemOpenKey, closed);
const item = inject(AccordionItemInfoKey, undefined);
</script>

<template>
  <div
    :id="item?.contentId"
    role="region"
    :aria-labelledby="item?.triggerId"
    data-accordion-content="true"
    :data-state="isOpen ? 'open' : 'closed'"
    :inert="!isOpen"
    class="grid text-sm transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none"
    :class="isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
  >
    <div class="overflow-hidden">
      <div class="pb-4 pt-0">
        <slot />
      </div>
    </div>
  </div>
</template>
