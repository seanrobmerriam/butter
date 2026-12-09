<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { ArrowDown01Icon } from "../icon/icons";
import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const isOpen = inject(AccordionItemOpenKey, closed);
const item = inject(AccordionItemInfoKey, undefined);
</script>

<template>
  <button
    :id="item?.triggerId"
    type="button"
    :aria-controls="item?.contentId"
    :aria-expanded="isOpen ? 'true' : 'false'"
    data-accordion-trigger="true"
    :data-value="item?.value"
    :data-state="isOpen ? 'open' : 'closed'"
    class="flex w-full flex-1 cursor-pointer items-center justify-between py-4 font-medium transition-all hover:underline [&amp;[data-state=open]>svg]:rotate-180"
  >
    <slot />
    <HugeIcon
      :icon="ArrowDown01Icon"
      :size="16"
      class="shrink-0 transition-transform duration-200"
    />
  </button>
</template>
