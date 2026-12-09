<script setup lang="ts">
import { type FloatingSide, floatingClasses } from "../lib/floating";
import { TooltipContentIdKey, TooltipOpenKey } from "./Tooltip.vue";
import { computed, inject } from "vue";

export interface TooltipContentProps {
  side?: FloatingSide;
}

const { side = "top" } = defineProps<TooltipContentProps>();
defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(TooltipOpenKey, closed);
const id = inject(TooltipContentIdKey, undefined);
</script>

<template>
  <div
    :id="id"
    class="z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md whitespace-nowrap m-1"
    :class="[floatingClasses(side, 'center'), open ? null : 'invisible']"
    data-tooltip-content="true"
    :data-side="side"
    :data-state="open ? 'open' : 'closed'"
    role="tooltip"
  >
    <slot />
  </div>
</template>
